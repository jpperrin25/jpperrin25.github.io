import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
const root=process.cwd();
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.wasm':'application/wasm','.pck':'application/octet-stream'};
const server=http.createServer(async(req,res)=>{try {const relative=new URL(req.url,'http://127.0.0.1').pathname.replace(/^\//,'')||'index.html';const file=path.resolve(root,relative);if(!file.startsWith(root+path.sep))throw Error('bad path');const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':bytes.length});res.end(bytes);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'orpheus-v23-web-'));
const chrome=spawn(process.env.CHROME,['--headless=new','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+temp,'about:blank'],{stdio:['ignore','ignore','pipe']});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function assert(x,msg){if(!x)throw Error(msg);console.log('PASS',msg);}
try{
 const wsURL=await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Chrome debug startup timeout')),15000);chrome.stderr.on('data',d=>{const m=String(d).match(/DevTools listening on (ws:\/\/[^\s]+)/);if(m){clearTimeout(t);resolve(m[1]);}});chrome.once('exit',code=>reject(Error('Chrome exit '+code)));});
 const ws=new WebSocket(wsURL);await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true})});const pending=new Map();let seq=0;let errors=[];let logs=[];let failed=[];let requests=[];
 ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.id&&pending.has(m.id)){const {r,j}=pending.get(m.id);pending.delete(m.id);m.error?j(Error(JSON.stringify(m.error))):r(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);if(m.method==='Runtime.consoleAPICalled'){const txt=m.params.args.map(a=>a.value??a.description??'').join(' ');logs.push(txt);if(m.params.type==='error'&&/SCRIPT ERROR|Failed to load|Parse Error|Cannot export|WebGL.*not|Uncaught/.test(txt))errors.push(txt);}if(m.method==='Network.responseReceived'&&m.params.response.status>=400)failed.push([m.params.response.status,m.params.response.url]);if(m.method==='Network.requestWillBeSent')requests.push(m.params.request.url);});
 function send(method,params={},sessionId){const id=++seq;ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));return new Promise((r,j)=>pending.set(id,{r,j}));}
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});const call=(m,p)=>send(m,p,sessionId);
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 const ev=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 async function waitFor(expr,ms=90000){const t=Date.now();while(Date.now()-t<ms){if(await ev(expr))return;await delay(400);}throw Error('Timeout '+expr+' / status '+await ev(`document.querySelector('#status-notice')?.innerText||''`));}
 async function shot(name){const im=await call('Page.captureScreenshot',{format:'png'});await fs.writeFile('/tmp/orpheus-v23-'+name+'.png',Buffer.from(im.data,'base64'));}
 async function clickAt(x,y){await call('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});await call('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});}
 async function key(code,key,windowsVirtualKeyCode,type){await call('Input.dispatchKeyEvent',{type,code,key,windowsVirtualKeyCode,nativeVirtualKeyCode:windowsVirtualKeyCode});}
 if (!process.env.FULLSCREEN_ONLY) {
 await call('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:'http://127.0.0.1:'+port+'/assets/games/orpheus/index.html'});
 await waitFor(`!!document.querySelector('#canvas')&&!document.querySelector('#status')`);
 await delay(800);assert(await ev('document.querySelector("#canvas").width>500'), 'Godot Web loaded with real canvas and no status error');await shot('web-menu');
 assert(await ev(`!!document.querySelector('#nereide-fullscreen')`),'standalone fullscreen control is available');
 await clickAt(300,354);await delay(600);await shot('web-game');
 await key('KeyD','d',68,'keyDown');await delay(700);await key('KeyD','d',68,'keyUp');await key('Space',' ',32,'keyDown');await delay(180);await key('Space',' ',32,'keyUp');await shot('web-jump');await delay(350);await key('Escape','Escape',27,'keyDown');await key('Escape','Escape',27,'keyUp');await delay(350);await shot('web-pause');
 assert(!errors.length,'Web engine emitted no fatal script/runtime errors');
 // Browser touch emulation is independent of the native physics test.
 await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true,screenOrientation:{type:'landscapePrimary',angle:90}});
 await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
 await call('Page.navigate',{url:'http://127.0.0.1:'+port+'/assets/games/orpheus/index.html'});
 await waitFor(`!!document.querySelector('#canvas')&&!document.querySelector('#status')`);
 await delay(500);
 const scale=390/720, off=(844-1280*scale)/2;
 const point=(x,y,id=0)=>({x:off+x*scale,y:y*scale,id,radiusX:4,radiusY:4,force:1});
 const tap=async(x,y)=>{await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point(x,y)]});await delay(80);await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
 assert(await ev('navigator.maxTouchPoints>=2&&document.querySelector("#canvas").width>500'),'landscape touch-emulated browser loads actual engine');
 await shot('touch-menu');
 await tap(300,354);await delay(550);await shot('touch-game');
 await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point(184,625,0)]});await delay(200);
 await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point(184,625,0),point(1190,650,1)]});await delay(300);
 await shot('touch-move-jump');await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(200);
 await tap(530,45);await delay(300);await shot('touch-atlas');
 assert(!errors.length,'touch emulation sends two finger input and map without fatal error');
 await call('Emulation.setTouchEmulationEnabled',{enabled:false});
 }
 await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});requests=[];
 await call('Page.navigate',{url:'http://127.0.0.1:'+port+'/html/projet-metroidvania.html'});await waitFor(`!!document.querySelector('[data-orpheus-launch]')`);await delay(600);
 assert(!requests.some(x=>x.includes('index.wasm')),'portfolio does not transfer WASM before launch');
 assert(await ev(`(async()=>{const i=document.querySelector('.gm-v2-hero-capture img');await i.decode();return i.src.includes('nereide-7-v23-cinematic.webp')&&i.naturalWidth===1536&&i.naturalHeight===1024})()`),'exact new cinematic cover loads on project page');
 assert(await ev(`document.querySelector('[data-orpheus-host]').hidden&&document.querySelector('.gm-motion-animated img').naturalWidth>=0`),'portfolio starts with game closed and motion study available');
 await ev(`document.querySelector('[data-orpheus-launch]').click()`);
 await waitFor(`(()=>{const f=document.querySelector('[data-orpheus-host] iframe');try{return !!f?.contentDocument?.querySelector('#canvas')&&!f.contentDocument.querySelector('#status')}catch{return false}})()`);await delay(600);await shot('portfolio-live');
 assert(await ev(`!document.querySelector('[data-orpheus-host]').hidden&&!!document.querySelector('[data-orpheus-host] iframe')`),'Godot embedded directly on portfolio');
 const isExpanded=`(()=>{const h=document.querySelector('[data-orpheus-host]');return document.fullscreenElement===h||h.classList.contains('is-expanded')})()`;
 assert(await ev(`(()=>{const f=document.querySelector('[data-orpheus-host] iframe');window.__gameFrame=f;return !f.contentDocument.querySelector('#nereide-fullscreen')})()`),'embedded game uses only the portfolio fullscreen toolbar');
 const center=await ev(`(()=>{const b=document.querySelector('[data-orpheus-fullscreen]');b.scrollIntoView({block:'center',behavior:'instant'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
 await clickAt(...center);await waitFor(isExpanded,8000);await delay(450);
 assert(await ev(`window.__gameFrame===document.querySelector('[data-orpheus-host] iframe')&&document.querySelector('[data-orpheus-fullscreen]').getAttribute('aria-pressed')==='true'`),'fullscreen keeps the identical running game and exit button');
 console.log('Fullscreen mode:',await ev(`document.fullscreenElement?'native':'expanded'`));await shot('fullscreen-desktop');
 await ev(`document.querySelector('[data-orpheus-fullscreen]').click()`);await waitFor(`!(${isExpanded})`,8000);
 // Force the exact no-native-API path on a mobile landscape viewport.
 await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true,screenOrientation:{type:'landscapePrimary',angle:90}});
 await ev(`Object.defineProperty(document,'fullscreenEnabled',{configurable:true,value:false});document.querySelector('[data-orpheus-fullscreen]').click()`);
 await waitFor(isExpanded,8000);
 const maxView=await ev(`(()=>{const h=document.querySelector('[data-orpheus-host]'),r=h.getBoundingClientRect();return {w:r.width,h:r.height,vw:innerWidth,vh:innerHeight,x:r.left,y:r.top,same:window.__gameFrame===h.querySelector('iframe'),fallback:h.classList.contains('is-expanded'),locked:document.body.classList.contains('gm-game-expanded')}})()`);
 console.log('Mobile fallback',JSON.stringify(maxView));
 assert(maxView.fallback&&maxView.same&&maxView.locked&&Math.abs(maxView.w-maxView.vw)<3&&Math.abs(maxView.h-maxView.vh)<3&&Math.abs(maxView.x)<3&&Math.abs(maxView.y)<3,'iPhone-style fallback fills viewport without reloading or scrolling');
 const visible=await ev(`(()=>{const b=document.querySelector('[data-orpheus-fullscreen]'),r=b.getBoundingClientRect(),at=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2),f=document.querySelector('[data-orpheus-host] iframe'),fr=f.getBoundingClientRect();return {button:at===b||b.contains(at),game:document.elementFromPoint(fr.x+fr.width/2,fr.y+fr.height/2)===f,header:getComputedStyle(document.querySelector('.site-header')).visibility,motion:getComputedStyle(document.querySelector('.motion-control')).visibility,center:[r.x+r.width/2,r.y+r.height/2]}})()`);
 console.log('Fullscreen layering',JSON.stringify(visible));
 assert(visible.button&&visible.game&&visible.header==='hidden'&&visible.motion==='hidden','expanded game and exit button really sit above all portfolio chrome');
 await shot('fullscreen-mobile-fallback');await clickAt(...visible.center);await waitFor(`!(${isExpanded})`,8000);
 assert(await ev(`!document.body.classList.contains('gm-game-expanded')&&window.__gameFrame===document.querySelector('[data-orpheus-host] iframe')`),'leaving fallback restores page and preserves the same game');
 await ev(`delete document.fullscreenEnabled`);await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});

 await ev(`document.querySelector('[data-orpheus-stop]').click()`);await waitFor(`document.querySelector('[data-orpheus-host]').hidden&&!document.querySelector('[data-orpheus-host] iframe')`,8000);assert(true,'close game removes iframe');
 for(const [name,w,h] of [['desktop',1440,1000],['mobile',390,844]]){
  await call('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:name==='mobile'});await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await delay(200);
  const stats=await ev(`(async()=>{const imgs=[...document.querySelectorAll('.gm-v2-shot img')];for(const i of imgs)i.loading='eager';await Promise.all(imgs.map(i=>i.decode().catch(()=>null)));const width=document.documentElement.clientWidth;const bad=[...document.querySelectorAll('.gm-v2 h1,.gm-v2 h2,.gm-v2 h3,.gm-v2 article,.gm-v2 figure')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&(r.left<-2||r.right>width+2)}).map(el=>el.tagName+el.textContent.slice(0,30));return {width,scroll:document.documentElement.scrollWidth,bad,n:imgs.length,valid:imgs.every(i=>i.naturalWidth===1280&&i.naturalHeight===720),reduce:getComputedStyle(document.querySelector('.gm-motion-static')).display}})()`);
  console.log(name,JSON.stringify(stats));assert(stats.bad.length===0&&stats.scroll<=stats.width+2&&stats.valid&&stats.n===20&&stats.reduce==='block',name+' responsive gallery and static reduced-motion');
 }
 await call('Page.navigate',{url:'http://127.0.0.1:'+port+'/html/projets.html'});
 await waitFor(`!!document.querySelector('.ribbon-film a[href$="projet-metroidvania.html"] img')`);
 assert(await ev(`(async()=>{const imgs=[...document.querySelectorAll('img[src*="nereide-7-v23-cinematic.webp"]')];for(const i of imgs){i.loading='eager';await i.decode()}return imgs.length>=3&&imgs.every(i=>i.naturalWidth===1536&&i.naturalHeight===1024)})()`),'new cover loads in catalog and both ribbon copies');
 assert(!errors.length,'no fatal browser errors');assert(!failed.some(x=>x[1].startsWith('http://127.0.0.1')&&!x[1].endsWith('/favicon.ico')),'no missing local files');console.log('Godot console:',logs.filter(x=>/Godot|Renderer|WebGL|ERROR|warning/i.test(x)).slice(0,15));ws.close();
}finally{chrome.kill('SIGTERM');server.close();await delay(300);await fs.rm(temp,{recursive:true,force:true});}
