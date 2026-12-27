const htmlSafe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readLink=(id,label)=>'<a class="reading-link" href="#read/'+encodeURIComponent(id)+'">'+htmlSafe(label)+'</a>';
const sourceLink=(url,label)=>'<a href="'+htmlSafe(url)+'" target="_blank" rel="noopener noreferrer">'+htmlSafe(label)+' ↗</a>';
const onetSource=code=>'https://www.onetonline.org/link/summary/'+encodeURIComponent(code);
function openStaxCredit(l){
 return '<section class="source-note"><h3>Source and license</h3><p>'+htmlSafe(l.book)+' · '+htmlSafe(l.authors||'OpenStax and contributors')+'. OpenStax, Rice University. '+sourceLink(l.url,'Original section')+' · '+sourceLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'</p><p>Text has been reformatted for reading. Figures, equations, some exercises and references may be omitted. Consult the original for the complete edition.</p></section>';
}
function onetCredit(code){
 return '<section class="source-note"><h3>Source and license</h3><p>Includes information from the O*NET 31.1 Database by the U.S. Department of Labor, Employment and Training Administration. O*NET® is a trademark of USDOL/ETA. '+sourceLink('https://www.onetcenter.org/database.html','Database')+' · '+sourceLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+(code?' · '+sourceLink(onetSource(code),'Occupation source'):'')+'</p><p>StartupOS has selected, grouped and reformatted the data. USDOL/ETA has not approved or endorsed these changes.</p></section>';
}
function skillList(items){
 return items.length?'<ul class="rating-list">'+items.map(([n,v])=>'<li><span>'+htmlSafe(n)+'</span><small>'+v.toFixed(2)+' / 5</small></li>').join('')+'</ul>':'<p class="muted">No qualifying ratings available in this selection.</p>';
}
function roleContext(r){
 return '<p>'+htmlSafe(r.description)+'</p><div class="reader-columns"><section><h3>Knowledge areas</h3>'+skillList(r.knowledge)+'</section><section><h3>Skills</h3>'+skillList(r.skills)+'</section></div><p class="muted">Importance ratings describe the occupation as a whole. They are not requirements for every job or for this individual task.</p>';
}
function relatedPassages(term){
 const normal=s=>' '+s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';
 const needle=normal(term);if(needle.trim().length<3)return '';
 const matches=[];
 for(const p of bookData.passages){
  if(!normal(p.text).includes(needle))continue;
  const l=lessonById[p.lesson];
  const text=normal(p.text),stem=' '+needle.trim();
  const definition= [' is ',' are ',' means ',' refers to ',' equals ',' measures '].some(x=>text.includes(stem+x));
  const score=(normal(p.heading).includes(needle)?3:0)+(normal(l.title).includes(needle)?4:0)+(definition?10:0);
  matches.push({p,l,score});
 }
 matches.sort((a,b)=>b.score-a.score);
 const used=new Set(),chosen=matches.filter(({l})=>{if(used.has(l.id))return false;used.add(l.id);return true;}).slice(0,3);
 if(!chosen.length)return '';
 return '<section><h2>In business practice</h2>'+chosen.map(({p,l})=>'<div class="role-context"><p>'+htmlSafe(p.text)+'</p>'+readLink(p.id,l.title+' · '+l.book)+'</div>').join('')+'</section>';
}
function renderReading(id,back){
 const e=library.find(x=>x.id===id);
 if(!e)return '<div class="empty">This entry could not be found. <a href="#all">Browse all topics</a>.</div>';
 let body='',credit='',heading=e.title,eyebrow=collections.find(c=>c.id===e.section)?.name||'Library';
 if(e.section==='lessons'){
  const l=lessonById[id];eyebrow=l.book+' / '+l.chapter;
  body=l.blocks.map(([k,v])=>{
   if(k==='h')return '<h2 class="lesson-heading">'+htmlSafe(v)+'</h2>';
   if(k==='list')return '<ul>'+v.map(s=>'<li>'+htmlSafe(s)+'</li>').join('')+'</ul>';
   if(k==='table')return '<div class="table-wrap"><table><tbody>'+v.map(row=>'<tr>'+row.split(' | ').map(cell=>'<td>'+htmlSafe(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
   const pid=passageByText.get(id+'\0'+v);
   return '<p'+(pid?' id="'+pid+'"':'')+'>'+htmlSafe(v)+'</p>';
  }).join('');
  credit=openStaxCredit(l);
 } else if(e.section==='passages'){
  const p=passageById[id],l=lessonById[p.lesson];heading=p.heading;eyebrow='Knowledge passage / '+l.book;
  body='<p class="passage-text">'+htmlSafe(p.text)+'</p><section><h2>Read in context</h2><p>This passage comes from <b>'+htmlSafe(l.title)+'</b> in '+htmlSafe(l.chapter)+'.</p><a class="reading-link" href="#read/'+l.id+'?p='+id+'">Open the complete lesson at this passage →</a></section>';
  credit=openStaxCredit(l);
 } else if(e.section==='roles'){
  const r=roleByCode[id.slice(5)];eyebrow='Career profile / '+r.sector;
  body=roleContext(r)+'<section><h2>Work tasks ('+r.tasks.length+')</h2><ul class="reading-links">'+r.tasks.map(t=>'<li>'+readLink(t,taskById[t].text)+'</li>').join('')+'</ul></section>';
  if(r.software.length)body+='<section><h2>Software categories</h2><p>'+r.software.map(htmlSafe).join(' · ')+'</p></section>';
  credit=onetCredit(r.code);
 } else if(e.section==='tasks'){
  const t=taskById[id];heading='Work task';eyebrow='Career work task / '+e.category;
  body='<p class="passage-text">'+htmlSafe(t.text)+'</p><section><h2>Associated occupations</h2>'+t.roles.map(([code,tid,score,type])=>{
   const r=roleByCode[code];return '<div class="role-context"><h3>'+readLink('role-'+code,r.title)+'</h3><p>'+htmlSafe(r.description)+'</p><p class="muted">'+htmlSafe(type||'Task')+(score!==null?' · Task importance '+score.toFixed(2)+' / 5':'')+' · Task ID '+htmlSafe(tid)+'</p><h4>Other tasks in this occupation</h4><ul class="reading-links">'+r.tasks.filter(x=>x!==id).slice(0,6).map(x=>'<li>'+readLink(x,taskById[x].text)+'</li>').join('')+'</ul><details><summary>Occupation knowledge and skills</summary>'+roleContext(r)+'</details></div>';
  }).join('')+'</section>';credit=onetCredit(t.roles[0][0]);
 } else {
  const term=definitionById[id]||(e.section==='dictionary'?termByName.get(e.title.toLowerCase().trim()):null);
  if(term){
   body=term.definitions.map(d=>'<section><p class="passage-text">'+htmlSafe(d.meaning)+'</p><p class="muted">'+htmlSafe(d.book)+' · '+htmlSafe(d.authors||'OpenStax and contributors')+' · '+sourceLink(d.url,'Source')+' · '+sourceLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'</p></section>').join('');
  }else body='<p class="passage-text">'+htmlSafe(e.summary)+'</p>';
  if(e.steps)body+='<section><h2>Steps to follow</h2><ol>'+e.steps.map(s=>'<li>'+htmlSafe(s)+'</li>').join('')+'</ol></section>';
  if(e.skills)body+='<section><h2>Skills to develop</h2><p>'+htmlSafe(e.skills)+'</p></section>';
  if(e.example)body+='<section><h2>'+({mistakes:'How to reduce the risk',tools:'Template or formula',cases:'Discussion prompt',careers:'Practice project'}[e.section]||'Example')+'</h2><p>'+htmlSafe(e.example)+'</p></section>';
  if(e.title==='Break-even calculator')body+='<section><h2>Calculate break-even units</h2><div class="filters"><label>Fixed costs<input id="fixed-cost" type="number" min="0" step="any" value="1000"></label><label>Price per unit<input id="unit-price" type="number" min="0" step="any" value="25"></label><label>Variable cost per unit<input id="unit-cost" type="number" min="0" step="any" value="10"></label></div><p id="calc-result" role="status"></p></section>';
  if(e.section==='dictionary')body+=relatedPassages(e.title);
  const related=library.filter(x=>x.id!==id&&x.section===e.section&&x.category===e.category).slice(0,6);
  if(related.length)body+='<section><h2>Related entries</h2><ul class="reading-links">'+related.map(x=>'<li>'+readLink(x.id,x.title)+'</li>').join('')+'</ul></section>';
  const words=e.title.toLowerCase().split(/\W+/).filter(x=>x.length>3);
  const matches=bookData.lessons.filter(l=>words.some(w=>l.title.toLowerCase().includes(w))).slice(0,5);
  if(matches.length)body+='<section><h2>Further reading</h2><ul class="reading-links">'+matches.map(l=>'<li>'+readLink(l.id,l.title+' · '+l.book)+'</li>').join('')+'</ul></section>';
 }
 return '<article class="reader"><a class="back-link" href="'+htmlSafe(back)+'">← Back to browsing</a><div class="reader-header"><span class="tag">'+htmlSafe(eyebrow)+'</span><h1>'+htmlSafe(heading)+'</h1></div><div class="reader-body">'+body+credit+'</div></article>';
}
function renderSources(){
 return '<article class="reader"><a class="back-link" href="#home">← Home</a><div class="reader-header"><h1>Sources &amp; licenses</h1></div><div class="reader-body"><p>The library combines original starter material with openly licensed textbook passages and occupational data. Reading passages link back to complete lessons.</p><h2>Textbooks</h2><ul>'+bookData.books.map(b=>'<li><b>'+htmlSafe(b.title)+'</b> — '+htmlSafe(b.authors||'OpenStax and contributors')+'. '+sourceLink('https://github.com/openstax/'+b.repo+'/tree/'+b.sha,'Source edition')+' · '+sourceLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'</li>').join('')+'</ul><p>OpenStax, Rice University. Text is reformatted. Figures, tables, equations and some exercises and references are omitted.</p>'+onetCredit('')+'<h2>Library counts</h2><p>'+bookData.passages.length.toLocaleString()+' distinct reading passages, '+bookData.lessons.length.toLocaleString()+' full text lessons, '+Object.keys(taskById).length.toLocaleString()+' distinct work task statements and '+Object.keys(roleByCode).length.toLocaleString()+' occupation profiles. Passages are excerpts from lessons, not separate full articles.</p></div></article>';
}
