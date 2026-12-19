import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cloudState,selectCloudPath} from '../js/cloud-lab-model.js';
test('scaling the web to zero preserves managed data and manual job semantics',()=>{
 const s=cloudState('sleep');assert.equal(s.replicas,0);assert.equal(s.sql,'persistent');assert.equal(s.blob,'persistent');assert.equal(s.jobs,'manual');assert.equal(s.autonomousOperation,false);
});
test('illustrative wake and restart do not erase data or claim live evidence',()=>{
 for(const mode of ['awake','restart']){const s=cloudState(mode);assert.equal(s.replicas,1);assert.equal(s.sql,'persistent');assert.equal(s.blob,'persistent');assert.equal(s.live,false);}
});
test('recipe paths remain distinct and invalid selection uses overview',()=>{
 assert.equal(selectCloudPath('recipe').verifiedEndToEnd,false);assert.equal(selectCloudPath('recipe').kind,'recipe');
 assert.equal(selectCloudPath('bad').key,'overview');assert.equal(cloudState('bad').replicas,1);
});

test('future project mappings remain explicitly planned and isolated from proof of deployment',()=>{
 for(const key of ['pilotis','practitioner','orpheus']){
  const path=selectCloudPath(key);
  assert.equal(path.kind,'projection');assert.equal(path.planned,true);assert.equal(path.verifiedEndToEnd,false);
  for(const node of path.nodes)assert.ok(path.labels[node],`${key} describes ${node}`);
 }
 assert.equal(selectCloudPath('practitioner').nodes.includes('sql'),false);
 assert.equal(selectCloudPath('practitioner').nodes.includes('jobs'),false);
 assert.ok(selectCloudPath('orpheus').edges.includes('dispatch'));
 assert.equal(selectCloudPath('overview').planned,undefined);
});
