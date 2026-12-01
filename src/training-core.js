(function(root){
 const category=q=>q.kind||(['single','double','triple'].includes(q.group)?q.group:q.part===7&&q.source&&q.number>=186&&q.number<=200?'triple':q.part===7&&q.source&&q.number>=176&&q.number<=185?'double':'single');
 const source=q=>q.source||'本站原创';
 const groupKey=q=>(q.part>=6||q.part===3||q.part===4)?source(q)+'|'+q.part+'|'+(q.group||q.id):q.id;
 function groups(questions){const m=new Map();for(const q of questions){const k=groupKey(q);if(!m.has(k))m.set(k,[]);m.get(k).push(q)}return [...m.values()]}
 function latest(attempts){const m=new Map();for(const a of attempts){if(!m.has(a.id)||String(a.at)>String(m.get(a.id).at))m.set(a.id,a)}return m}
 function uniqueQuestions(questions,preferredIds=[]){const preferred=new Set(preferredIds),m=new Map();for(const q of questions){if(q.readingHold)continue;const key=q.duplicateOf||q.id,old=m.get(key);if(!old||preferred.has(q.id)&&!preferred.has(old.id)||!preferred.has(old.id)&&old.duplicateOf&&!q.duplicateOf)m.set(key,q)}return [...m.values()]}
 function select(questions,attempts,errors,options={},rng=Math.random){const aliases=new Map(questions.map(q=>[q.id,q.duplicateOf||q.id])),seen=new Set(attempts.map(a=>aliases.get(a.id)||a.id)),today=options.today||new Date().toISOString().slice(0,10);let items=groups(uniqueQuestions(questions,options.preferredIds).filter(q=>(!options.source||source(q)===options.source)&&(!options.kind||options.kind==='all'||(options.kind==='multi'?['double','triple'].includes(category(q)):category(q)===options.kind))));
 if(options.strategy==='unseen')items=items.filter(g=>g.some(q=>!seen.has(q.duplicateOf||q.id)));
 if(options.strategy==='due')items=items.filter(g=>g.some(q=>errors[q.id]&&(!errors[q.id].due||errors[q.id].due<=today)));
 if(options.strategy!=='ordered')items=items.map(g=>({g,r:rng(),priority:g.some(q=>errors[q.id]&&(!errors[q.id].due||errors[q.id].due<=today))?0:g.some(q=>!seen.has(q.duplicateOf||q.id))?1:2})).sort((a,b)=>options.strategy==='mixed'?a.priority-b.priority||a.r-b.r:a.r-b.r).map(x=>x.g);
 const result=[];for(const g of items){if(result.length>=(options.limit||Infinity))break;result.push(...g)}return result;
 }
 function summary(questions,attempts){const active=uniqueQuestions(questions),aliases=new Map(questions.map(q=>[q.id,q.duplicateOf||q.id])),known=new Set(active.map(q=>q.duplicateOf||q.id)),first=new Map();for(const a of [...attempts].sort((a,b)=>String(a.at).localeCompare(String(b.at)))){const key=aliases.get(a.id)||a.id;if(known.has(key)&&!first.has(key))first.set(key,a)}const n=first.size;return {total:active.length,unique:n,firstAccuracy:n?Math.round([...first.values()].filter(a=>a.ok).length/n*100):null,coverage:active.length?Math.round(n/active.length*100):0,latest:latest(attempts)}}
 function review(error,ok,today){const old=error||{reason:'未标记',date:today};const streak=ok?Math.min(3,Number(old.streak||0)+(old.reviewedDate===today?0:1)):0,interval=ok?[1,1,3,7][streak]:1,d=new Date(today+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+interval);return {...old,streak,due:d.toISOString().slice(0,10),reviewedDate:today}}
 const api={category,source,groupKey,groups,select,summary,review,uniqueQuestions};root.TrainingCore=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
