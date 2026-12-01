/* Shared exam state and text rendering, independent of the question renderer. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ExamCore=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function pages(paper){const out=[];for(const q of paper.questions){const key=q.groupId||q.materialId;let page=key&&out.find(p=>p.key===key);if(!page){page={name:'page-'+q.number,key,materialId:q.materialId,questions:[]};out.push(page)}page.questions.push(q)}return out}
 function surveyJSON(paper){return {showTitle:false,showQuestionNumbers:'off',showProgressBar:false,showNavigationButtons:false,checkErrorsMode:'onComplete',pages:pages(paper).map(p=>({name:p.name,elements:p.questions.map(q=>({type:'radiogroup',name:q.id,title:`${q.number}. ${q.prompt}`,isRequired:false,choices:q.options.map((text,value)=>({value,text:text==='ABCD'[value]?text:`${'ABCD'[value]}. ${text}`}))}))}))}}
 function cleanAnswers(paper,answers={}){return Object.fromEntries(paper.questions.filter(q=>Number.isInteger(answers[q.id])&&answers[q.id]>=0&&answers[q.id]<q.options.length).map(q=>[q.id,answers[q.id]]))}
 function remaining(attempt,now=Date.now()){return Math.max(0,Math.ceil((attempt.deadline-now)/1000))}
 function materialHTML(material){return !material?'':material.documents.map(d=>`<article class="paper-document" lang="en"><h3>${escape(d.title)}</h3>${d.meta?.length?`<dl>${d.meta.map(([a,b])=>`<dt>${escape(a)}</dt><dd>${escape(b)}</dd>`).join('')}</dl>`:''}${d.blocks.map(b=>{
 if(b.type==='paragraph')return `<p>${escape(b.text).replace(/\[(\d+)\]/g,'<strong class="paper-blank">[$1]</strong>')}</p>`;
 if(b.type==='image'&&/^\/api\/exam-media\/[a-z0-9-]+\.png$/.test(b.url))return `<img class="paper-photo" src="${escape(b.url)}" alt="${escape(b.alt||'Question diagram')}" loading="lazy">`;
 if(b.type==='list')return `<ol>${b.items.map(t=>`<li>${escape(t)}</li>`).join('')}</ol>`;
 if(b.type==='table')return `<div class="paper-table"><table><thead><tr>${b.columns.map(t=>`<th scope="col">${escape(t)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(row=>`<tr>${row.map(t=>`<td>${escape(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(b.type==='gallery')return `<div class="paper-gallery" aria-label="Willowbrook Gallery floor plan">${[101,102,103,104,107,106,105].map(n=>`<div class="room room-${n}"><strong>${n}</strong><span>${escape(b.rooms.find(r=>Number(r[0])===n)[1])}</span></div>`).join('')}<div class="gallery-entrance">↑ Entrance</div></div>`;
 throw Error('Unsupported material block');}).join('')}</article>`).join('')}
 function recordResult(state,paper,attempt,result,knownIds){
 const at=new Date(attempt.submittedAt||Date.now()).toISOString(),date=at.slice(0,10);const known=new Set(state.attempts.map(a=>a.eventId));
 for(const r of result.results){const eventId=attempt.attemptId+':'+r.id;if(known.has(eventId))continue;state.attempts.push({id:r.id,part:r.part,ok:r.ok,date,at,choice:r.choice,eventId,mode:'paper',paperId:paper.id});known.add(eventId);if(!r.ok&&(!knownIds||knownIds.has(r.id)))state.errors[r.id]={reason:r.choice===null?'套卷漏答':'套卷错题',date};}
 }
 return {pages,surveyJSON,cleanAnswers,remaining,materialHTML,recordResult};
});
