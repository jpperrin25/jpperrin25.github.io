// Load the actual Godot Web export only on demand; no external game service.
const launch=document.querySelector('[data-orpheus-launch]');
const host=document.querySelector('[data-orpheus-host]');
const stop=document.querySelector('[data-orpheus-stop]');
const status=document.querySelector('[data-orpheus-status]');
let frame;
if(launch&&host&&stop&&status){
 launch.addEventListener('click',()=>{
  if(frame){frame.focus();return;}
  frame=document.createElement('iframe');
  frame.title='ORPHEUS — Néréide-7, jeu Godot';
  frame.src=launch.dataset.orpheusGameUrl;
  frame.allow='fullscreen; gamepad; autoplay';
  frame.allowFullscreen=true;
  frame.setAttribute('referrerpolicy','same-origin');
  host.hidden=false;stop.hidden=false;launch.textContent='Revenir au jeu';
  status.textContent='Jeu ouvert. Touchez ou cliquez dans la fenêtre. Sur téléphone, préférez le mode paysage dans un onglet dédié.';
  host.append(frame);frame.focus();
  host.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 });
 stop.addEventListener('click',()=>{
  if(!frame)return;
  frame.remove();frame=undefined;host.hidden=true;stop.hidden=true;launch.textContent='Relancer le jeu';
  status.textContent='Fenêtre fermée. Les sauvegardes déjà synchronisées restent dans ce navigateur.';
  launch.focus();
 });
}
