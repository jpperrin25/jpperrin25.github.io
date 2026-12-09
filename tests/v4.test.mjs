import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp, passage, initV4 } from '../js/v4.js';
test('scroll progress stays finite and bounded above and below the viewport',()=>{
 assert.equal(passage(2000,500,900),0);
 assert.equal(passage(-1000,500,900),1);
 assert.equal(passage(200,500,900),.5);
 assert.ok(Number.isFinite(passage(0,0,0)));
 assert.equal(clamp(-4),0);assert.equal(clamp(4),1);
});
function fixture(reduced=false,saved=false){
 const events={}, changes={}, root={dataset:{},style:{setProperty(){}},scrollHeight:1800};
 const classes=new Set();let cancelled=0;let queued=0;
 const button={hidden:true,disabled:false,setAttribute(k,v){this[k]=v;},addEventListener(k,v){events[k]=v;}};
 const pref={matches:reduced,addEventListener(k,v){changes[k]=v;}};
 globalThis.window={innerHeight:900,scrollY:0,matchMedia:q=>q.includes('prefers-reduced')?pref:{matches:true},addEventListener(){}};
 globalThis.document={documentElement:root,body:{classList:{toggle(k,v){v?classes.add(k):classes.delete(k);}}},querySelector:q=>q==='[data-motion-toggle]'?button:null,querySelectorAll:()=>[],addEventListener(){},getAnimations:()=>[{effect:{target:{closest:()=>true}},cancel(){cancelled++;}}]};
 globalThis.localStorage={getItem:()=>String(saved),setItem(){}};
 globalThis.requestAnimationFrame=()=>++queued;
 initV4({enter(){}});
 return{root,button,pref,classes,cancelled:()=>cancelled,click:()=>events.click(),change:v=>{pref.matches=v;changes.change();}};
}
test('manual pause stops motion and can resume without changing system preference',()=>{
 const f=fixture();assert.equal(f.root.dataset.motion,'on');f.click();assert.equal(f.root.dataset.motion,'off');assert.ok(f.cancelled()>0);assert.equal(f.button['aria-pressed'],'true');f.click();assert.equal(f.root.dataset.motion,'on');
});
test('system reduced motion takes precedence and removes continuous animation class',()=>{
 const f=fixture(true);assert.equal(f.root.dataset.motion,'off');assert.equal(f.button.disabled,true);assert.equal(f.classes.has('motion-live'),false);f.change(false);assert.equal(f.root.dataset.motion,'on');f.change(true);assert.equal(f.root.dataset.motion,'off');
});
test('saved pause is respected on the next page',()=>{
 const f=fixture(false,true);assert.equal(f.root.dataset.motion,'off');assert.equal(f.button.textContent,'Activer les animations');
});
