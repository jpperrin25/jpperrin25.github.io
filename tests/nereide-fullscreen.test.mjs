import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('Embedded game exposes an accessible fullscreen toggle without reloading the iframe',()=>{
 const html=read('html/projet-metroidvania.html');
 assert.match(html,/data-orpheus-fullscreen[^>]*aria-pressed="false"/);
 assert.match(html,/Plein écran/);
 const js=read('js/orpheus-play.js');
 assert.match(js,/requestFullscreen\(/);
 assert.match(js,/fullscreenchange/);
 assert.match(js,/is-expanded/);
 assert.match(js,/exitFullscreen\(/);
 assert.match(js,/allowFullscreen=true/);
 const css=read('css/orpheus-game-v2.css');
 assert.match(css,/gm-game-host\.is-expanded/);
 assert.match(css,/100dvh/);
 assert.match(css,/safe-area-inset/);
});
test('Standalone game exposes fullscreen outside embeds, with iPhone fallback',()=>{
 const html=read('assets/games/orpheus/index.html');
 assert.match(html,/viewport-fit=cover/);
 assert.match(html,/fullscreen\.js/);
 const js=read('assets/games/orpheus/fullscreen.js');
 assert.match(js,/window\.self !== window\.top/);
 assert.match(js,/requestFullscreen\(/);
 assert.match(js,/fullscreenchange/);
 assert.match(js,/Safari/);
});
