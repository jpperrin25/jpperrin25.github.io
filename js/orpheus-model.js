/** Deterministic educational simulation. No actual authorisation or tool execution. */
export function missionState(scenario='read') {
 return {scenario:['read','write','outside'].includes(scenario)?scenario:'read',step:0,approved:false};
}
export function canAdvance(state) {
 return state.step<6 && !(state.step===2 && (state.scenario==='outside' || (state.scenario==='write'&&!state.approved)));
}
export function advanceMission(state) {return canAdvance(state)?{...state,step:state.step+1}:state;}
