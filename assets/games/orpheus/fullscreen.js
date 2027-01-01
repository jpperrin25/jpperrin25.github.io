// Standalone export: the parent portfolio supplies its own control in embeds.
if (window.self !== window.top) {
 // Keep the embedded canvas uncluttered.
} else {
 const button=document.createElement('button');
 button.type='button';button.id='nereide-fullscreen';button.textContent='⛶';
 button.setAttribute('aria-label','Plein écran');button.setAttribute('aria-pressed','false');
 button.title='Plein écran';
 const help=document.createElement('div');help.id='nereide-fullscreen-help';
 help.setAttribute('role','status');help.hidden=true;
 document.body.append(button,help);
 let timer;
 const update=()=>{
  const active=!!document.fullscreenElement;
  button.textContent=active?'✕':'⛶';
  const label=active?'Quitter le plein écran':'Plein écran';
  button.title=label;button.setAttribute('aria-label',label);
  button.setAttribute('aria-pressed',String(active));
 };
 const note=()=>{
  help.textContent='Le jeu remplit déjà la fenêtre. Safari peut conserver ses barres de navigation ; pour un accès agrandi, utilisez le bouton Plein écran depuis le portfolio.';
  help.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{help.hidden=true;},6500);
 };
 button.addEventListener('click',async()=>{
  try{
   if(document.fullscreenElement&&document.exitFullscreen){await document.exitFullscreen();}
   else if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen({navigationUI:'hide'});}
   else{note();}
  }catch{note();}
  update();document.getElementById('canvas')?.focus();
 });
 document.addEventListener('fullscreenchange',update);
}
