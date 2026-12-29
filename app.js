const data=JSON.parse(document.querySelector('#mapData').textContent);
const subjects=['Mathematics','English'];
const all=new Map(data.topics.map(n=>[n.id,n]));
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let subject=window.location?.hash==='#english'?'English':'Mathematics',lang='en',domain='',query='',selected='',positions=new Map();
try{if(localStorage.getItem('second-path-map-language')==='zh')lang='zh';}catch{}
const t=(en,zh)=>lang==='en'?en:zh;
const themeButtons=document.querySelectorAll('[data-mode]');
function showTheme(mode){
 document.documentElement.dataset.theme=mode;
 $('meta[name="theme-color"]').content=mode==='dark'?'#090d0b':'#ffffff';
 for(const button of themeButtons){
  button.setAttribute('aria-pressed',String(button.dataset.mode===mode));
 }
}
// Theme changes only repaint the current view, preserving searches and scroll positions.
showTheme(document.documentElement.dataset.theme);
for(const button of themeButtons){
 button.addEventListener('click',()=>{
  showTheme(button.dataset.mode);
  try{localStorage.setItem('second-path-map-theme',button.dataset.mode);}catch{}
 });
}
const domainLabel=d=>lang==='zh'?(data.domainZh[d]||d):d;
const subjectNames={'Mathematics':'数学','English':'英语','History':'历史','Learning to Learn':'学会学习','Life Skills':'生活技能','Personal & Social Development':'个人与社会发展','Science':'科学'};
const subjectLabel=s=>t(s,subjectNames[s]||s);
const topicLabel=n=>lang==='zh'?data.zh[n.id].name:n.name;
const grammarGuideUrl='https://github.com/hedybi/second-path-for-kids/blob/main/skills/subject-verb-agreement/README.md';
const grammarHubUrl='https://github.com/hedybi/second-path-for-kids/tree/main/skills/grammar-adventures';
const grammarGameUrl='https://hedybi.github.io/second-path-for-kids/skills/grammar-adventures/game.html';
const grammarOriginalGameUrl='https://hedybi.github.io/second-path-for-kids/skills/subject-verb-agreement/game.html';
const grammarModules={'mt_6lHBTwQPrS':'question-words','mt_f8n4txtLej':'question-words','mt_N8CpN1EJrP':'sentence-punctuation','mt_TfOiog-ALs':'sentence-punctuation','mt_QEr24lqzvH':'sentence-punctuation','mt_u1-UfD0rTH':'sentence-punctuation','mt_7oZ2YenzhX':'sentence-punctuation','mt_2NfIKEYdbm':'sentence-agreement','mt_bn5ggh84qD':'plurals-and-possessives','mt_Of-WsrRQ8B':'simple-tenses','mt_ay0qkGj0jg':'standard-verb-forms','mt_mkDqmejLMw':'progressive-tenses'};
const grammarGames=[
 {node:'mt_6lHBTwQPrS',en:'Yes/No & Wh-Questions',zh:'一般疑问句与特殊疑问句',age:'5–6',
  keywords:'疑问词与提问 一般疑问句 特殊疑问句 一般疑问句和特殊疑问句 yes/no questions yes or no questions yes-no questions wh questions wh-questions question words general questions special questions',
  preview:['Is the rabbit in the garden? → Yes, it is. Where is the rabbit? → In the garden.', 'Is the rabbit in the garden? 可以答 Yes, it is. 换成 Where is the rabbit? 就要说出地点，比如 In the garden.']},
 {node:'mt_N8CpN1EJrP',en:'Complete Sentences & Punctuation',zh:'完整句子与标点',age:'5–8',
  keywords:'什么是句子 什么是完整的句子 什么是完整句子 完整的句子 完整句子与标点 英文标点符号 英语标点符号 句末标点 句号 问号 感叹号 句首大写 句子片段 complete sentences sentence fragments what is a sentence punctuation full stop period question mark exclamation mark',
  preview:['“The puppy” names a dog. What does it do? Add a verb to finish the thought. “The puppy runs.”', 'The puppy 只说了谁。加上 runs，就有了一句完整的话。试着为陈述、提问和感叹选对末尾的标点。']},
 {node:'mt_u7Jxjjatkh',en:'Subject–verb agreement · third-person singular',zh:'主谓一致 · 第三人称单数',age:'6–7',url:grammarOriginalGameUrl},
 {node:'mt_2NfIKEYdbm',en:'Agreement in Sentences',zh:'句子中的一致关系',age:'8–10'},
 {node:'mt_bn5ggh84qD',en:'Plurals & Possessives',zh:'名词复数与所有格',age:'8–9'},
 {node:'mt_Of-WsrRQ8B',en:'Simple Past, Present & Future',zh:'一般过去、现在与将来时',age:'8–9'},
 {node:'mt_ay0qkGj0jg',en:'Standard English Verb Forms',zh:'标准英语动词形式',age:'8–9'},
 {node:'mt_mkDqmejLMw',en:'Progressive Tenses',zh:'进行时态',age:'9–10'}
].map(g=>({...g,url:g.url||grammarGameUrl.replace('game.html',grammarModules[g.node]+'.html')}));
const gameByModule=new Map(grammarGames.filter(g=>grammarModules[g.node]).map(g=>[grammarModules[g.node],g]));
const practiceTopics = [
 {id:'yes-no', module:'question-words', title:['Yes/no questions','一般疑问句']},
 {id:'wh-questions', module:'question-words', title:['Wh-questions','特殊疑问句']},
 {id:'complete-sentences', module:'sentence-punctuation', title:['Complete sentences','辨认完整句子']},
 {id:'end-punctuation', module:'sentence-punctuation', title:['End punctuation','选择句末标点']}
];
function practiceLinks(n) {
 const module=grammarModules[n.id];
 const items=practiceTopics.filter(item=>item.module===module);
 // The three original map routes keep their familiar names and saved progress.
 // Other nodes can link straight to their Marble ID.
 if(n.domain==='Grammar & Punctuation' && !['mt_6lHBTwQPrS','mt_N8CpN1EJrP','mt_QEr24lqzvH'].includes(n.id)){
  items.unshift({id:n.id,title:['Practise this topic','练习这个知识点']});
 }
 if(!items.length)return '';
 const links=items.map(item=>
  `<a href="grammar-practice.html?lang=${lang}#${item.id}">${t(...item.title)} <span aria-hidden="true">→</span></a>`
 ).join('');
 return `<nav class="practice-links" aria-label="${t('Practice by topic','分级语法练习')}">${links}</nav>`;
}
const grammarAdventureResource=n=>{
 const module=grammarModules[n.id],game=gameByModule.get(module);
 const preview=game.preview?t(...game.preview):t('Explore examples, then try 12 questions with hints and a fresh set for review.','先看例句怎么变，再做 12 道练习。遇到困难可以看提示、换句子再练。');
 return `<div class="chinese-guide"><h3>${t('Grammar Adventures','语法探险队')} · ${esc(t(game.en,game.zh))}</h3><p>${esc(preview)}</p><p><a href="${game.url}" target="_blank" rel="noopener">${t('Play grammar game','打开语法游戏')} ↗</a> · <a href="${grammarHubUrl.replace('/tree/','/blob/')}/${module}.md" target="_blank" rel="noopener">${t('Module guide','模块说明')} ↗</a></p></div>`;
};
const grammarResource=()=>`<div class="chinese-guide"><h3>${t('Interactive game · Subject–verb agreement','互动游戏 · 主谓一致')}</h3><p>${t('Explore the animated lessons and sentence experiments, then practise third-person singular forms with hints and retries. Chinese explanations with simple English examples.','先看动画课堂和句子实验，再通过闯关练习第三人称单数。中文讲解配简单英文例句，提供提示并允许重试。')}</p><p><a href="${grammarOriginalGameUrl}" target="_blank" rel="noopener">${t('Play grammar game','打开语法游戏')} ↗</a> · <a href="${grammarGuideUrl}" target="_blank" rel="noopener">${t('Module guide','模块说明')} ↗</a></p></div>`;
const topicUrl=n=>'https://github.com/withmarbleapp/os-taxonomy/blob/main/data/topics.json#L'+n.sourceLine;
const inSubject=()=>data.topics.filter(n=>n.subject===subject);
const practiceTerms=new Map(grammarGames.map(g=>[g.node,[g.zh,g.en,g.keywords].join(' ')]));
const searchBox=$('#search'),resultPanel=$('#searchResults');
const pageSize=6;
let resultPage=0,composing=false;
const normalizeText=s=>s.normalize('NFKC').toLowerCase().replace(/[‐‑‒–—]/g,'-').trim().replace(/\s+/g,' ');
// Common classroom names for concepts whose published titles use other wording.
const topicAliases={
 'mt_167X6Ax8P7':'全等三角形 triangle congruence',
 'mt_1VmTUxBrNd':'pythagorean theorem pythagoras',
 'mt_svFa6_mjO_':'圆周率 圆周长 圆面积 圆的面积',
 'mt_u7Jxjjatkh':'单三 三单',
 'mt_y1XCVsIelg':'素数'
};
const searchIndex=new Map(data.topics.map(n=>{
 const zh=data.zh[n.id];
 const aliases=[practiceTerms.get(n.id),topicAliases[n.id]];
 if(zh.name.includes('乘法表'))aliases.push('乘法口诀 九九乘法 乘法口诀表');
 if(zh.name.includes('分数加减')||zh.summary.includes('分数加减'))aliases.push('分数加减法 分数的加减法 分数加法 分数减法');
 const titles=[n.name,zh.name].map(normalizeText);
 const keywords=normalizeText(aliases.join(' '));
 const body=normalizeText([n.domain,data.domainZh[n.domain],zh.summary,n.description,n.id].join(' '));
 return [n.id,{titles,keywords,text:[...titles,keywords,body].join(' ')}];
}));
function findTopics(scope,area,term){
 const nodes=data.topics.filter(n=>n.subject===scope&&(!area||n.domain===area));
 const phrase=normalizeText(term);
 if(!phrase)return nodes;
 const words=phrase.split(' ');
 const matches=[];
 for(const n of nodes){
  const {titles,keywords,text}=searchIndex.get(n.id);
  if(!words.every(w=>text.includes(w)))continue;
  const rank=titles.includes(phrase)?0:titles.some(t=>t.startsWith(phrase))?1:
   titles.some(t=>t.includes(phrase))?2:titles.some(t=>words.every(w=>t.includes(w)))?3:
   keywords.includes(phrase)?4:5;
  matches.push({n,rank});
 }
 return matches.sort((a,b)=>a.rank-b.rank||a.n.ageRangeStart-b.n.ageRangeStart).map(item=>item.n);
}
const visible=()=>findTopics(subject,domain,query);
function renderSearchResults(nodes){
 resultPanel.hidden=!query;
 resultPanel.setAttribute('aria-label',t('Search results','搜索结果'));
 if(!query){resultPanel.innerHTML='';return;}
 const scope=subjectLabel(subject)+(domain?' · '+domainLabel(domain):'');
 $('#counts').textContent=t(`${scope} · ${nodes.length} ${nodes.length===1?'match':'matches'}`,`${scope} · 找到 ${nodes.length} 个知识点`);
 if(!nodes.length){
  const other=subject==='Mathematics'?'English':'Mathematics';
  const options=(domain?[subject,other]:[other]).map(s=>{
   const count=findTopics(s,'',query).length;
   if(!count)return '';
   const label=s===subject?t('All domains','全部领域'):subjectLabel(s);
   return `<button type="button" data-scope="${s}">${esc(t(`Search ${label} (${count}) →`,`在${label}中查看 ${count} 条结果 →`))}</button>`;
  }).join('');
  resultPanel.innerHTML=`<p>${esc(t(`No matches for “${query}” in ${scope}. Try a shorter term.`,`在${scope}中没有找到“${query}”，试试更短的关键词。`))}</p>${options}`;
  return;
 }
 const first=resultPage*pageSize,last=Math.min(first+pageSize,nodes.length);
 const list=nodes.slice(first,last).map(n=>{
  const game=grammarGames.find(g=>g.node===n.id);
  const label=game?t(game.en,game.zh):domainLabel(n.domain);
  const age=`${n.ageRangeStart}–${n.ageRangeEnd} ${t('years','岁')}`;
  const translated=lang==='zh'?n.name:data.zh[n.id].name;
  const alternate=normalizeText(translated).includes(normalizeText(query))&&!normalizeText(topicLabel(n)).includes(normalizeText(query))?' · '+esc(translated):'';
  return `<button type="button" data-result="${n.id}"><span><strong>${esc(topicLabel(n))}${alternate}</strong><small>${esc(label)} · ${age}</small></span></button>`;
 }).join('');
 const range=nodes.length>pageSize?`${first+1}–${last} / ${nodes.length} · `:'';
 const prev=first?`<button type="button" data-more="-1">${t('← Previous','← 上一页')}</button>`:'';
 const next=last<nodes.length?`<button type="button" data-more="1">${t('Next →','下一页 →')}</button>`:'';
 resultPanel.innerHTML=`<p>${range}${t('Select a topic to see its details.','点击知识点查看详情。')}</p>${list}${prev||next?`<div class="search-pages">${prev}${next}</div>`:''}`;
}
function links(id){return {before:data.dependencies.filter(e=>e.topicId===id),after:data.dependencies.filter(e=>e.prerequisiteId===id)};}
function chooseSubject(s,term=''){subject=s;domain='';selected='';query=term;searchBox.value=term;resultPage=0;composing=false;render();if(!query)$('#mapViewport').scrollTo(0,0);}
function render(){document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.title=t('Second Path · Maths & English','第二路径 · 数学与英语');
 $('#pageTitle').textContent=t('Explore the subject maps','看看数学与英语都学些什么');$('#introText').textContent=t('Browse the original topics and see how they connect.','浏览知识点的中文导读，看看它们怎样相连。');
 $('.brand').setAttribute('aria-label',t('Second Path for Kids home','第二路径首页'));$('#topicDetail').setAttribute('aria-label',t('Topic details','知识点详情'));
 $('.themes').setAttribute('aria-label',t('Appearance','显示模式'));
 for(const button of themeButtons){
  const light=button.dataset.mode==='light';
  button.querySelector('span').textContent=light?t('Light','浅色'):t('Dark','深色');
  button.setAttribute('aria-label',light?t('Light mode','浅色模式'):t('Dark mode','深色模式'));
 }
 $('#designer').textContent=t('Designed by Lianghuan Bi(Hedy Bi)','设计：Lianghuan Bi(Hedy Bi)');
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 document.querySelectorAll('[data-subject]').forEach(b=>{const on=b.dataset.subject===subject;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;b.innerHTML=`${subjectLabel(b.dataset.subject)} <span>${data.counts[b.dataset.subject]}</span>`;});
 $('#subjectPanel').setAttribute('aria-labelledby',subject==='Mathematics'?'tab-math':'tab-english');
 $('#searchLabel').textContent=t('Find a topic','查找知识点');
 searchBox.placeholder=subject==='English'?t('Try spelling','试试拼读、疑问句'):t('Try fractions','试试分数、几何');
 $('#searchButton').textContent=t('Search','搜索');
 $('#reset').textContent=t('Reset','重置');
 $('#domainTitle').textContent=t('Domains','学习领域');
 $('#readingNote').textContent=t('English mode preserves the source text. Chinese mode offers adapted titles and concise reading guides; original English details remain available. Ages are references, not deadlines. This map does not assess your child.','中文标题与简述根据原始内容改编，便于快速了解，不是逐字翻译；完整英文说明、观察提示及关联理由可展开核对。年龄只作参考，不是达标期限，也不是测评。');
 const practice=$('#grammarPractice');
 practice.hidden=subject!=='English';
 practice.innerHTML=practice.hidden?'':`<nav class="practice-links" aria-label="${t('Grammar and punctuation','语法与标点')}">
  <a href="grammar-practice.html?lang=${lang}#library">${t('Practice','分级练习')} <b>75</b> <span aria-hidden="true">→</span></a>
  <a href="grammar-practice.html?lang=${lang}#games">${t('Games','互动游戏')} <b>${grammarGames.length}</b> <span aria-hidden="true">→</span></a>
 </nav>`;
 $('#provenance').textContent=t('Original data: Marble Skill Taxonomy v1. Layout, Chinese titles and concise guides adapted for Second Path. Chinese adaptations: CC BY-SA 4.0. Third-party curriculum standard text is not included.','基于 Marble Skill Taxonomy v1。地图布局、中文标题与简述由第二路径改编；中文改编内容采用 CC BY-SA 4.0。未转载第三方课程标准原文。');
 $('#mapHint').textContent=t('Select a topic to show its direct connections.','点击知识点，显示它的直接关联。');$('#hardLabel').textContent=t('Required','必要基础');$('#softLabel').textContent=t('Helpful','辅助基础');$('#mapViewport').setAttribute('aria-label',t('Skill map. Scroll vertically and horizontally.','知识地图，可上下和左右滚动。'));
 const nodes=inSubject(),domains=[...new Set(nodes.map(n=>n.domain))];
 $('#domains').innerHTML=[['',t('All domains','全部领域'),nodes.length],...domains.map(d=>[d,domainLabel(d),nodes.filter(n=>n.domain===d).length])].map(([d,label,count])=>`<button data-domain="${esc(d)}" aria-pressed="${domain===d}">${esc(label)} <span>${count}</span></button>`).join('');
 $('#domains').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{domain=b.dataset.domain;selected='';resultPage=0;render();if(!query)$('#mapViewport').scrollTo(0,0);}));
 renderTopics();
}
function renderTopics(){
 const nodesShown=visible();if(!nodesShown.some(n=>n.id===selected))selected=nodesShown[0]?.id||'';
 if(!query){
  const nodes=inSubject(),domains=new Set(nodes.map(n=>n.domain));
  const internal=data.dependencies.filter(e=>all.get(e.topicId)?.subject===subject&&all.get(e.prerequisiteId)?.subject===subject).length;
  $('#counts').textContent=t(`${nodesShown.length} / ${nodes.length} topics · ${domains.size} domains · ${internal} internal links`,`${nodesShown.length} / ${nodes.length} 个知识点 · ${domains.size} 个领域 · ${internal} 条学科内部关系`);
 }
 renderSearchResults(nodesShown);
 drawMap(nodesShown);renderDetail();
 if(query)locateOnMap(selected);
}
// Layout and connector paths share one set of dimensions (CSS pixels).
const nodeWidth=184, columnStep=205, mapInset=22, firstRow=98;
const nodeHeight=()=>lang==='zh'?80:94;
function drawMap(nodes){
 const canvas=$('#mapCanvas');positions=new Map();
 const ages=[...new Set((query?nodes:inSubject()).map(n=>n.ageRangeStart))].sort((a,b)=>a-b);
 const width=ages.length*columnStep+2*mapInset-(columnStep-nodeWidth),height=nodeHeight();
 if(!nodes.length){canvas.style.cssText='width:100%;height:400px';canvas.innerHTML=`<p class="empty-map">${t('No matching topics. Try a different word or reset the view.','没有匹配的知识点。试试其他词，或点击“重置”。')}</p>`;$('#mapFootnote').textContent='';return;}
 // Key the palette to the age itself. Filtering must never recolour a topic.
 let html=ages.map((age,i)=>`<div class="age-band" data-age="${age}" style="left:${mapInset+i*columnStep}px">${t('From age ','参考起始年龄 ')}${age}</div>`).join('');
 let y=firstRow;
 for(const d of new Set(nodes.map(n=>n.domain))){
  const group=nodes.filter(n=>n.domain===d);
  html+=`<div class="domain-band" style="top:${y-45}px;width:${width-2*mapInset}px">${esc(domainLabel(d))}<span>${group.length}</span></div>`;
  let rows=0;
  for(const [i,age] of ages.entries()){
   const col=group.filter(n=>n.ageRangeStart===age).sort((a,b)=>a.ageRangeEnd-b.ageRangeEnd||a.name.localeCompare(b.name));
   rows=Math.max(rows,col.length);
   col.forEach((n,j)=>{
    const p={x:mapInset+i*columnStep,y:y+j*(height+12)};
    positions.set(n.id,p);
    html+=`<button class="topic-node" data-topic="${n.id}" data-age="${age}" style="left:${p.x}px;top:${p.y}px" aria-label="${esc(topicLabel(n))}" title="${esc(topicLabel(n))}"><strong>${esc(topicLabel(n))}</strong><small>${n.ageRangeStart}–${n.ageRangeEnd} ${t('years','岁')}</small></button>`;
   });
  }
  y+=rows*(height+12)+60;
 }
 canvas.style.cssText=`width:${width}px;height:${y}px;--node-width:${nodeWidth}px;--node-height:${height}px`;
 canvas.innerHTML=`<svg class="edge-layer" width="${width}" height="${y}" aria-hidden="true"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7"/></marker></defs><g id="edges"></g></svg>`+html;
 canvas.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>selectTopic(b.dataset.topic,false)));
 paintSelection();
}
function paintSelection(){const relation=links(selected),before=new Set(relation.before.map(e=>e.prerequisiteId)),after=new Set(relation.after.map(e=>e.topicId));
 document.querySelectorAll('.topic-node').forEach(b=>{b.classList.toggle('selected',b.dataset.topic===selected);b.classList.toggle('before',before.has(b.dataset.topic));b.classList.toggle('after',after.has(b.dataset.topic));b.setAttribute('aria-pressed',String(b.dataset.topic===selected));});
 const shown=[...relation.before,...relation.after].filter(e=>positions.has(e.prerequisiteId)&&positions.has(e.topicId));
 const paths=shown.map(e=>{
  const a=positions.get(e.prerequisiteId),b=positions.get(e.topicId);
  const sy=a.y+nodeHeight()/2,ey=b.y+nodeHeight()/2;
  const sx=a.x+(b.x>=a.x?nodeWidth:0),ex=b.x+(b.x<=a.x?nodeWidth:0);
  const mid=a.x===b.x?sx+20:(sx+ex)/2;
  const path=`M${sx},${sy} C${mid},${sy} ${mid},${ey} ${ex},${ey}`;
  return `<path d="${path}" stroke-width="2" fill="none" ${e.strength==='soft'?'stroke-dasharray="6 5"':''} marker-end="url(#arrow)"/>`;
 }).join('');
 if($('#edges'))$('#edges').innerHTML=paths;
 $('#mapFootnote').textContent=t(`Arrows run from prerequisites to later topics. ${shown.length} of ${relation.before.length+relation.after.length} direct links are visible in this view; all direct relationships are listed in the details.`,`箭头从前置基础指向后续知识点。当前显示 ${shown.length} / ${relation.before.length+relation.after.length} 条直接关联；完整直接关系列在详情中。`);
}
function locateOnMap(id){
 const p=positions.get(id),viewport=$('#mapViewport');
 if(!p){viewport.scrollTo(0,0);return;}
 viewport.scrollTo({left:Math.max(0,p.x-(viewport.clientWidth-nodeWidth)/2),top:Math.max(0,p.y-firstRow),behavior:'auto'});
}
function selectTopic(id,locate){
 const n=all.get(id);if(!n||!subjects.includes(n.subject))return;
 selected=id;
 if(n.subject!==subject||!positions.has(id)){
  subject=n.subject;domain='';query='';searchBox.value='';resultPage=0;render();
 }else{paintSelection();renderDetail();}
 if(locate){
  locateOnMap(id);
  document.querySelector(`[data-topic="${id}"]`)?.focus({preventScroll:true});
 }else if(window.matchMedia('(max-width:1150px)').matches)$('#topicDetail').scrollIntoView({block:'start'});
}
function renderDetail(){const el=$('#topicDetail');
 const n=all.get(selected);if(!n){el.innerHTML=`<p>${t('Select a topic to read its details.','请选择知识点查看详情。')}</p>`;return;}const relation=links(n.id);
 const group=(edges,before)=>edges.length?`<ul class="relations">${edges.map(e=>{
  const target=all.get(before?e.prerequisiteId:e.topicId),id=before?e.prerequisiteId:e.topicId;
  const name=target?topicLabel(target):id;
  const reason=lang==='zh'?`<details class="original-reason"><summary>查看关联理由（英文原文）</summary><p lang="en">${esc(e.reason)}</p></details>`:`<p>${esc(e.reason)}</p>`;
  return `<li>${target&&subjects.includes(target.subject)?`<button data-related="${id}">${esc(name)} ↗</button>`:`<a href="${target?topicUrl(target):'https://github.com/withmarbleapp/os-taxonomy/blob/main/data/topics.json'}" target="_blank" rel="noopener">${esc(name)} ↗</a>`}<span class="relation-tag">${e.strength==='hard'?t('Required foundation','必要基础'):t('Helpful foundation','辅助基础')}${target&&target.subject!==subject?' · '+esc(subjectLabel(target.subject)):''}</span>${reason}</li>`;
 }).join('')}</ul>`:`<p class="muted">${t('No direct relationship is listed in the source.','原始数据中未列出直接关系。')}</p>`;
 const original=`<p lang="en">${esc(n.description)}</p>${n.evidence?.length?`<h3>${t('What this can look like','观察提示（英文原文）')}</h3><ul lang="en">${n.evidence.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}${n.assessmentPrompt?`<p lang="en" class="question">${esc(n.assessmentPrompt.replaceAll('{{name}}','your child'))}</p>`:''}`;
 const content=lang==='zh'?`<div class="chinese-guide"><h3>学习内容 · 中文简述</h3><p>${esc(data.zh[n.id].summary)}</p></div><details class="original-topic"><summary>查看完整说明与观察提示（英文原文）</summary><h3 lang="en">${esc(n.name)}</h3>${original}</details>`:original;
 el.innerHTML=`<div class="topic-meta">${esc(domainLabel(n.domain))} · ${n.ageRangeStart}–${n.ageRangeEnd} ${t('years','岁')}</div><h2 tabindex="-1">${esc(topicLabel(n))}</h2><a class="source-link" href="${topicUrl(n)}" target="_blank" rel="noopener">${t('Original topic','原始知识点')} ↗</a>${practiceLinks(n)}${n.id==='mt_u7Jxjjatkh'?grammarResource():grammarModules[n.id]?grammarAdventureResource(n):''}${content}<h3>${t('Foundations to build on','先有这些基础')} · ${relation.before.length}</h3>${group(relation.before,true)}<h3>${t('What this can lead to','接下来可以发展')} · ${relation.after.length}</h3>${group(relation.after,false)}`;
 el.scrollTop=0;
 if(query){
  el.innerHTML=`<button type="button" data-back-results>← ${t('Back to search results','返回搜索结果')}</button>`+el.innerHTML;
  el.querySelector('[data-back-results]').addEventListener('click',()=>focusResults(n.id));
 }
 el.querySelectorAll('[data-related]').forEach(b=>b.addEventListener('click',()=>selectTopic(b.dataset.related,true)));
}
document.querySelectorAll('[data-subject]').forEach(b=>{b.addEventListener('click',()=>chooseSubject(b.dataset.subject));b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?'Mathematics':e.key==='End'?'English':subject==='Mathematics'?'English':'Mathematics';chooseSubject(next);document.querySelector(`[data-subject="${next}"]`).focus();}});});
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('second-path-map-language',lang);}catch{}render();}));
function updateSearch(value){
 const term=value.trim();
 if(query===term)return;
 query=term;selected='';resultPage=0;
 renderTopics();
 if(!query)$('#mapViewport').scrollTo(0,0);
}
function focusResults(id){
 const button=(id&&resultPanel.querySelector(`[data-result="${id}"]`))||resultPanel.querySelector('[data-result]');
 (button||resultPanel).focus({preventScroll:true});
 resultPanel.scrollIntoView({block:'start'});
}
function openResult(id){
 selectTopic(id,true);
 const detail=$('#topicDetail');
 detail.querySelector('h2')?.focus({preventScroll:true});
 detail.scrollIntoView({block:'start'});
}
searchBox.addEventListener('compositionstart',()=>{composing=true;});
searchBox.addEventListener('compositionend',e=>{composing=false;updateSearch(e.target.value);});
searchBox.addEventListener('input',e=>{if(!composing&&!e.isComposing)updateSearch(e.target.value);});
searchBox.addEventListener('search',()=>{if(!composing)updateSearch(searchBox.value);});
// A native form gives the search button and the keyboard's Search/Enter key one path.
$('#topicSearch').addEventListener('submit',e=>{
 e.preventDefault();
 if(composing)return;
 updateSearch(searchBox.value);
 if(!query){
  $('#counts').textContent=t('Enter a topic to search.','请输入要查找的知识点。');
  searchBox.focus();return;
 }
 if(positions.size===1)openResult(selected);
 else focusResults();
});
resultPanel.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const {result,scope,more}=button.dataset;
 if(result){openResult(result);return;}
 if(scope)chooseSubject(scope,query);
 else if(more){
  const nodes=visible();
  resultPage=Math.max(0,Math.min(resultPage+Number(more),Math.ceil(nodes.length/pageSize)-1));
  renderSearchResults(nodes);
 }
 focusResults();
});
$('#reset').addEventListener('click',()=>chooseSubject(subject));
render();
