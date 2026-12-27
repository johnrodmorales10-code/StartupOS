(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const paths={
 home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
 book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1zM12 6v14"/>',
 route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h10a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h10"/>',
 brief:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12c5 4 15 4 20 0M12 13v3"/>',
 building:'<path d="M3 21h18M5 21V4h10v17M15 10h4v11M8 8h4M8 12h4M8 16h4"/>',
 alert:'<path d="m12 3 10 18H2zM12 9v5M12 17h.01"/>',
 tools:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h10M8 12h1m3 0h1m3 0h1M8 16h1m3 0h1m3 0h1"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 settings:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
};
const icon=name=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(paths[name]||'')+'</svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=new Map(library.map(e=>[e.id,e]));
for(const e of library)e._search=[e.title,e.category,e.summary,e.example,e.skills,e.searchText,...(e.steps||[])].join(' ').toLowerCase();
const main=$('#main'), settings=$('#settings-dialog'), article=$('#article-dialog');
const navLink=(id,name,ico)=>'<a class="nav-item" data-nav="'+id+'" href="#'+id+'">'+icon(ico)+esc(name)+'</a>';
$('#navigation').innerHTML=navLink('home','Home','home')+collections.map(c=>navLink(c.id,c.name,c.icon)).join('');
$('#library-nav').innerHTML=navLink('all','All Topics','grid');
$('#settings-icon').innerHTML=icon('settings');$('#menu-toggle').innerHTML=icon('menu');
const art='<canvas class="hero-art orbit-canvas" aria-hidden="true"></canvas>';
let active='home',query='',category='',page=1;
const perPage=24;
function closeMenu(){ $('#sidebar').classList.remove('open');$('#scrim').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false'); }
$('#menu-toggle').addEventListener('click',()=>{const open=$('#sidebar').classList.toggle('open');$('#scrim').hidden=!open;$('#menu-toggle').setAttribute('aria-expanded',String(open));});
$('#scrim').addEventListener('click',closeMenu);
function home(){
 main.innerHTML=`<section class="hero"><div class="hero-copy"><div class="eyebrow">BUSINESS KNOWLEDGE HUB</div><h1>Explore business.<br>Build your future.</h1><p>Learn business concepts, discover careers, and follow practical guides from idea to launch.</p>
 <form class="searchbox" id="home-search">${icon('search')}<input id="search-input" aria-label="Search the library" placeholder="Search terms, careers, guides..." autocomplete="off"><span class="shortcut">Ctrl K</span></form></div>${art}</section>
 <div class="section-head"><div><h2>Explore the library</h2><p>Browse complete lessons, detailed passages and career information.</p></div><a class="text-link" href="#all">View all topics &#8594;</a></div>
 <div class="library-stats"><span><b>${bookData.passages.length.toLocaleString()}</b> reading passages</span><span><b>${bookData.lessons.length.toLocaleString()}</b> lessons</span><span><b>${Object.keys(taskById).length.toLocaleString()}</b> work tasks</span></div>
 <div class="grid">${collections.map(c=>`<a class="card collection" href="#${c.id}"><div class="card-top"><span class="tile ${c.color}">${icon(c.icon)}</span><span class="arrow" aria-hidden="true">&#8599;</span></div><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p></a>`).join('')}</div>
 <div class="section-head"><div><h2>Start learning</h2><p>Featured resources from the library.</p></div></div>
 <div class="lower"><section class="panel">${guides.slice(0,3).map((e,i)=>`<a class="feature-row" href="#read/${e.id}"><span class="num">0${i+1}</span><span><b>${esc(e.title)}</b><small>Learning roadmap &middot; Beginner</small></span></a>`).join('')}</section>
 <section class="panel"><span class="tag">FEATURED TERM</span><div class="term-title">Cash flow</div><p>The movement of cash into and out of a business.</p><a class="text-link" href="#read/${glossary.find(e=>e.title==='Cash flow').id}">Explore definition &#8599;</a></section></div>`;
 $('#home-search').addEventListener('submit',e=>{e.preventDefault();const q=$('#search-input').value.trim();location.hash='all'+(q?'?q='+encodeURIComponent(q):'');});
}
function filtered(){
 const words=query.toLowerCase().split(/\s+/).filter(Boolean);
 return library.filter(e=>(active==='all'||e.section===active)&&(!category||e.category===category)&&words.every(w=>e._search.includes(w)));
}
function listing(){
 const c=collections.find(x=>x.id===active), title=c?c.name:'All Topics';
 const cats=[...new Set(library.filter(e=>active==='all'||e.section===active).map(e=>e.category))].sort();
 main.innerHTML=`<h1 class="page-title">${esc(title)}</h1><p class="page-intro">${esc(c?c.desc:'Browse every entry across the StartupOS business library.')}</p>
 <div class="filters"><input id="filter-query" aria-label="Search entries" placeholder="Search this collection..." value="${esc(query)}"><select id="filter-category" aria-label="Filter by subject"><option value="">All subjects</option>${cats.map(x=>`<option value="${esc(x)}" ${x===category?'selected':''}>${esc(x)}</option>`).join('')}</select></div>
 <div id="results"></div>`;
 $('#filter-query').addEventListener('input',e=>{query=e.target.value;page=1;rememberBrowse();results();});
 $('#filter-category').addEventListener('change',e=>{category=e.target.value;page=1;rememberBrowse();results();});
 results();
}
function results(){
 const found=filtered(), pages=Math.max(1,Math.ceil(found.length/perPage));page=Math.min(page,pages);
 const slice=found.slice((page-1)*perPage,page*perPage);
 $('#results').innerHTML=`<div class="results-meta" role="status">${found.length} ${found.length===1?'entry':'entries'} &middot; Page ${page} of ${pages}</div>
 ${slice.length?`<div class="grid">${slice.map(e=>`<a class="card entry-card" href="#read/${e.id}"><span class="tag">${esc(e.category)}</span><h3>${esc(e.title)}</h3><p>${esc(e.summary)}</p></a>`).join('')}</div>`:'<div class="empty">No entries found. Try a different search or subject.</div>'}
 <div class="pager"><button class="secondary" id="prev" ${page===1?'disabled':''}>Previous</button><span class="muted">${page} / ${pages}</span><button class="secondary" id="next" ${page===pages?'disabled':''}>Next</button></div>`;
 $('#prev').onclick=()=>{if(page>1){page--;rememberBrowse();results();$('#results').scrollIntoView({block:'start'});}};
 $('#next').onclick=()=>{if(page<pages){page++;rememberBrowse();results();$('#results').scrollIntoView({block:'start'});}};
}
let browseHash='#home';
function rememberBrowse(){
 const p=new URLSearchParams();if(query)p.set('q',query);if(category)p.set('subject',category);if(page>1)p.set('page',String(page));
 browseHash='#'+active+(p.size?'?'+p.toString():'');
}
function initCalculator(){
 if(!$('#calc-result'))return;
 const calculate=()=>{
  const fields=['#fixed-cost','#unit-price','#unit-cost'].map(s=>$(s));
  const [fixed,price,cost]=fields.map(f=>f.valueAsNumber);
  $('#calc-result').textContent=fields.some(f=>!f.value||!f.validity.valid)||![fixed,price,cost].every(Number.isFinite)?'Enter non-negative numbers in all fields.':price<=cost?'Price must exceed variable cost to reach break-even.':Math.ceil(fixed/(price-cost)).toLocaleString()+' units to cover fixed costs.';
 };
 ['#fixed-cost','#unit-price','#unit-cost'].forEach(s=>$(s).addEventListener('input',calculate));calculate();
}
function route(){
 const raw=location.hash.slice(1)||'home', [path,qs='']=raw.split('?');
 closeMenu();
 if(path.startsWith('read/')){
  let id;try{id=decodeURIComponent(path.slice(5));}catch{id='';}
  main.innerHTML=renderReading(id,browseHash);initCalculator();
  $('#breadcrumb').innerHTML='Library &nbsp; / &nbsp; <b>Reading</b>';
  $$('[data-nav]').forEach(a=>a.removeAttribute('aria-current'));
  window.scrollTo(0,0);
  const passage=new URLSearchParams(qs).get('p');
  if(passage)requestAnimationFrame(()=>document.getElementById(passage)?.scrollIntoView({block:'center'}));
  return;
 }
 if(path==='sources'){
  browseHash='#sources';main.innerHTML=renderSources();$('#breadcrumb').innerHTML='Library &nbsp; / &nbsp; <b>Sources</b>';window.scrollTo(0,0);return;
 }
 active=['home','all',...collections.map(c=>c.id)].includes(path)?path:'home';
 const params=new URLSearchParams(qs);
 query=params.get('q')||'';category=params.get('subject')||'';page=Math.max(1,Math.min(10000,Number(params.get('page'))||1));
 rememberBrowse();
 const name=active==='home'?'Home':active==='all'?'All Topics':collections.find(c=>c.id===active).name;
 $('#breadcrumb').innerHTML='Explore &nbsp; / &nbsp; <b>'+esc(name)+'</b>';
 $$('[data-nav]').forEach(a=>{if(a.dataset.nav===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(active==='home')home();else listing();
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
const defaults={theme:'light',accent:'violet',font:'system',size:'normal',motion:false};
let prefs={...defaults};
try{prefs={...defaults,...JSON.parse(localStorage.getItem('startupos-appearance')||'{}')};}catch{}
const media=matchMedia('(prefers-color-scheme: dark)');
function apply(){
 const theme=['light','gray','dark','system'].includes(prefs.theme)?prefs.theme:'light';
 document.documentElement.dataset.theme=theme==='system'?(media.matches?'dark':'light'):theme;
 document.documentElement.dataset.accent=['violet','blue','teal'].includes(prefs.accent)?prefs.accent:'violet';
 document.documentElement.dataset.font=['system','serif','mono'].includes(prefs.font)?prefs.font:'system';
 document.documentElement.dataset.size=['normal','large','small'].includes(prefs.size)?prefs.size:'normal';
 document.documentElement.dataset.motion=prefs.motion?'off':'on';
 $$('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===theme)));
 $$('[data-accent]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.accent===prefs.accent)));
 $('#font-choice').value=prefs.font;$('#text-size').value=prefs.size;$('#reduce-motion').checked=!!prefs.motion;
}
function save(){apply();try{localStorage.setItem('startupos-appearance',JSON.stringify(prefs));}catch{}}
$('#settings-open').onclick=()=>settings.showModal();
$$('[data-theme-choice]').forEach(b=>b.onclick=()=>{prefs.theme=b.dataset.themeChoice;save();});
$$('[data-accent]').forEach(b=>b.onclick=()=>{prefs.accent=b.dataset.accent;save();});
$('#font-choice').onchange=e=>{prefs.font=e.target.value;save();};
$('#text-size').onchange=e=>{prefs.size=e.target.value;save();};
$('#reduce-motion').onchange=e=>{prefs.motion=e.target.checked;save();};
$('#reset-settings').onclick=()=>{prefs={...defaults};save();};
$$('.close-dialog').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
media.addEventListener('change',apply);
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!settings.open&&!article.open){
  e.preventDefault();if($('#search-input'))$('#search-input').focus();else if($('#filter-query'))$('#filter-query').focus();else location.hash='all';
 }
 if(e.key==='Escape')closeMenu();
});
apply();route();
})();
