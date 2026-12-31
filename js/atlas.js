import {atlasState} from './atlas-model.js?v=1';

export async function initAtlas(){
 const root=document.querySelector('[data-atlas-root]');if(!root)return;
 let state=atlasState(), draw=()=>{};
 const controls=root.querySelector('[data-atlas-controls]'),buttons=root.querySelector('[data-atlas-buttons]');
 const next=root.querySelector('[data-atlas-next]'),reset=root.querySelector('[data-atlas-reset]');
 controls.hidden=false;buttons.hidden=false;
 function update(){
  controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.atlasScenario===state.key)));
  root.querySelector('[data-atlas-count]').textContent=state.key==='normal'?'00 / RÉGIME NOMINAL':`${state.title} · ${state.step+1}/${state.steps.length}`;
  root.querySelector('[data-atlas-phase]').textContent=state.phase;
  root.querySelector('[data-atlas-description]').textContent=state.description;
  const progress=root.querySelector('[data-atlas-progress]');progress.replaceChildren(...state.steps.map((name,i)=>{const li=document.createElement('li');li.dataset.done=String(i<=state.step);li.setAttribute('aria-label',name);if(i===state.step)li.setAttribute('aria-current','step');return li;}));
  root.querySelectorAll('[data-atlas-health]').forEach(el=>{const s=state.health[el.dataset.atlasHealth];el.dataset.status=s;el.querySelector('strong').textContent={ok:'OK',fault:'EN PANNE',recovering:'EN COURS'}[s];});
  next.disabled=state.resolved;next.textContent=state.resolved&&state.key!=='normal'?'Incident résolu ✓':'Étape suivante →';
  reset.disabled=state.key==='normal';draw();
 }
 controls.addEventListener('click',e=>{const b=e.target.closest('[data-atlas-scenario]');if(b){state=atlasState(b.dataset.atlasScenario);update();}});
 next.addEventListener('click',()=>{if(!state.resolved){state=atlasState(state.key,state.step+1);update();}});
 reset.addEventListener('click',()=>{state=atlasState();update();});update();
 const visual=root.querySelector('[data-atlas-visual]'),canvas=root.querySelector('[data-atlas-canvas]'),labelLayer=root.querySelector('[data-atlas-labels]'),fallback=root.querySelector('[data-atlas-fallback]');
 try{
  const T=await import('./vendor/three/three.module.js');
  let renderer,vector=false;
  try{const ctx=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});if(ctx)renderer=new T.WebGLRenderer({canvas,context:ctx,antialias:true});}catch{}
  if(!renderer){const {SVGRenderer}=await import('./vendor/three/svg-renderer.js');renderer=new SVGRenderer();vector=true;renderer.domElement.setAttribute('aria-hidden','true');visual.append(renderer.domElement);}
  if(!vector)renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(0x0d1b20,1);renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,8,-8,.1,80);
  scene.add(new T.AmbientLight(0xffead1,vector?.8:2.1));const light=new T.DirectionalLight(0xffdda4,vector?1.2:3.1);light.position.set(-7,12,9);scene.add(light);const rim=new T.DirectionalLight(0x89bfff,vector?.6:2.5);rim.position.set(6,5,-12);scene.add(rim);
  const color={flow:0x84e1af,manage:0x78bff5,backup:0xe9bf7c,mcp:0xc7a3ef,fault:0xff7970,recover:0xf4cc78};
  const mat=(c)=>vector?new T.MeshLambertMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.48,metalness:.48});
  function box(w,h,d,c,p,x=0,y=0,z=0){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));p.add(m);m.position.set(x,y,z);return m;}
  function outline(mesh,c=0x8db0a6){mesh.add(new T.LineSegments(new T.EdgesGeometry(mesh.geometry),new T.LineBasicMaterial({color:c,transparent:true,opacity:.6})));return mesh;}
  const base=outline(box(18.9,.36,10.4,0x243b3d,scene,-2,-.54,0),0x6c9894);
  const cloudPlate=outline(box(4.5,.34,10.4,0x213744,scene,10.15,-.54,0),0x568baf);
  const srvPlate=outline(box(7.5,.12,4.2,0x304a42,scene,2.1,-.28,2.3),0x64987a);
  const cliPlate=outline(box(6,.12,4.2,0x304a42,scene,-7,-.28,2.3),0x64987a);
  const mgmt=outline(box(17.6,.12,2.5,0x253d4a,scene,-2,-.28,-3.3),0x6494b4);
  for(const p of [base,cloudPlate,srvPlate,cliPlate,mgmt])p.renderOrder=-2;
  const grid=new T.GridHelper(18,18,0x5c7778,0x3c5455);grid.position.set(-2,-.195,0);grid.scale.z=.53;grid.material.transparent=true;grid.material.opacity=.2;scene.add(grid);
  const defs={controller:{p:[-7,0,-3.2],label:'CONTRÔLE / ANSIBLE',kind:'laptop'},gateway:{p:[-2,0,.1],label:'GATEWAY / nftables',kind:'gateway'},client:{p:[-7.5,0,2.8],label:'CLIENT / SONDES',kind:'laptop'},server:{p:[2.2,0,2.8],label:'SERVEUR / DNS HTTP',kind:'server'},backup:{p:[5.6,0,2.9],label:'RESTIC / LOCAL',kind:'disk'},mcp:{p:[2.6,0,-3.25],label:'MCP / OBSERVATEUR',kind:'server'},cloud:{p:[10.1,0,2.7],label:'AZURE BLOB / PRIVÉ',kind:'cloud'},chat:{p:[10.1,0,-3.25],label:'CHATGPT / PRIVÉ',kind:'chat'}};
  const nodes={};
  for(const [key,d] of Object.entries(defs)){
   const group=new T.Group();group.position.set(...d.p);scene.add(group);const tile=outline(box(2.5,.16,2.1,0x33515a,group,0,-.08,0),0x91b3ad);
   const signal=new T.Mesh(new T.TorusGeometry(1.16,.045,7,32),new T.MeshBasicMaterial({color:0x9bd1b8}));signal.rotation.x=-Math.PI/2;signal.position.y=.045;group.add(signal);
   let y=1.6;
   if(d.kind==='laptop'){outline(box(1.78,.09,1.45,0x779c9a,group,0,.16,.1));outline(box(1.8,1.16,.13,0x3f6970,group,0,.77,-.55));box(1.56,.91,.025,0x84cabf,group,0,.77,-.465);for(let n=0;n<3;n++)box(.22,.025,.02,0xc0e5d6,group,-.48+n*.3,.47,-.43);}
   else if(d.kind==='server'){let count=key==='server'?3:2;for(let i=0;i<count;i++){const m=outline(box(1.65,.42,1.2,0x46656b,group,0,.28+i*.47,0));box(.95,.12,.02,0x1e373b,group,-.16,.28+i*.47,.61);for(let n=0;n<2;n++)box(.1,.07,.03,n?0xd9bf82:0x8de4ae,group,.43+n*.22,.28+i*.47,.62);m.renderOrder=2;}y=count===3?1.72:1.28;}
   else if(d.kind==='gateway'){outline(box(1.85,.78,1.15,0x5b7c77,group,0,.48,0));for(let i=0;i<5;i++)box(.2,.15,.06,0x1a3033,group,-.62+i*.31,.44,.6);for(let i=0;i<3;i++)box(.13,.04,.05,0x8de4ae,group,-.35+i*.33,.78,.58);}
   else if(d.kind==='disk'||d.kind==='cloud'){for(let i=0;i<3;i++){const disk=new T.Mesh(new T.CylinderGeometry(.76,.76,.35,22),mat(d.kind==='cloud'?0x658fab:0xc2a06b));disk.position.y=.27+i*.42;outline(disk,d.kind==='cloud'?0x9dd6f4:0xf5d9a1);group.add(disk);}y=1.62;}
   else{const core=new T.Mesh(new T.IcosahedronGeometry(.73,1),mat(0x8f82c2));core.position.y=.93;outline(core,0xe0caff);group.add(core);const halo=new T.Mesh(new T.TorusGeometry(.92,.032,8,36),new T.MeshBasicMaterial({color:0xc7a3ef}));halo.rotation.x=Math.PI/2;halo.position.y=.92;group.add(halo);y=1.9;}
   const anchor=new T.Object3D();anchor.position.y=y+.22;group.add(anchor);const el=document.createElement('span');el.className='atlas-label';el.textContent=d.label;el.dataset.compact={controller:'ANSIBLE',gateway:'GATEWAY',client:'CLIENT',server:'SERVEUR',backup:'RESTIC',mcp:'MCP',cloud:'AZURE',chat:'CHATGPT'}[key];labelLayer.append(el);nodes[key]={group,anchor,el,signal,tile};
  }
  const links=[['controller','gateway','manage'],['controller','server','manage'],['controller','client','manage'],['client','gateway','flow'],['gateway','server','flow'],['server','backup','backup'],['backup','cloud','backup'],['controller','mcp','mcp'],['mcp','chat','mcp']];
  const edges=[];
  function line(a,b,k){const v=new T.Vector3(a[0],.02,a[2]),w=new T.Vector3(b[0],.02,b[2]);const middle=new T.Vector3(v.x,.02,w.z);const points=[v,middle,w].filter((p,i,list)=>i===0||p.distanceTo(list[i-1])>.001);const g=new T.BufferGeometry().setFromPoints(points);const material=k==='flow'?new T.LineBasicMaterial({color:color[k],transparent:true,opacity:.9}):new T.LineDashedMaterial({color:color[k],dashSize:.28,gapSize:.13,transparent:true,opacity:.8});const l=new T.Line(g,material);l.computeLineDistances();scene.add(l);return l;}
  for(const [a,b,k] of links)edges.push({a,b,k,l:line(defs[a].p,defs[b].p,k)});
  let angle=.38,width=1,height=1;
  function render(){
   width=visual.clientWidth;height=visual.clientHeight;if(!width||!height)return;
   renderer.setSize(width,height,false);const aspect=width/height,view=Math.max(16,27/aspect);camera.left=-view*aspect/2;camera.right=view*aspect/2;camera.top=view/2;camera.bottom=-view/2;camera.position.set(25*Math.sin(angle),23,25*Math.cos(angle));camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.render(scene,camera);scene.updateMatrixWorld(true);
   for(const node of Object.values(nodes)){const p=node.anchor.getWorldPosition(new T.Vector3()).project(camera);node.el.style.left=`${(p.x*.5+.5)*width}px`;node.el.style.top=`${(-p.y*.5+.5)*height}px`;node.el.hidden=p.z>1||Math.abs(p.x)>1||Math.abs(p.y)>1;}
  }
  draw=()=>{const affected=state.key!=='normal'&&!state.resolved;const fault=state.step===2?color.recover:color.fault;for(const [k,n] of Object.entries(nodes)){const hit=affected&&state.focus.includes(k);n.signal.material.color.setHex(hit?fault:0x9bd1b8);n.el.dataset.status=hit?(state.step===2?'recovering':'fault'):'ok';}for(const e of edges){const hit=affected&&((state.key==='restore'&&e.k==='backup')||(state.key!=='restore'&&e.k==='flow'&&e.b==='server'));e.l.material.color.setHex(hit?fault:color[e.k]);e.l.material.opacity=affected&&!hit?.35:.95;}render();};
  visual.dataset.render=vector?'svg3d':'three';canvas.hidden=vector;fallback.hidden=true;root.querySelector('[data-atlas-camera]').hidden=false;
  root.querySelector('[data-atlas-camera]').addEventListener('click',e=>{const b=e.target.closest('[data-atlas-turn]');if(b){const turn=Number(b.dataset.atlasTurn);angle=turn?angle+turn*.32:.38;render();}});
  let down=null;
  canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){down=e.clientX;canvas.setPointerCapture(e.pointerId);}});
  canvas.addEventListener('pointermove',e=>{if(down!==null){angle+=(e.clientX-down)*.008;down=e.clientX;render();}});
  const stop=()=>{down=null;};canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);
  new ResizeObserver(render).observe(visual);draw();
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.hidden=true;fallback.hidden=false;labelLayer.hidden=true;root.querySelector('[data-atlas-camera]').hidden=true;draw=()=>{};});
 }catch{canvas.hidden=true;fallback.hidden=false;labelLayer.replaceChildren();visual.dataset.render='fallback';}
}
