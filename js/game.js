/** Portfolio-only asset reader. The Java game and its files are never mutated. */
export function initGameCase() {
  const root = document.querySelector('[data-gm-root]');
  if (!root) return;
  const base = root.dataset.gmAssets;
  const definitions = {idle:[6,180,'Repos / IDLE','Six frames, 0,18 seconde par frame dans le chargement par défaut. Une animation discrète conserve une présence quand le joueur ne se déplace pas.'],walk:[8,100,'Marche / WALK','Huit frames, 0,10 seconde par frame : la succession des appuis rend le déplacement lisible.'],run:[7,75,'Course / RUN','Sept frames, 0,075 seconde par frame dans le chargement par défaut. La cadence est plus rapide que celle de la marche.'],shoot:[8,100,'Tir / séquence graphique','Huit frames présentes dans les assets. Cet aperçu examine les poses ; il ne démontre ni projectile, ni dégâts, ni intégration complète du tir.']};
  const sprites = [...root.querySelectorAll('[data-gm-sprite]')].map(img=>({img,kind:img.dataset.gmSprite,seq:img.dataset.gmSprite==='player'?'idle':img.dataset.gmSprite,count:img.dataset.gmSprite==='player'?6:4,delay:img.dataset.gmSprite==='player'?180:180,index:0,last:0}));
  const player = sprites.find(s=>s.kind==='player');
  let manualPause=false, frameId=0;
  const visible = new Set();
  function display(s) { s.img.src=`${base}${s.seq}-${String(s.index+1).padStart(2,'0')}.png`; if(s===player)root.querySelector('[data-gm-frame]').textContent=`Frame ${s.index+1} / ${s.count}`; }
  function allowed() {return !manualPause && !document.hidden && document.documentElement.dataset.motion==='on';}
  function tick(time) {
    frameId=0;
    if(!allowed() || !visible.size)return;
    sprites.forEach(s=>{
      if(!visible.has(s.img.closest('[data-gm-visible]')))return;
      if(!s.last)s.last=time;
      if(time-s.last>=s.delay){s.index=(s.index+1)%s.count;s.last=time;display(s);}
    });
    frameId=requestAnimationFrame(tick);
  }
  function sync() { if(frameId)cancelAnimationFrame(frameId); frameId=0; sprites.forEach(s=>s.last=0); if(allowed()&&visible.size)frameId=requestAnimationFrame(tick); }
  if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target));sync();},{rootMargin:'100px'});root.querySelectorAll('[data-gm-visible]').forEach(e=>obs.observe(e));}
  else root.querySelectorAll('[data-gm-visible]').forEach(e=>visible.add(e));
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
  document.addEventListener('visibilitychange',sync);
  const controls=root.querySelector('[data-gm-player-controls]');controls.hidden=false;
  root.querySelector('[data-gm-tools]').hidden=false;
  controls.addEventListener('click',event=>{
    const button=event.target.closest('[data-gm-animation]');const d=definitions[button?.dataset.gmAnimation];if(!d)return;
    controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    Object.assign(player,{seq:button.dataset.gmAnimation,count:d[0],delay:d[1],index:0,last:0});display(player);
    root.querySelector('[data-gm-animation-title]').textContent=d[2];root.querySelector('[data-gm-animation-description]').textContent=d[3];sync();
  });
  const play=root.querySelector('[data-gm-play]');
  play.addEventListener('click',()=>{manualPause=!manualPause;play.setAttribute('aria-pressed',String(!manualPause));play.textContent=manualPause?'Lire les sprites':'Mettre les sprites en pause';sync();});
  root.querySelector('[data-gm-next]').addEventListener('click',()=>{manualPause=true;play.setAttribute('aria-pressed','false');play.textContent='Lire les sprites';player.index=(player.index+1)%player.count;display(player);sync();});
  const screens=root.querySelector('[data-gm-screens]');screens.hidden=false;
  screens.addEventListener('click',event=>{const b=event.target.closest('[data-gm-screen]');if(!b)return;screens.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',String(e===b)));root.querySelectorAll('[data-gm-screen-panel]').forEach(e=>e.hidden=e.dataset.gmScreenPanel!==b.dataset.gmScreen);});
  const engine=root.querySelector('[data-gm-engine-controls]');engine.hidden=false;
  const stages={input:['PlayerController','Lire l’intention du joueur.','Le contrôleur fournit l’état des commandes au personnage. L’intention doit ensuite être conciliée avec le mouvement, les collisions et l’état d’animation.'],physics:['Player / CollisionManager','Transformer une intention en mouvement.','Le personnage met à jour son état et ses déplacements. Le système de collision confronte le déplacement aux formes de la map ; le dessin et la géométrie de collision restent des responsabilités distinctes.'],animation:['AnimationManager / PlayerState','Choisir une pose au bon moment.','L’état courant sélectionne la séquence. Le temps écoulé détermine la frame ; une image graphique ne suffit pas à définir la collision ou les dégâts.'],render:['GameScreen.render / GameMapRenderer','Composer la profondeur en 2D.','La caméra est mise à jour, les couches du monde sont rendues, puis le joueur et les éléments animés, enfin le premier plan. Le schéma éclaté rend cet ordre de composition visible.']};
  engine.addEventListener('click',event=>{const b=event.target.closest('[data-gm-engine]');const d=stages[b?.dataset.gmEngine];if(!d)return;engine.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',String(e===b)));root.querySelector('.gm-engine-layout').dataset.stage=b.dataset.gmEngine;['code','title','text'].forEach((key,i)=>root.querySelector(`[data-gm-engine-${key}]`).textContent=d[i]);});
  sync();
}
