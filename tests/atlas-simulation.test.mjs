import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('isolated incidents preserve unrelated services and require verification', async()=>{
 const {atlasState}=await import('../js/atlas-model.js');
 const web=atlasState('http',0),dns=atlasState('dns',0),loss=atlasState('restore',0);
 assert.equal(web.health.http,'fault');assert.equal(web.health.dns,'ok');
 assert.equal(dns.health.dns,'fault');assert.equal(dns.health.http,'ok');
 assert.equal(loss.health.fixture,'fault');assert.equal(loss.health.backup,'ok');
 assert.equal(atlasState('restore',2).health.fixture,'recovering');
 assert.equal(atlasState('restore',3).health.fixture,'ok');
 for(const s of ['http','dns','restore']){assert.equal(atlasState(s,0).live,false);assert.equal(atlasState(s,3).resolved,true);}
 assert.equal(atlasState('bad',99).key,'normal');
});
test('published page exposes accessible local-only incident controls and portrait art',()=>{
 const p=read('html/projet-atlas-it-lab.html');
 for(const key of ['normal','http','dns','restore']) assert.match(p,new RegExp(`data-atlas-scenario="${key}"`));
 assert.match(p,/data-atlas-next/);assert.match(p,/data-atlas-reset/);assert.match(p,/Simulation pédagogique/);assert.match(p,/aria-live="polite"/);assert.match(p,/data-atlas-canvas/);assert.match(p,/css\/atlas\.css/);assert.match(p,/atlas-it-lab-cinematic\.webp/);
});
