import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missionState, canAdvance, advanceMission } from '../js/orpheus-model.js';
test('sensitive mission cannot reach execution until explicit approval',()=>{
 let state=missionState('write');
 state=advanceMission(advanceMission(state));
 assert.equal(state.step,2); assert.equal(canAdvance(state),false);
 assert.deepEqual(advanceMission(state),state);
 state={...state,approved:true};state=advanceMission(state);assert.equal(state.step,3);
});
test('out of scope mission is blocked at policy, even with approval',()=>{
 let state={...missionState('outside'),step:2,approved:true};
 assert.equal(canAdvance(state),false);assert.equal(advanceMission(state).step,2);
});
test('read mission reaches last step without overflow and scenario reset clears approval',()=>{
 let state=missionState('read');for(let i=0;i<20;i++)state=advanceMission(state);
 assert.equal(state.step,6);assert.equal(canAdvance(state),false);
 assert.deepEqual(missionState('write'),{scenario:'write',step:0,approved:false});
 assert.equal(missionState('invalid').scenario,'read');
});
