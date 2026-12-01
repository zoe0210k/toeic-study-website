(function(root){
 const clone=x=>structuredClone(x),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function map(base,local,remote){const result=clone(remote||{});for(const key of new Set([...Object.keys(base||{}),...Object.keys(local||{})])){if(!eq(base?.[key],local?.[key])){if(local?.[key]===undefined)delete result[key];else result[key]=clone(local[key])}}return result}
 // A scoring correction must update the same legacy attempt, not create another.
 const attemptKey=a=>a.eventId||JSON.stringify([a.id,a.at]);
 const scoreKey=h=>h.entryId||JSON.stringify([h.date,h.type,h.l,h.r]);
 const index=(a,key)=>Object.fromEntries(a.map(x=>[key(x),x]));
 // Three-way merge: only locally changed fields overwrite the latest cloud.
 // Task checkboxes merge individually. Errors/notes retain deletions via base.
 function merge(base,local,remote){const out=clone(remote);for(const k of ['exam','minutes','focus'])if(!eq(base[k],local[k]))out[k]=local[k];
 for(const k of ['errors','cards','notes'])out[k]=map(base[k],local[k],remote[k]);
 out.tasks=clone(remote.tasks||{});for(const d of new Set([...Object.keys(base.tasks||{}),...Object.keys(local.tasks||{})])){const before=base.tasks[d]||[],after=local.tasks[d]||[],latest=out.tasks[d]||[false,false,false,false];for(let i=0;i<4;i++)if(Boolean(before[i])!==Boolean(after[i]))latest[i]=Boolean(after[i]);if(after.length||before.length)out.tasks[d]=latest}
 const events=new Map(remote.attempts.map(a=>[attemptKey(a),a]));for(const a of local.attempts)events.set(attemptKey(a),a);out.attempts=[...events.values()].sort((a,b)=>String(a.at).localeCompare(String(b.at)));
 out.history=Object.values(map(index(base.history,scoreKey),index(local.history,scoreKey),index(remote.history,scoreKey))).sort((a,b)=>a.date.localeCompare(b.date));return out;
 }
 const api={merge,eq,clone};root.StudyMerge=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
