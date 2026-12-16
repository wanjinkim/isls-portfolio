(()=>{
 const i18n=window.portfolioI18n||{dict:{},projectsEn:[],meta:{ko:{title:document.title,techCases:'기술 사례',featuredCases:'대표 사례',searchCount:'{n}개 내용이 검색되었습니다.'},en:{title:'Wanjin Kim | Web Developer Portfolio',techCases:'Technical Cases',featuredCases:'Featured Cases',searchCount:'{n} matching items found.'}}};
 let currentLang='ko';
 const textBindings=[],attrBindings=[],ATTRS=['aria-label','alt','placeholder','title'],dict=i18n.dict||{};
 function collectBindings(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null);
  let node=walker.currentNode;
  while(node){
   if(node.nodeType===Node.TEXT_NODE){
    const p=node.parentNode;
    if(p&&p.nodeName!=='SCRIPT'&&p.nodeName!=='STYLE'&&!(p.closest&&p.closest('pre'))&&!(p.getAttribute&&p.getAttribute('data-set-lang'))){
     const raw=node.nodeValue,trimmed=raw.trim();
     if(trimmed&&Object.prototype.hasOwnProperty.call(dict,trimmed)){
      const lead=raw.slice(0,raw.indexOf(trimmed)),trail=raw.slice(raw.indexOf(trimmed)+trimmed.length);
      textBindings.push([node,raw,lead+dict[trimmed]+trail]);
     }
    }
   }else if(node.nodeType===Node.ELEMENT_NODE){
    for(const attr of ATTRS){
     const val=node.getAttribute(attr);
     if(val){const trimmed=val.trim();if(Object.prototype.hasOwnProperty.call(dict,trimmed))attrBindings.push([node,attr,val,dict[trimmed]])}
    }
    if(node.tagName==='TEMPLATE'&&node.content)collectBindings(node.content);
   }
   node=walker.nextNode();
  }
 }
 collectBindings(document.body);

 const dialog=document.getElementById('project-dialog'),scroll=dialog.querySelector('.project-dialog-scroll');
 const store=document.getElementById('evidence-store'),printHost=document.getElementById('print-details');
 const groups=[...store.querySelectorAll(':scope > .evidence-group')];
 const cards=[...document.querySelectorAll('[data-open-project]')];
 const content=document.getElementById('project-evidence'),search=document.getElementById('case-search'),status=document.getElementById('case-search-status');
 const projectsKo=window.portfolioProjects;
 const projectsEn=i18n.projectsEn&&i18n.projectsEn.length?i18n.projectsEn:projectsKo;
 const overview=document.getElementById('project-overview'),cover=document.getElementById('modal-cover');
 const meta=dialog.querySelector('.modal-meta'),jump=document.getElementById('jump-to-cases');
 const caseHeading=document.getElementById('project-cases-title');
 let current=0,opener=null,printing=false,printState=null;
 const title=document.getElementById('project-dialog-title');

 function getProjects(){return currentLang==='en'?projectsEn:projectsKo}
 function runSearch(){
  const q=search.value.trim().toLocaleLowerCase();let count=0;
  for(const group of content.querySelectorAll('.evidence-group')){
   let groupCount=0;
   for(const wrapper of group.querySelectorAll('.case-entry')){
    const match=!q||wrapper.textContent.toLocaleLowerCase().includes(q);wrapper.hidden=!match;
    if(match){count++;groupCount++}
   }group.hidden=groupCount===0;
  }status.textContent=q?i18n.meta[currentLang].searchCount.replace('{n}',String(count)):'';
 }
 const resetSearch=()=>{search.value='';status.textContent='';groups.forEach(g=>{g.hidden=false;g.querySelectorAll('.case-entry').forEach(entry=>entry.hidden=false)})};
 function parkGroups(){for(const g of groups)store.append(g)}
 function populate(index,preserveSearch=false){
  const prevQuery=preserveSearch?search.value:'';
  current=index;const p=getProjects()[current];
  if(!preserveSearch)resetSearch();parkGroups();
  title.textContent=p.title;document.getElementById('modal-subtitle').textContent=p.subtitle;
  const shared=p.key.startsWith('shared');
  dialog.dataset.project=p.key;
  overview.hidden=cover.hidden=meta.hidden=jump.hidden=shared;
  caseHeading.textContent=shared?i18n.meta[currentLang].techCases:i18n.meta[currentLang].featuredCases;
  cover.replaceChildren();
  if(!shared){
   document.getElementById('related-transfer').hidden=p.key==='php-migration';
   document.getElementById('related-transfer').href=p.key==='interm'?'#birdview-child-control':'#controller-file-transfer';
   cover.append(document.getElementById('cover-'+p.key).content.cloneNode(true));
   document.getElementById('modal-overview').textContent=p.overview;
   document.getElementById('modal-problem').textContent=p.problem;
   document.getElementById('modal-product').textContent=p.product;
   const stack=document.getElementById('modal-stack');
   stack.replaceChildren();
   for(const text of p.skills){
    const li=document.createElement('li');li.className='chip';li.textContent=text;stack.append(li);
   }
  }
  const selectedGroups=p.key==='shared'
   ?groups.filter(group=>group.dataset.project.startsWith('shared-'))
   :groups.filter(group=>group.dataset.project===p.key);
  content.append(...selectedGroups);
  const directory = dialog.querySelector('.topic-contents');
  directory.open = false;
  directory.querySelector('ul').replaceChildren(...Array.from(content.querySelectorAll('article.case'), article => {
   const li = document.createElement('li');
   const link = document.createElement('a');
   link.href = '#' + article.id;
   link.textContent = article.querySelector('h3').textContent;
   li.append(link);
   return li;
  }));
  dialog.classList.toggle('shows-all-topics',p.key==='shared');
  if(preserveSearch&&prevQuery){search.value=prevQuery;runSearch()}
 }
 function applyLanguage(lang,savePref=true){
  if(lang!=='ko'&&lang!=='en')return;
  currentLang=lang;
  document.documentElement.lang=lang;
  document.title=i18n.meta[lang].title;
  const descMeta=document.querySelector('meta[name="description"]');
  if(descMeta&&i18n.meta[lang].description)descMeta.setAttribute('content',i18n.meta[lang].description);
  const isEn=lang==='en';
  for(let i=0;i<textBindings.length;i++){const b=textBindings[i];b[0].nodeValue=isEn?b[2]:b[1]}
  for(let i=0;i<attrBindings.length;i++){const b=attrBindings[i];b[0].setAttribute(b[1],isEn?b[3]:b[2])}
  document.querySelectorAll('[data-set-lang]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.setLang===lang)));
  if(dialog.open){const savedScroll=scroll.scrollTop;populate(current,true);requestAnimationFrame(()=>scroll.scrollTop=savedScroll)}
  window.dispatchEvent(new CustomEvent('portfolio:langchange',{detail:{lang}}));
  if(savePref){try{localStorage.setItem('isls_portfolio_lang',lang)}catch{}}
 }
 document.querySelectorAll('[data-set-lang]').forEach(btn=>btn.addEventListener('click',()=>applyLanguage(btn.dataset.setLang,true)));

 function replaceHash(hash){try{history.replaceState(null,'',hash)}catch{}}
 function openProject(index,from=null,updateHash=true){
  if(from)opener=from;populate(index);
  if(!dialog.open)dialog.showModal();document.documentElement.classList.add('has-project');
  scroll.scrollTop=0;requestAnimationFrame(()=>scroll.scrollTop=0);
  if(updateHash)replaceHash('#project-'+getProjects()[current].key);
  document.getElementById('project-close').focus({preventScroll:true});
 }
 function closeProject(){if(dialog.open)dialog.close()}
 cards.forEach(card=>card.addEventListener('click',()=>openProject(Number(card.dataset.openProject),card)));
 jump.addEventListener('click',()=>{caseHeading.focus({preventScroll:true});caseHeading.scrollIntoView({block:'start'})});
 document.getElementById('project-close').addEventListener('click',closeProject);
 dialog.addEventListener('close',()=>{
  if(printing||dialog.open)return;
  document.documentElement.classList.remove('has-project');resetSearch();parkGroups();
  const section=opener?.closest('section[id]')?.id;
  const fallback=getProjects()[current].key.startsWith('shared')?'engineering-cases':'projects';
  replaceHash('#'+(section||fallback));
  opener?.focus({preventScroll:true});
 });
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeProject()});
 search.addEventListener('input',runSearch);
 function followCaseHash(hash){
  let id;
  try {id=decodeURIComponent(hash.replace(/^#/,''));} catch {return false;}
  const projects=getProjects();
  const pidx=projects.findIndex(p=>'project-'+p.key===id);
  if(pidx>=0){openProject(pidx,null,false);return true}
  const target=document.getElementById(id);const article=target?.closest('article.case');
  if(!article)return false;
  const group=article.closest('.evidence-group');
  const index=projects.findIndex(p=>p.key===group?.dataset.project);
  if(index<0)return false;
  if(!dialog.open||current!==index)openProject(index,null,false);
  resetSearch();
  dialog.querySelector('.topic-contents').open=false;
  let ancestor=target.parentElement;while(ancestor&&ancestor!==dialog){if(ancestor.tagName==='DETAILS')ancestor.open=true;ancestor=ancestor.parentElement}
  requestAnimationFrame(()=>{
   if (!dialog.open || !dialog.contains(target)) return;
   article.tabIndex = -1;
   article.focus({preventScroll:true,focusVisible:false});
   target.scrollIntoView({behavior:'instant',block:'start'});
  });return true;
 }
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const hash=a.getAttribute('href');if(followCaseHash(hash)){e.preventDefault();replaceHash(hash)}});
 window.addEventListener('hashchange',()=>followCaseHash(location.hash));

 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const item of entries){if(!item.isIntersecting)continue;if(!motion.matches)item.target.querySelectorAll('.metric-bar').forEach((bar,i)=>bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:1150,delay:i*130,easing:'cubic-bezier(0.16, 1, 0.3, 1)',fill:'backwards'}));observer.unobserve(item.target)}},{threshold:.2});document.querySelectorAll('.metric-chart').forEach(x=>observer.observe(x))}
 motion.addEventListener('change',e=>{if(e.matches)document.getAnimations().forEach(a=>a.cancel())});
 document.querySelectorAll('.process-flow').forEach(flow=>flow.style.setProperty('--steps',flow.children.length));
 function preparePrint(){
  if(printing)return;printing=true;
  printState={open:dialog.open,index:current,scrollTop:scroll.scrollTop,details:[...document.querySelectorAll('article.case details')].map(d=>({d,open:d.open}))};
  closeProject();document.documentElement.classList.remove('has-project');resetSearch();parkGroups();
  for(const group of groups)printHost.append(group);
  document.querySelectorAll('article.case details').forEach(d=>{d.hidden=false;d.open=true});
  document.getAnimations().forEach(a=>{try{a.finish()}catch{a.cancel()}});
 }
 function finishPrint(){
  if(!printing)return;const previous=printState;
  parkGroups();previous.details.forEach(x=>x.d.open=x.open);printing=false;printState=null;
  if(previous.open){
   openProject(previous.index,null,false);
   requestAnimationFrame(()=>scroll.scrollTop=previous.scrollTop);
  }
 }
 document.querySelector('[data-print]').addEventListener('click',()=>{preparePrint();window.print();finishPrint()});
 window.addEventListener('beforeprint',preparePrint);window.addEventListener('afterprint',finishPrint);

 let initLang='ko';
 try{
  const urlLang=new URLSearchParams(location.search).get('lang');
  const saved=localStorage.getItem('isls_portfolio_lang');
  if(urlLang==='en'||urlLang==='ko')initLang=urlLang;
  else if(saved==='en'||saved==='ko')initLang=saved;
 }catch{}
 applyLanguage(initLang,false);
 if(location.hash)followCaseHash(location.hash);
})();
