// The library contains real source records. Reading passages are excerpts from
// complete lessons, and work tasks are distinct statements from career data.
const roleByCode=careerData.roles, taskById=careerData.tasks;
const lessonById=Object.fromEntries(bookData.lessons.map(x=>[x.id,x]));
const passageById=Object.fromEntries(bookData.passages.map(x=>[x.id,x]));
const definitionById=Object.fromEntries(bookData.terms.map(x=>[x.id,x]));
const termByName=new Map(bookData.terms.map(x=>[x.title.toLowerCase().trim(),x]));
const passageByText=new Map(bookData.passages.map(p=>[p.lesson+'\0'+p.text,p.id]));
collections.push(
 {id:'lessons',name:'Business Lessons',icon:'book',color:'blue',desc:'Read complete lessons in finance, management, marketing and more.'},
 {id:'passages',name:'Knowledge Passages',icon:'book',color:'violet',desc:'Find detailed passages and read them in their original lesson.'},
 {id:'roles',name:'Career Profiles',icon:'brief',color:'green',desc:'Explore occupations, skills, knowledge and work tasks.'},
 {id:'tasks',name:'Career Work Tasks',icon:'tools',color:'teal',desc:'Explore distinct work tasks across business and related industries.'}
);
const shorten=(s,n=230)=>s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s;
const firstSentence=s=>(s.match(/^.*?[.!?](?:\s|$)/)||[s])[0].trim();
for(const l of bookData.lessons)library.push({id:l.id,title:l.title,section:'lessons',category:l.book,summary:l.summary,searchText:l.chapter+' '+l.blocks.map(b=>Array.isArray(b[1])?b[1].join(' '):b[1]).join(' ')});
for(const t of bookData.terms)library.push({id:t.id,title:t.title,section:'dictionary',category:t.definitions[0].book,summary:t.definitions[0].meaning,searchText:t.definitions.map(d=>d.meaning+' '+d.book).join(' ')});
for(const p of bookData.passages){
 const l=lessonById[p.lesson];
 library.push({id:p.id,title:shorten(p.heading+' — '+firstSentence(p.text),125),section:'passages',category:l.book,summary:shorten(p.text),searchText:p.text+' '+l.title+' '+l.chapter});
}
for(const r of Object.values(roleByCode))library.push({id:'role-'+r.code,title:r.title,section:'roles',category:r.sector,summary:r.description,searchText:r.knowledge.map(x=>x[0]).concat(r.skills.map(x=>x[0])).join(' ')});
for(const t of Object.values(taskById)){
 const r=roleByCode[t.roles[0][0]];
 library.push({id:t.id,title:t.text,section:'tasks',category:r.sector,summary:'Work task associated with '+r.title+'.',searchText:t.roles.map(x=>roleByCode[x[0]]?.title||'').join(' ')});
}
