// Load the actual Godot Web export only on demand; no external game service.
const launch=document.querySelector('[data-orpheus-launch]');
const host=document.querySelector('[data-orpheus-host]');
const stop=document.querySelector('[data-orpheus-stop]');
const status=document.querySelector('[data-orpheus-status]');
const fullscreen=document.querySelector('[data-orpheus-fullscreen]');
let frame;
if(launch&&host&&stop&&status&&fullscreen){
 const nativeActive=()=>document.fullscreenElement===host;
 const expanded=()=>host.classList.contains('is-expanded');
 const refresh=()=>{
  const active=nativeActive()||expanded();
  host.classList.toggle('is-native-fullscreen',nativeActive());
  fullscreen.setAttribute('aria-pressed',String(active));
  fullscreen.textContent=active?'✕ Quitter le plein écran':'⛶ Plein écran';
 };
 const setExpanded=value=>{
  host.classList.toggle('is-expanded',value);
  document.body.classList.toggle('gm-game-expanded',value);
  refresh();
 };
 async function leaveFullscreen(){
  setExpanded(false);
  if(nativeActive()&&document.exitFullscreen){
   try{await document.exitFullscreen();}catch{/* The browser may have exited already. */}
  }
  refresh();
 }
 fullscreen.addEventListener('click',async()=>{
  if(!frame)return;
  if(nativeActive()||expanded()){await leaveFullscreen();frame?.focus();return;}
  if(document.fullscreenEnabled&&host.requestFullscreen){
   try{await host.requestFullscreen({navigationUI:'hide'});refresh();frame?.focus();return;}
   catch{/* iPhone/embedded or denied request: retain the same game in expanded mode. */}
  }
  if(frame){setExpanded(true);frame.focus();}
 });
 document.addEventListener('fullscreenchange',refresh);
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&expanded()){
   event.preventDefault();setExpanded(false);fullscreen.focus();
  }
 });
 launch.addEventListener('click',()=>{
  if(frame){frame.focus();return;}
  frame=document.createElement('iframe');
  frame.title='ORPHEUS — Néréide-7, jeu Godot';
  frame.src=launch.dataset.orpheusGameUrl;
  frame.allow='fullscreen; gamepad; autoplay';
  frame.allowFullscreen=true;
  frame.setAttribute('referrerpolicy','same-origin');
  host.hidden=false;stop.hidden=false;launch.textContent='Revenir au jeu';
  status.textContent='Jeu ouvert. Sur téléphone, tournez en paysage et touchez Plein écran pour agrandir le jeu sans interrompre la partie.';
  host.append(frame);frame.focus();refresh();
  host.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 });
 stop.addEventListener('click',async()=>{
  if(!frame)return;
  await leaveFullscreen();
  if(!frame)return;
  frame.remove();frame=undefined;host.hidden=true;stop.hidden=true;launch.textContent='Relancer le jeu';
  status.textContent='Fenêtre fermée. Les sauvegardes déjà synchronisées restent dans ce navigateur.';
  launch.focus();
 });
}
