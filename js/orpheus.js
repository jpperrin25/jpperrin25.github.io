import { missionState, canAdvance, advanceMission } from './orpheus-model.js?v=4.16.1';

/** A visual explanation of a proposed architecture, never a live agent runtime. */
export function initOrpheus() {
 const root=document.querySelector('[data-oa-root]'); if(!root)return;
 const keys=['mission','context','agents','models','policy','tools','sandbox','proof'];
 let selected=0;
 const controls=root.querySelector('[data-oa-module-controls]');
 const modules=[...root.querySelectorAll('[data-oa-module]')];
 function selectModule(key) {
  selected=Math.max(0,keys.indexOf(key));
  modules.forEach(el=>el.hidden=el.dataset.oaModule!==key);
  controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.oaSelect===key)));
  root.querySelector('[data-oa-selected-label]').textContent=modules[selected].querySelector('.oa-contract').textContent;
  draw();
 }
 controls.hidden=false;
 controls.addEventListener('click',e=>{const b=e.target.closest('[data-oa-select]');if(b)selectModule(b.dataset.oaSelect);});

 const canvas=root.querySelector('[data-oa-canvas]');
 const ctx=canvas.getContext('2d');
 let width=0,height=0,frame=0,last=0,clock=0,visible=false,beaconVisible=false;
 const rand=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const centers=keys.map((_,i)=>{const a=i*Math.PI/4-.4;return [Math.cos(a)*1.22,Math.sin(a)*.78,Math.sin(a*2)*.35];});
 const points=centers.flatMap((c,k)=>Array.from({length:24},(_,j)=>{
  const a=j*2.399963, r=.14+.25*Math.sqrt(j/24), z=(rand(k*31+j)-.5)*.5;
  return {x:c[0]+Math.cos(a)*r,y:c[1]+Math.sin(a)*r*.8,z:c[2]+z,cluster:k};
 }));
 const links=[];
 points.forEach((p,i)=>{const near=points.map((q,j)=>({j,d:(p.x-q.x)**2+(p.y-q.y)**2+(p.z-q.z)**2})).filter(q=>q.j!==i&&q.d<.19).sort((a,b)=>a.d-b.d).slice(0,3);near.forEach(q=>{if(q.j>i)links.push([i,q.j]);});});
 function project(p) {
  const a=clock*.025, c=Math.cos(a),s=Math.sin(a);
  const x=p.x*c+p.z*s,z=-p.x*s+p.z*c;
  const y=p.y*.91-z*.28, depth=p.y*.28+z*.91;
  const scale=Math.min(width/3.65,height/2.5)*(3.8/(3.8+depth));
  return {x:width/2+x*scale,y:height/2+y*scale,depth,scale};
 }
 function draw() {
  if(!ctx||!width||!height)return;
  ctx.clearRect(0,0,width,height);
  for(let i=0;i<75;i++){ctx.fillStyle=`rgba(224,211,167,${.1+rand(i+5)*.28})`;ctx.beginPath();ctx.arc(rand(i)*width,rand(i+400)*height,.35+rand(i+200)*.8,0,Math.PI*2);ctx.fill();}
  // Thin oblique orbital planes tie the synaptic clusters into one system.
  for(let ring=0;ring<3;ring++){
   ctx.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2;const p=project({x:1.55*Math.cos(a),y:(.27+ring*.18)*Math.sin(a),z:.55*Math.sin(a+ring)});i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}
   ctx.strokeStyle=`rgba(200,177,116,${.12+ring*.025})`;ctx.lineWidth=.6;ctx.stroke();
  }
  const ps=points.map(project);
  const cs=centers.map(c=>project({x:c[0],y:c[1],z:c[2]}));
  cs.forEach((c,i)=>{
   const active=i===selected;ctx.strokeStyle=active?'rgba(234,207,138,.6)':'rgba(156,188,171,.12)';ctx.lineWidth=active?1.1:.6;
   ctx.beginPath();ctx.moveTo(width/2,height/2);ctx.quadraticCurveTo(width/2+(c.x-width/2)*.35,c.y,c.x,c.y);ctx.stroke();
   const t=(clock*.24+i*.137)%1,x=width/2+(c.x-width/2)*t,y=height/2+(c.y-height/2)*t;
   ctx.beginPath();ctx.arc(x,y,active?2:1,0,Math.PI*2);ctx.fillStyle=active?'#ffe9ac':'#80a391';ctx.fill();
  });
  links.forEach(([i,j])=>{
   const active=points[i].cluster===selected;ctx.strokeStyle=active?'rgba(230,201,133,.4)':'rgba(124,172,148,.15)';ctx.lineWidth=active?.9:.6;
   ctx.beginPath();ctx.moveTo(ps[i].x,ps[i].y);ctx.lineTo(ps[j].x,ps[j].y);ctx.stroke();
   if(active && i%4===0){const t=(clock*.55+i*.19)%1;ctx.beginPath();ctx.arc(ps[i].x+(ps[j].x-ps[i].x)*t,ps[i].y+(ps[j].y-ps[i].y)*t,1.7,0,Math.PI*2);ctx.fillStyle='#ffecb3';ctx.fill();}
  });
  ps.forEach((p,i)=>{const active=points[i].cluster===selected;ctx.beginPath();ctx.arc(p.x,p.y,(active?2:1.1)*(1-p.depth*.12),0,Math.PI*2);ctx.fillStyle=active?'#eed39b':'#6f9c83';ctx.fill();});
  cs.forEach((c,i)=>{
   const active=i===selected,r=active?12:6;
   const glow=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,r*4);glow.addColorStop(0,active?'#e7c98288':'#8fae8544');glow.addColorStop(1,'#c8af7000');ctx.fillStyle=glow;ctx.fillRect(c.x-r*4,c.y-r*4,r*8,r*8);
   ctx.strokeStyle=active?'#ecd39c':'#96a78b';ctx.lineWidth=1;ctx.beginPath();ctx.arc(c.x,c.y,r,0,Math.PI*2);ctx.stroke();
   ctx.fillStyle=active?'#f5e8c5':'#b0c1a8';ctx.font=`${active?12:10}px monospace`;ctx.textAlign='center';ctx.fillText(String(i+1).padStart(2,'0'),c.x,c.y-r-8);
  });
  const radius=Math.min(width*.11,56), x=width/2,y=height/2;
  const halo=ctx.createRadialGradient(x,y,0,x,y,radius*2.7);halo.addColorStop(0,'#e1c98a55');halo.addColorStop(.4,'#c6ac6230');halo.addColorStop(1,'#b99f5c00');ctx.fillStyle=halo;ctx.fillRect(x-radius*3,y-radius*3,radius*6,radius*6);
  const orb=ctx.createRadialGradient(x-radius*.35,y-radius*.4,0,x,y,radius);orb.addColorStop(0,'#eedbaa');orb.addColorStop(.35,'#9b905b');orb.addColorStop(.8,'#35442b');orb.addColorStop(1,'#14231c');ctx.fillStyle=orb;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#e6ce8c66';ctx.lineWidth=.65;ctx.stroke();
 }
 function resize(){const box=canvas.getBoundingClientRect();width=box.width;height=box.height;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);draw();}
 function allowed(){return ctx&&visible&&!document.hidden&&document.documentElement.dataset.motion==='on';}
 function tick(t){frame=0;if(!allowed())return;if(last)clock+=Math.min((t-last)/1000,.05);last=t;draw();frame=requestAnimationFrame(tick);}
 function sync(){root.dataset.oaBeaconMotion=beaconVisible&&!document.hidden&&document.documentElement.dataset.motion==='on'?'on':'off';if(frame)cancelAnimationFrame(frame);frame=0;last=0;draw();if(allowed())frame=requestAnimationFrame(tick);}
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else{window.addEventListener('resize',resize);resize();}
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{rootMargin:'50px'}).observe(canvas);else visible=true;
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{beaconVisible=entries[0].isIntersecting;sync();}).observe(root.querySelector('.oa-mission-beacon'));else beaconVisible=true;
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 document.addEventListener('visibilitychange',sync);
 selectModule('mission');resize();sync();

 let state=missionState();
 const scenarios=root.querySelector('[data-oa-scenarios]'),actions=root.querySelector('[data-oa-mission-controls]');scenarios.hidden=false;actions.hidden=false;
 const stages=[
  ['MissionEnvelope','Définir une mission, pas un accès illimité.','Un objectif explicite, un dépôt identifié et un budget : l’orchestrateur prépare un parcours vérifiable dans un périmètre précis.','mission'],
  ['ContextBundle','Construire un contexte sourcé.','Le Context Builder sélectionne les fichiers et connaissances utiles. Leur contenu reste une donnée à examiner, jamais une autorisation d’agir.','context'],
  ['PolicyDecision / CapabilityGrant','Décider avant d’exécuter.','La politique vérifie la ressource et l’opération demandées. Elle peut autoriser, refuser ou demander une validation humaine.','policy'],
  ['ToolRequest / SandboxProfile','Exécuter à l’intérieur des limites.','Le Tool Gateway transmet une demande structurée. Le worker est prévu dans un environnement isolé, avec limites de fichiers, réseau, ressources et durée.','sandbox'],
  ['Verification / AuditEvent','Confronter le résultat aux preuves.','Les résultats et erreurs alimentent le journal. Une proposition de code doit être confrontée aux tests et à une revue indépendante ; un message convaincant ne suffit pas.','proof'],
  ['ChangeSet','Présenter avant d’appliquer.','Les modifications sont rassemblées en diff et comparées à leur base. Le Change Engine centralise leur application contrôlée ; le worker ne décide pas seul de modifier le dépôt hôte.','proof'],
  ['Mission Log / Knowledge Service','Conserver les preuves, puis apprendre.','L’historique garde la trace des décisions et des résultats. Les apprentissages candidats ne deviennent une mémoire canonique qu’après validation. Les capacités temporaires sont révoquées et l’environnement nettoyé.','context']
 ];
 function renderMission(){
  const stage=state.scenario==='read'&&state.step===5
   ? ['Findings / Report','Restituer les constats, sans modifier le dépôt.','L’exploration restitue une cartographie sourcée, les zones inconnues et les pistes de travail. Cette mission en lecture seule ne produit ni patch à appliquer ni modification du dépôt.','proof']
   : stages[state.step];
  const [contract,title,copy,key]=stage;const blocked=state.step===2&&state.scenario==='outside';const waiting=state.step===2&&state.scenario==='write'&&!state.approved;
  root.querySelector('[data-oa-step-number]').textContent=String(state.step+1).padStart(2,'0');root.querySelector('[data-oa-step-contract]').textContent=contract;
  root.querySelector('[data-oa-step-title]').textContent=blocked?'Hors périmètre : la mission s’arrête ici.':waiting?'Une proposition de patch exige une validation.':title;
  root.querySelector('[data-oa-step-copy]').textContent=blocked?'L’accès demandé sort des racines autorisées. Le refus reste journalisé ; l’action ne passe ni au worker ni à l’exécution.':waiting?'Ce scénario demande une écriture dans une zone isolée. Sans validation explicite de l’exemple, le parcours ne peut pas continuer.':copy;
  const verdict=blocked?'REFUSÉ · aucun accès hors périmètre.':waiting?'EN ATTENTE · validation de l’exemple requise.':state.step===6?'PARCOURS TERMINÉ · résultat illustratif, aucune opération réelle.':state.approved?'VALIDATION SIMULÉE · portée limitée à cet exemple.':'LECTURE PÉDAGOGIQUE · aucune opération réelle.';
  root.querySelector('[data-oa-verdict]').textContent=verdict;
  root.querySelector('[data-oa-mission-stage]').dataset.state=blocked?'denied':waiting?'waiting':'ready';
  const next=root.querySelector('[data-oa-next]');next.disabled=!canAdvance(state);next.textContent=state.step===6?'Parcours terminé':blocked?'Accès refusé':waiting?'Validation requise':'Étape suivante →';
  root.querySelector('[data-oa-approve]').hidden=!waiting;
  root.querySelectorAll('[data-oa-steps] li').forEach((el,i)=>{el.dataset.passed=String(i<state.step);if(i===state.step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
  scenarios.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.oaScenario===state.scenario)));
  selectModule(key);
 }
 scenarios.addEventListener('click',e=>{const b=e.target.closest('[data-oa-scenario]');if(b){state=missionState(b.dataset.oaScenario);renderMission();}});
 root.querySelector('[data-oa-next]').addEventListener('click',()=>{state=advanceMission(state);renderMission();});
 root.querySelector('[data-oa-restart]').addEventListener('click',()=>{state=missionState(state.scenario);renderMission();});
 root.querySelector('[data-oa-approve]').addEventListener('click',()=>{if(state.scenario==='write'&&state.step===2){state={...state,approved:true};renderMission();root.querySelector('[data-oa-next]').focus();}});
 renderMission();
}
