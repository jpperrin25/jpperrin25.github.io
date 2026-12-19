import {cloudState,selectCloudPath} from './cloud-lab-model.js?v=4.21';

/** A public-safe model of a dated cloud environment. No Azure operations. */
export async function initCloudLab(){
 const root=document.querySelector('[data-cl-root]');if(!root)return;
 let path=selectCloudPath('overview'),selection='app',flat=false,sceneUpdate=()=>{};
 const resourceControls=root.querySelector('[data-cl-resource-controls]');resourceControls.hidden=false;
 function choose(key){
  if(!root.querySelector(`[data-cl-resource="${key}"]`)||(path.planned&&!path.nodes.includes(key)))return;
  selection=key;root.querySelectorAll('[data-cl-resource]').forEach(e=>e.hidden=e.dataset.clResource!==key);
  resourceControls.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.clSelect===key)));sceneUpdate();
 }
 resourceControls.addEventListener('click',e=>{const b=e.target.closest('[data-cl-select]');if(b)choose(b.dataset.clSelect);});choose('app');
 const paths=root.querySelector('[data-cl-paths]');paths.hidden=false;
 const futurePaths=root.querySelector('[data-cl-future-paths]');futurePaths.hidden=false;
 const originals=[...root.querySelectorAll('[data-cl-resource]')].map(el=>({el,title:el.querySelector('h3').textContent,copy:el.querySelector('p:last-child').textContent}));
 const futureRoles={client:'Accès utilisateur au futur projet.',ingress:'Domaine, HTTPS et authentification à définir selon le public du projet.',app:'Service applicatif à concevoir et à tester avant déploiement.',sql:'Base et rôles propres au projet, avec migrations et restauration à vérifier.',blob:'Espace documentaire et droits dédiés si le projet en a besoin.',registry:'Artefacts du projet, images distinctes et versions identifiables.',identity:'Droits limités à chaque service, sans réutiliser les privilèges de l’application pilote.',admin:'Administration et migrations avec un rôle distinct du runtime.',jobs:'Traitements séparés de l’API ; jobs bornés ou services continus selon leur durée.',mcp:'Outils exposés sur un périmètre contrôlé ; accès durables à valider.'};
 function changePath(e){const b=e.target.closest('[data-cl-path]');if(!b)return;path=selectCloudPath(b.dataset.clPath);
  root.querySelectorAll('[data-cl-path]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  root.querySelector('[data-cl-path-title]').textContent=path.title;root.querySelector('[data-cl-path-copy]').textContent=path.copy;
  root.querySelector('[data-cl-projection-status]').hidden=!path.planned;
  root.dataset.clMode=path.planned?'projection':'documented';
  const flatButton=root.querySelector('[data-cl-flat]');if(path.planned&&flat)flatButton.click();flatButton.disabled=!!path.planned;
  root.querySelector('.cl-scene-caption').textContent=path.planned?'PROJECTION / '+path.key.toUpperCase()+' / NON DÉPLOYÉE':'LABORATOIRE AZURE / VUE PÉDAGOGIQUE';
  originals.forEach(({el,title,copy})=>{const key=el.dataset.clResource;el.querySelector('h3').textContent=path.planned?(path.labels[key]||title):title;el.querySelector('p:last-child').textContent=path.planned?'Projection / Non déployée. '+futureRoles[key]:copy;});
  resourceControls.querySelectorAll('button').forEach(el=>el.disabled=!!path.planned&&!path.nodes.includes(el.dataset.clSelect));
  choose(path.nodes.includes(selection)?selection:'app');sceneUpdate();
 }
 paths.addEventListener('click',changePath);futurePaths.addEventListener('click',changePath);
 const stateControls=root.querySelector('[data-cl-state-controls]');stateControls.hidden=false;
 stateControls.addEventListener('click',e=>{const b=e.target.closest('[data-cl-state]');if(!b)return;const s=cloudState(b.dataset.clState);stateControls.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));root.querySelector('[data-cl-replicas]').textContent=String(s.replicas);root.querySelector('[data-cl-runtime]').textContent=s.mode==='sleep'?'Aucune réplique web dans cet exemple':s.mode==='restart'?'Nouvelle instance illustrative':'Réplique illustrative en activité';root.querySelector('[data-cl-state-grid]').dataset.mode=s.mode;root.querySelector('[data-cl-state-verdict]').textContent=s.mode==='sleep'?'Le code web ne tourne plus dans cet exemple. PostgreSQL et Blob restent durables ; leurs ressources et leurs coûts ne sont pas arrêtés.':s.mode==='restart'?'L’instance web redémarre avec la même base et les mêmes documents. Ce schéma ne démontre ni les droits d’accès ni la réussite d’un redémarrage réel.':'La réplique exécute l’application ; PostgreSQL et Blob conservent les données indépendamment.';});
 const viewport=root.querySelector('[data-cl-viewport]'),canvas=root.querySelector('[data-cl-canvas]'),fallback=root.querySelector('[data-cl-fallback]');
 let THREE,renderer,vector=false;
 try {
  THREE=await import('./vendor/three/three.module.js');
  const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
  if(context)renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false});
  else {const {SVGRenderer}=await import('./vendor/three/svg-renderer.js');renderer=new SVGRenderer();vector=true;renderer.domElement.setAttribute('aria-hidden','true');renderer.domElement.classList.add('cl-vector');viewport.append(renderer.domElement);}
 }catch{return;}
 const cameraControls=root.querySelector('[data-cl-camera]');cameraControls.hidden=false;canvas.hidden=vector;fallback.hidden=true;
 viewport.dataset.render=vector?'svg3d':'three';
 if(!vector)renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(0x0d1914,1);renderer.outputColorSpace=THREE.SRGBColorSpace;
 const labelLayer=document.createElement('div');labelLayer.className='cl-projected-labels';labelLayer.setAttribute('aria-hidden','true');viewport.append(labelLayer);const vectorLabels=[];
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0d1914,34,65);
 scene.add(new THREE.AmbientLight(0xffefd0,vector?.65:1.5));
 const light=new THREE.DirectionalLight(0xffdca0,vector?1.1:4);light.position.set(-5,12,8);scene.add(light);
 const fill=new THREE.DirectionalLight(0xa6c8b3,vector?.7:3);fill.position.set(6,7,-8);scene.add(fill);
 const camera=new THREE.PerspectiveCamera(42,1,.1,100);
 let theta=.54,phi=.84,distance=26,zoom=1,width=1,height=1,visible=false,raf=0,last=0,time=0,lost=false,lastDraw=0;
 const rig=new THREE.Group();scene.add(rig);
 const gold=0xd4b977,sage=0x9abbab,dim=0x314939;
 const material=(color,opacity=1)=>vector?new THREE.MeshLambertMaterial({color,transparent:opacity<1,opacity}):new THREE.MeshStandardMaterial({color,roughness:.48,metalness:.38,transparent:opacity<1,opacity});
 const nodes={},selectables=[],edgeObjects=[];
 const positions={client:[-8,0,1.3],ingress:[-5,0,1.3],app:[-.8,0,1.3],sql:[5.5,0,-.8],blob:[5.5,0,3.8],registry:[-4.1,0,-4.4],identity:[-.5,0,5.3],admin:[-6,0,5.3],jobs:[.3,0,-4.5],mcp:[4.1,0,-4.6]};
 const labels={client:'01  NAVIGATEUR',ingress:'02  HTTPS FILTRÉ',app:'03  CONTAINER APP',sql:'04  POSTGRESQL',blob:'05  BLOB PRIVÉ',registry:'06  ACR / IMAGES',identity:'07  IDENTITÉS',admin:'08  CLOUD SHELL',jobs:'09  JOBS MANUELS',mcp:'10  MCP INTERNE'};
 function box(w,h,d,color,parent,x=0,y=0,z=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(color));mesh.renderOrder=3;mesh.position.set(x,y,z);parent.add(mesh);return mesh;}
 function outline(mesh,color=gold){const line=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),new THREE.LineBasicMaterial({color,transparent:true,opacity:.55}));mesh.add(line);return line;}
 function label(text,parent,y=2.1,scale=3){
  if(vector){const anchor=new THREE.Object3D();anchor.position.y=y;parent.add(anchor);const el=document.createElement('span');el.textContent=text;el.dataset.mobile=/^\d{2}/.test(text)?text.slice(0,2):text.startsWith('DNS')?'SQL PRIVÉ':'VNET';labelLayer.append(el);anchor.userData.labelElement=el;vectorLabels.push({anchor,el});return anchor;}
  const c=document.createElement('canvas');c.width=640;c.height=100;const ctx=c.getContext('2d');ctx.fillStyle='#0c1914d9';ctx.fillRect(0,0,640,100);ctx.strokeStyle='#c9b57a77';ctx.strokeRect(1,1,638,98);ctx.font='500 29px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f0e2bd';ctx.fillText(text,320,50);
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false}));sprite.scale.set(scale,scale/6.4,1);sprite.position.y=y;sprite.userData.labelCanvas=c;sprite.userData.labelTexture=texture;parent.add(sprite);return sprite;
 }
 const base=box(21,.2,15,0x1e3023,rig,0,-.65,0);base.renderOrder=-10;outline(base);
 const network=box(11.9,.05,12.5,0x2b4230,rig,2.4,-.51,0);network.renderOrder=-9;outline(network,0x80a28d);
 const grid=new THREE.GridHelper(20,25,0x7d8f6c,0x506447);grid.renderOrder=-8;grid.position.y=-.49;grid.material.transparent=true;grid.material.opacity=.17;rig.add(grid);
 const networkLabel=new THREE.Group();networkLabel.position.set(2,-.25,7);label('VNET / SERVICES CLOUD',networkLabel,0,5);rig.add(networkLabel);
 Object.entries(positions).forEach(([key,p])=>{
  const group=new THREE.Group();group.position.set(...p);rig.add(group);const materials=[];
  const plate=box(2.5,.18,1.85,key==='jobs'||key==='mcp'?0x39402a:0x314d39,group,0,-.25,0);const line=outline(plate);
  if(key==='sql'){
   for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.76,.76,.42,20),material(i===2?gold:0x61785a));m.position.y=i*.4+.2;group.add(m);materials.push(m.material);outline(m);}
  }else if(key==='blob'){
   for(let i=0;i<4;i++){const file=box(.52,1.05,.82,0x6d8b73,group,(i%2-.5)*.8,.5,(Math.floor(i/2)-.5)*.65);materials.push(file.material);outline(file);}
  }else if(key==='identity'){
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.09,10,35),material(gold));ring.position.y=1.05;group.add(ring);box(.95,.65,.5,0x7c8053,group,0,.4,0);
  }else if(key==='client'||key==='admin'){
   box(1.7,.1,1.15,0x78937b,group,0,.02,0);const monitor=box(1.65,1.05,.12,0x405e4e,group,0,.72,-.3);outline(monitor);box(1.42,.78,.02,0x91ab87,group,0,.73,-.22);
  }else if(key==='ingress'){
   const frame=box(1.55,1.5,.32,0x607352,group,0,.65,0);outline(frame);const gate=box(1.1,1.1,.35,0x12251b,group,0,.6,.05);outline(gate);const signal=new THREE.Mesh(new THREE.TorusGeometry(.24,.025,8,24),material(gold));signal.position.set(0,.68,.26);group.add(signal);
  }else {
   const count=key==='registry'?3:key==='jobs'?2:1;
   for(let i=0;i<count;i++){const h=key==='registry'?.38:.95;const mesh=box(1.65,h,1.05,key==='app'?0x82976b:key==='mcp'?0x6d7754:0x536e54,group,0,h/2+i*(h+.12),0);outline(mesh);materials.push(mesh.material);
    for(let n=0;n<3;n++)box(.18,.05,.025,gold,group,-.48+n*.27,h*.6+i*(h+.12),.54);
   }
  }
  // Invisible hit volume lets mouse/touch selection complement the DOM controls.
  const hit=new THREE.Mesh(new THREE.BoxGeometry(2.5,2.2,1.9),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=.6;hit.userData.key=key;group.add(hit);selectables.push(hit);
  const marker=new THREE.Mesh(new THREE.TorusGeometry(1.25,.025,6,64),new THREE.MeshBasicMaterial({color:gold}));marker.rotation.x=-Math.PI/2;marker.position.y=-.1;group.add(marker);
  const nodeLabel=label(labels[key],group,key==='registry'?1.85:2.05,key==='app'?3.5:3.05);
  nodes[key]={group,line,marker,materials,label:nodeLabel,labelText:labels[key]};
 });
 const connections=[
  ['http1','client','ingress',false,'traffic'],['http2','ingress','app',false,'traffic'],['sql','app','sql',false,'traffic'],['blob','app','blob',false,'traffic'],
  ['image','registry','app',false,'image'],['jobImage','registry','jobs',false,'image'],['mcpImage','registry','mcp',false,'image'],
  ['pull','identity','registry',false,'identity'],['exec','admin','app',false,'traffic'],['jobBlob','jobs','blob',false,'traffic'],
  ['dispatch','app','jobs',true,'recipe'],['agentMcp','jobs','mcp',true,'recipe'],['mcpSql','mcp','sql',true,'recipe']
 ];
 connections.forEach(([id,a,b,dashed,kind],i)=>{
  const p=new THREE.Vector3(...positions[a]),q=new THREE.Vector3(...positions[b]);p.y=.02;q.y=.02;
  const middle=p.clone().lerp(q,.5);middle.y=.25+((i%3)*.07);
  const curve=new THREE.QuadraticBezierCurve3(p,middle,q);const geometry=new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
  const color=kind==='identity'?gold:dashed?0xc2a36d:sage;
  const mat=dashed?new THREE.LineDashedMaterial({color,dashSize:vector?6:.14,gapSize:vector?5:.13,transparent:true,opacity:.5}):new THREE.LineBasicMaterial({color,transparent:true,opacity:.5});
  const line=new THREE.Line(geometry,mat);line.renderOrder=1;line.computeLineDistances();rig.add(line);
  const pulse=new THREE.Mesh(new THREE.SphereGeometry(.055,8,6),new THREE.MeshBasicMaterial({color}));pulse.position.copy(curve.getPoint((i*.13)%1));rig.add(pulse);edgeObjects.push({id,line,pulse,curve,dashed,phase:i*.13});
 });
 const privateLabel=new THREE.Group();privateLabel.position.set(2.4,.15,-.6);label('DNS PRIVÉ + PRIVATE LINK',privateLabel,0,3.2);rig.add(privateLabel);
 const particles=new THREE.BufferGeometry();const coords=[];for(let i=0;i<70;i++)coords.push(Math.sin(i*31.7)*12,2+Math.cos(i*13.9)*3,Math.sin(i*7.7)*8);particles.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));scene.add(new THREE.Points(particles,new THREE.PointsMaterial({color:0xc9bb8a,size:.035,transparent:true,opacity:.45})));
 function cameraPosition(){
  const n=new THREE.Vector3(Math.sin(theta)*Math.sin(phi),Math.cos(phi),Math.cos(theta)*Math.sin(phi));
  const right=new THREE.Vector3(n.z,0,-n.x).normalize(),up=new THREE.Vector3().crossVectors(n,right).normalize();
  const tanY=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),tanX=tanY*camera.aspect;
  let fit=0;for(const x of [-11,11])for(const y of [-1,3.8])for(const z of [-8,8]){const p=new THREE.Vector3(x,y,z),depth=p.dot(n);fit=Math.max(fit,depth+Math.abs(p.dot(right))/tanX,depth+Math.abs(p.dot(up))/tanY);}
  distance=fit*1.04*zoom;camera.position.copy(n.multiplyScalar(distance));camera.lookAt(0,0,0);
 }
 function draw(){if(!lost&&!flat){cameraPosition();renderer.render(scene,camera);if(vector){scene.updateMatrixWorld();vectorLabels.forEach(({anchor,el})=>{let parent=anchor,shown=true;while(parent){if(!parent.visible)shown=false;parent=parent.parent;}el.hidden=!shown;const p=anchor.getWorldPosition(new THREE.Vector3()).project(camera);el.style.left=`${(p.x+1)*width/2}px`;el.style.top=`${(-p.y+1)*height/2}px`;});}}}
 function update(){privateLabel.visible=!path.planned||path.nodes.includes('sql');Object.entries(nodes).forEach(([key,node])=>{const active=path.nodes.includes(key);node.group.visible=!path.planned||active;
 const text=path.labels?.[key]||labels[key];
 if(text!==node.labelText){node.labelText=text;const el=node.label.userData.labelElement;if(el){el.textContent=text;el.dataset.mobile=key==='app'?(path.key==='practitioner'?'ASTRO':path.key.toUpperCase()):({jobs:'WORKERS',mcp:'MCP',registry:'ACR',sql:'BASE',blob:'DOCS',identity:'DROITS',client:'WEB',ingress:'HTTPS',admin:'ADMIN'}[key]||key.toUpperCase());}else{const c=node.label.userData.labelCanvas,ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='#0c1914d9';ctx.fillRect(0,0,640,100);ctx.strokeStyle='#c9b57a77';ctx.strokeRect(1,1,638,98);ctx.font='500 27px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f0e2bd';ctx.fillText(text,320,50);node.label.userData.labelTexture.needsUpdate=true;}}
 node.line.material.opacity=active?.8:.15;node.marker.visible=key===selection;node.materials.forEach(m=>{m.emissive.setHex(key===selection?0x51421a:0x000000);m.emissiveIntensity=.3;});});edgeObjects.forEach(e=>{e.line.visible=e.id!=='dispatch'||path.key==='orpheus';e.line.material.opacity=path.edges.includes(e.id)?e.dashed?.8:.9:.06;e.line.material.linewidth=path.edges.includes(e.id)?2:1;e.pulse.visible=path.edges.includes(e.id)&&!e.dashed;});draw();}sceneUpdate=update;
 function resize(){const rect=viewport.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();draw();}
 function allowed(){return !lost&&!flat&&visible&&!document.hidden&&document.documentElement.dataset.motion==='on';}
 function tick(t){raf=0;if(!allowed())return;if(vector&&t-lastDraw<90){raf=requestAnimationFrame(tick);return;}lastDraw=t;if(last)time+=Math.min((t-last)/1000,.05);last=t;edgeObjects.forEach(e=>{e.pulse.position.copy(e.curve.getPoint((time*.16+e.phase)%1));});draw();raf=requestAnimationFrame(tick);}
 function sync(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;draw();if(allowed())raf=requestAnimationFrame(tick);}
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(viewport);else window.addEventListener('resize',resize);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync();},{rootMargin:'60px'}).observe(viewport);else visible=true;
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});document.addEventListener('visibilitychange',sync);
 cameraControls.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.clRotate)theta+=b.dataset.clRotate==='left'?-.22:.22;if(b.dataset.clZoom)zoom=THREE.MathUtils.clamp(zoom+(b.dataset.clZoom==='in'?-.1:.1),.6,1.6);if(b.hasAttribute('data-cl-reset')){theta=.54;phi=.84;zoom=1;}if(b.hasAttribute('data-cl-flat')){flat=!flat;canvas.hidden=flat||vector;renderer.domElement.toggleAttribute('hidden',flat);labelLayer.hidden=flat;fallback.hidden=!flat;b.setAttribute('aria-pressed',String(flat));b.textContent=flat?'Revenir en 3D':'Vue schématique';}resize();sync();});
 const surface=renderer.domElement;let start=null,dragged=false;surface.addEventListener('pointerdown',e=>{if(e.button!==0)return;start={x:e.clientX,y:e.clientY,theta};dragged=false;surface.setPointerCapture(e.pointerId);});surface.addEventListener('pointermove',e=>{if(!start)return;if(Math.abs(e.clientX-start.x)>5)dragged=true;if(dragged){theta=start.theta+(e.clientX-start.x)*.006;draw();}});
 surface.addEventListener('pointerup',e=>{if(!start)return;if(!dragged){const r=surface.getBoundingClientRect(),pointer=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);const ray=new THREE.Raycaster();ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(selectables,false)[0];if(hit)choose(hit.object.userData.key);}start=null;});surface.addEventListener('pointercancel',()=>start=null);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;sync();canvas.hidden=true;labelLayer.hidden=true;fallback.hidden=false;cameraControls.hidden=true;viewport.dataset.render='fallback';});
 resize();update();sync();
}
