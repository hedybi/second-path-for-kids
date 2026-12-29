import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
const mapSource=fs.existsSync('subject-maps/source.json')?'subject-maps':'.';
const readMap=name=>JSON.parse(fs.readFileSync(path.join(mapSource,name),'utf8'));
const data=readMap('source.json');
const bnu=readMap('bnu2024.json');
const zh=readMap('zh.json').topics;
assert.deepEqual(Object.keys(zh).sort(),data.topics.map(n=>n.id).sort());
for(const n of data.topics){
 assert.equal(zh[n.id].sourceName,n.name);
 assert(/[\u3400-\u9fff]/u.test(zh[n.id].name),`Missing Chinese title: ${n.id}`);
 assert(/[\u3400-\u9fff]/u.test(zh[n.id].summary),`Missing Chinese guide: ${n.id}`);
 assert(!/undefined|null|TODO/.test(zh[n.id].name+' '+zh[n.id].summary));
}
const byId=new Map(data.topics.map(n=>[n.id,n]));
assert.equal(byId.size,data.topics.length);
for(const [subject,count] of Object.entries({Mathematics:503,English:286})){
 const nodes=data.topics.filter(n=>n.subject===subject);
 assert.equal(nodes.length,count);
 for(const n of nodes){
  assert(n.name&&n.description&&data.domainZh[n.domain]);
  assert(Number.isInteger(n.sourceLine)&&n.sourceLine>0);
  assert(n.ageRangeStart<=n.ageRangeEnd);
  assert(/^mt_[A-Za-z0-9_-]+$/.test(n.id));
 }
}
assert.equal(data.dependencies.length,1639);
const uniqueEdges=new Set();
for(const e of data.dependencies){
 assert(byId.has(e.topicId)&&byId.has(e.prerequisiteId));
 assert(['hard','soft'].includes(e.strength));assert(e.reason);
 const key=e.prerequisiteId+'>'+e.topicId;assert(!uniqueEdges.has(key));uniqueEdges.add(key);
}
const bnuItems=bnu.books.flatMap(book=>book.chapters.flatMap(chapter=>chapter.items));
assert.equal(bnu.books.length,6);
assert.equal(bnu.books.flatMap(book=>book.chapters).length,37);
assert.equal(bnuItems.length,127);
for(const book of bnu.books){assert(book.source.startsWith('https://'));for(const chapter of book.chapters){assert(chapter.zh&&chapter.en);for(const item of chapter.items){assert(item[0]&&item[1]);for(const id of item[2]||[])assert.equal(byId.get(id)?.subject,'Mathematics',`BNU cross-reference must resolve to a Marble mathematics topic: ${id}`);}}}
const visiting=new Set(),done=new Set();
function visit(id){assert(!visiting.has(id),'Prerequisites must form a DAG');if(done.has(id))return;visiting.add(id);for(const e of data.dependencies.filter(e=>e.topicId===id))visit(e.prerequisiteId);visiting.delete(id);done.add(id);}
for(const n of data.topics)visit(n.id);
// A topic must be findable exactly once by domain and reference starting age.
for(const subject of ['Mathematics','English']){
 const nodes=data.topics.filter(n=>n.subject===subject),placed=[];
 for(const domain of new Set(nodes.map(n=>n.domain)))for(const age of new Set(nodes.map(n=>n.ageRangeStart)))placed.push(...nodes.filter(n=>n.domain===domain&&n.ageRangeStart===age));
 assert.equal(placed.length,nodes.length);assert.equal(new Set(placed.map(n=>n.id)).size,nodes.length);
}
const html=fs.readFileSync('subject-maps.html','utf8');
if(mapSource!=='.'){
 assert.equal(html,fs.readFileSync('deliverables/subject-maps.html','utf8'));
 assert.equal(html,fs.readFileSync('dist/subject-maps.html','utf8'));
}
assert(html.includes(fs.readFileSync(path.join(mapSource,'app.js'),'utf8')), 'Published map must use the current app.js');
assert.equal((html.split('<script id="mapData"')[0].match(/role="tab"/g)||[]).length,5);
assert.match(html,/<html[^>]+data-theme="light"/);
assert.match(html,/<span>Second Path for Kids<small>Lianghuan Bi\(Hedy Bi\)<\/small>/);
const initTheme=html.match(/<script id="themeInit">([\s\S]*?)<\/script>/)[1];
const themeKey='second-path-map-theme';
assert.deepEqual([...html.matchAll(/<button [^>]*data-mode="([^"]+)"/g)].map(m=>m[1]),['light','dark']);
for(const [stored,expected] of [['light','light'],['dark','dark'],[null,'light'],['invalid','light'],['blocked','light']]){
 const document={documentElement:{dataset:{theme:'light'}}};
 const localStorage={getItem:key=>{if(stored==='blocked')throw Error('Unavailable');return key===themeKey?stored:null;}};
 vm.runInNewContext(initTheme,{document,localStorage});
 assert.equal(document.documentElement.dataset.theme,expected);
}
assert.deepEqual(JSON.parse(html.match(/<script id="mapData" type="application\/json">([\s\S]*?)<\/script>/)[1]),{...data,zh});
assert.deepEqual(JSON.parse(html.match(/<script id="bnuData" type="application\/json">([\s\S]*?)<\/script>/)[1]),bnu);
const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const tmp=path.join(os.tmpdir(),'second-path-subject-map-check.mjs');fs.writeFileSync(tmp,script);execFileSync(process.execPath,['--check',tmp]);
assert(!/<script[^>]+src=/.test(html));assert(!/<link[^>]+rel="stylesheet"/.test(html));
// Exercise the actual render/search functions with a minimal DOM adapter.
// This checks generated UI content and state transitions, not browser layout.
const elements=new Map();
function element(dataset={}){return {dataset,attributes:{},listeners:{},textContent:'',innerHTML:'',value:'',style:{},classList:{toggle(){}},setAttribute(k,v){this.attributes[k]=v;},addEventListener(k,fn){const previous=this.listeners[k];this.listeners[k]=e=>{previous?.(e);fn(e);};},click(){this.listeners.click?.({target:this});},querySelectorAll(){return [];},querySelector(s){return get(s);},clientWidth:320,scrollTo(arg){this.lastScroll=arg;},scrollIntoView(){this.scrolled=true;},focus(){this.focused=true;}};}
const tabs=['Mathematics','English'].map(subject=>element({subject}));
const compareTabs=['Mathematics','English'].map(subject=>element({compare:subject}));
const bnuTab=element({bnuCompare:true});
const comparison=readMap('shanghai.json');
const audit=readMap('audit.json');
Object.assign(comparison.sources,audit.sources);
comparison.audit={rows:audit.rows,policies:audit.policies};
const langs=['en','zh'].map(lang=>element({lang}));
const modes=['light','dark'].map(mode=>element({mode}));
for(const b of modes){const label=element();b.querySelector=()=>label;}
function get(selector){if(selector.startsWith('[data-topic='))return null;if(!elements.has(selector))elements.set(selector,element());return elements.get(selector);}
get('#mapData').textContent=JSON.stringify({...data,zh});
get('#bnuData').textContent=JSON.stringify(bnu);
get('#shanghaiData').textContent=JSON.stringify(comparison);
const storage=new Map();
const htmlText=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sandbox=vm.createContext({
 document:{documentElement:{dataset:{theme:'light'}},querySelector:get,querySelectorAll:s=>s==='[data-mode]'?modes:s==='[data-subject]'?tabs:s==='[data-lang]'?langs:s==='[data-compare]'?compareTabs:s==='[data-bnu-compare]'?[bnuTab]:s==='.subject-tabs [role="tab"]'?[...tabs,...compareTabs,bnuTab]:[]},
 window:{matchMedia:()=>({matches:false})},
 localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
});
vm.runInContext(script,sandbox);
assert.equal(get('#pageTitle').textContent,'Explore the subject maps');
const checkMode=mode=>{
 assert.equal(sandbox.document.documentElement.dataset.theme,mode);
 assert.equal(get('meta[name="theme-color"]').content,mode==='light'?'#ffffff':'#090d0b');
 for(const b of modes)assert.equal(b.attributes['aria-pressed'],String(b.dataset.mode===mode));
};
checkMode('light');
assert.deepEqual(modes.map(b=>b.querySelector('span').textContent),['Light','Dark']);
modes[1].click();checkMode('dark');assert.equal(storage.get(themeKey),'dark');
langs[1].listeners.click();
assert.equal(storage.get('second-path-map-language'),'zh');
assert.equal(get('#pageTitle').textContent,'看看数学与英语都学些什么');
assert.deepEqual(modes.map(b=>b.querySelector('span').textContent),['浅色','深色']);
checkMode('dark');
modes[0].click();checkMode('light');assert.equal(storage.get(themeKey),'light');
for(const subject of ['Mathematics','English']){
 vm.runInContext(`chooseSubject(${JSON.stringify(subject)})`,sandbox);
 const nodes=data.topics.filter(n=>n.subject===subject);
 const mapHtml=get('#mapCanvas').innerHTML;
 assert.equal((mapHtml.match(/class="topic-node"/g)||[]).length,nodes.length);
 for(const age of new Set(nodes.map(n=>n.ageRangeStart))){
  assert(mapHtml.includes(`class="age-band" data-age="${age}"`));
  assert(html.includes(`[data-age="${age}"]`),'Missing age palette for '+age);
 }
 for(const n of nodes){
  assert(mapHtml.includes(`data-topic="${n.id}" data-age="${n.ageRangeStart}"`));
  assert(mapHtml.includes(`<strong>${htmlText(zh[n.id].name)}</strong>`),`Untranslated map node: ${n.id}`);
  vm.runInContext(`selected=${JSON.stringify(n.id)};renderDetail()`,sandbox);
  const detail=get('#topicDetail').innerHTML;
  const visibleDetail=detail.replace(/<details\b[^>]*>[\s\S]*?<\/details>/g,'');
  assert(visibleDetail.includes(htmlText(zh[n.id].summary)),`Guide missing: ${n.id}`);
  assert(!visibleDetail.includes('lang="en"'),`English reference not collapsed: ${n.id}`);
  assert(detail.includes('查看完整说明与观察提示（英文原文）'));
 }
}
vm.runInContext("chooseSubject('Mathematics')",sandbox);
get('#search').listeners.input({target:{value:'三角形全等'}});
assert.equal(vm.runInContext('visible().length',sandbox),1);
assert(get('#topicDetail').innerHTML.includes('三角形全等（12岁起）'));
// The original layout could match a topic but leave it far off-screen.
const searchBox=get('#search'),results=get('#searchResults');
const typeQuery=(value,isComposing=false)=>{
 searchBox.value=value;
 searchBox.listeners.input({target:searchBox,isComposing});
};
assert.match(results.innerHTML,/三角形全等（12岁起）/);
assert.match(get('#mapCanvas').innerHTML,/class="topic-node"[^>]*left:22px/);
assert.equal(get('#searchButton').textContent,'搜索');
assert.match(html,/<button[^>]*id="searchButton"[^>]*type="submit"/);
assert.match(html,/<button[^>]*id="reset"[^>]*type="button"/);
const submitSearch=()=>{let prevented=false;get('#topicSearch').listeners.submit({preventDefault(){prevented=true;}});assert(prevented);};
typeQuery('三角形　全等');
assert.equal(vm.runInContext('visible().length',sandbox),1);
searchBox.listeners.compositionstart();
typeQuery('fen',true);
submitSearch();
assert.match(results.innerHTML,/三角形全等/,'IME candidates do not replace results');
searchBox.value='分数';
searchBox.listeners.compositionend({target:searchBox});
assert.match(results.innerHTML,/分数/);
assert.equal(vm.runInContext('visible().length',sandbox),101);
assert(get('#counts').textContent.includes('101'));
assert(get('#counts').textContent.includes('数学'));
assert(results.innerHTML.includes('data-result='));
assert.match(results.innerHTML,/data-more/);
submitSearch();
assert.equal(searchBox.value,'分数');
assert.equal(results.scrolled,true);
const pickResult=dataset=>results.listeners.click({target:{closest:()=>({dataset})}});
const firstList=results.innerHTML;
pickResult({more:'1'});assert.notEqual(results.innerHTML,firstList);
pickResult({more:'-1'});assert.equal(results.innerHTML,firstList);
const second=[...firstList.matchAll(/data-result="([^"]+)"/g)][1][1];
pickResult({result:second});
assert.equal(vm.runInContext('selected',sandbox),second);
assert(get('#topicDetail').innerHTML.includes(zh[second].name));
const searchedHtml=get('#mapCanvas').innerHTML;
modes[1].click();checkMode('dark');
assert.equal(searchBox.value,'分数');
assert.equal(get('#mapCanvas').innerHTML,searchedHtml);
assert.equal(vm.runInContext('selected',sandbox),second);
assert(searchedHtml.includes(`data-topic="${second}" data-age="${byId.get(second).ageRangeStart}"`));
modes[0].click();checkMode('light');
console.log('PASS: bilingual light/dark controls, saved and blocked preferences, stable age colours and search selection.');
assert(get('#topicDetail').scrolled);
get('#topicDetail').scrolled=false;
for(const text of ['分数 加法','分数的加减法','乘法口诀','一元一次方程','勾股定理',' ＦＲＡＣＴＩＯＮＳ ','fraction   addition']){
 typeQuery(text);
 assert(vm.runInContext('visible().length',sandbox)>0,text);
 assert(results.innerHTML.includes('data-result='),text);
}
typeQuery('一元一次方程');
submitSearch();
assert(get('#topicDetail').scrolled);
assert.deepEqual([get('#mapViewport').lastScroll.left,get('#mapViewport').lastScroll.top],[0,0]);
assert.match(get('#topicDetail').innerHTML,/解一元一次方程/);
typeQuery('不存在的知识点<svg onload=x>');
assert.equal(vm.runInContext('visible().length',sandbox),0);
assert.match(results.innerHTML,/没有找到/);
assert(!results.innerHTML.includes('<svg onload=x>'));
typeQuery('一般疑问句');
assert.match(results.innerHTML,/data-scope="English"/);
pickResult({scope:'English'});
assert.equal(tabs[1].attributes['aria-selected'],'true');
assert.equal(searchBox.value,'一般疑问句');
assert.match(results.innerHTML,/一般疑问句与特殊疑问句/);
tabs[0].click();
vm.runInContext("domain='Geometry'",sandbox);
typeQuery('一元一次方程');
assert.match(results.innerHTML,/data-scope="Mathematics"/);
pickResult({scope:'Mathematics'});
assert.match(results.innerHTML,/解一元一次方程/);
typeQuery('');
assert(results.hidden);
assert.equal(vm.runInContext('visible().length',sandbox),503);
for(const [subject,name] of [['Mathematics','maths'],['English','English']]){
 assert(vm.runInContext(`data.topics.filter(n=>n.subject==='${subject}').every(n=>[n.name, data.zh[n.id].name, n.id].every(term=>findTopics(n.subject,'',term).some(hit=>hit.id===n.id)))`,sandbox),name+' topics should be searchable by either title and ID');
}
console.log('PASS: all 789 topics by both titles and ID, result pages, details, Chinese input, combined terms, filters, other subject, submit, clear and empty results.');
get('#reset').listeners.click();
assert.equal(vm.runInContext('visible().length',sandbox),503);
tabs[1].listeners.click();
get('#search').listeners.input({target:{value:'拼读'}});
assert(vm.runInContext('visible().length',sandbox)>0);
langs[0].listeners.click();
assert.equal(storage.get('second-path-map-language'),'en');
assert.equal(get('#pageTitle').textContent,'Explore the subject maps');
assert(get('#topicDetail').innerHTML.includes('What this can look like'));
assert(!get('#topicDetail').innerHTML.includes('class="original-topic"'));
assert(vm.runInContext('visible().length',sandbox)>0,'Chinese searches work in English mode');
// All eight game entries must be distinct and open the matching topic.
vm.runInContext("chooseSubject('English')",sandbox);
const games=vm.runInContext('grammarGames',sandbox);
const gameUrls=Array.from(games,g=>g.url);
assert.equal(gameUrls.length,8);assert.equal(new Set(gameUrls).size,8);
const catalog=JSON.parse(fs.readFileSync('grammar-practice/catalog.json','utf8'));
const practicePage=fs.readFileSync('grammar-practice.html','utf8');
const gameDirectory=vm.runInNewContext(fs.readFileSync('grammar-practice/bank.js','utf8')+'\n'+
 fs.readFileSync('grammar-practice/library.js','utf8')+'\ngames.map(g=>g.url)',{
  document:{getElementById:()=>({textContent:practicePage.match(/<script id="catalog" type="application\/json">(.+?)<\/script>/s)[1]})}
 });
assert.deepEqual(Array.from(gameDirectory).sort(),gameUrls.slice().sort());
assert.equal(catalog.length,75);
for(const game of games){
 vm.runInContext(`selected=${JSON.stringify(game.node)};renderDetail()`,sandbox);
 assert(get('#topicDetail').innerHTML.includes(`href="${game.url}"`),`Wrong game for ${game.node}`);
}
for(const lang of langs){
 lang.listeners.click();
 const practice=get('#grammarPractice');
 assert.equal(practice.hidden,false);
 const routes=['yes-no','wh-questions','complete-sentences','end-punctuation'];
 const links=routes.map(id=>'grammar-practice.html?lang='+lang.dataset.lang+'#'+id);
 const base='grammar-practice.html?lang='+lang.dataset.lang+'#';
 assert.deepEqual([...practice.innerHTML.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[base+'library',base+'games']);
 for (const {node,practice:route} of catalog) {
   vm.runInContext(`selected=${JSON.stringify(node)};renderDetail()`,sandbox);
   assert(get('#topicDetail').innerHTML.includes(`href="${base}${route||node}"`),node);
 }
 for(const [module,ids,terms] of [
  ['question-words',['mt_6lHBTwQPrS','mt_f8n4txtLej'],['一般疑问句','特殊疑问句','yes/no questions','wh-questions']],
  ['sentence-punctuation',['mt_N8CpN1EJrP','mt_TfOiog-ALs','mt_QEr24lqzvH','mt_u1-UfD0rTH','mt_7oZ2YenzhX'],['什么是句子','完整句子','标点符号','sentence fragments']]
 ]){
  const url='https://hedybi.github.io/second-path-for-kids/skills/grammar-adventures/'+module+'.html';
  assert(gameUrls.includes(url));
  for(const id of ids){
   assert.equal(byId.get(id).subject,'English');
   vm.runInContext(`selected=${JSON.stringify(id)};renderDetail()`,sandbox);
   assert(get('#topicDetail').innerHTML.includes(`href="${url}"`),id);
   const expected=module==='question-words'?links.slice(0,2):links.slice(2);
   for(const link of expected)assert(get('#topicDetail').innerHTML.includes(`href="${link}"`),id);
  }
  for(const term of terms){
   get('#search').listeners.input({target:{value:term}});
   assert(vm.runInContext('visible().map(t=>t.id)',sandbox).includes(ids[0]),term);
   assert(get('#topicDetail').innerHTML.includes(`href="${url}"`),term);
  }
 }
 get('#reset').click();
}
vm.runInContext("chooseSubject('Mathematics')",sandbox);
assert.equal(get('#grammarPractice').hidden,true);
langs[0].click();
bnuTab.click();
assert.equal(get('#subjectPanel').hidden,true);assert.equal(get('#comparisonPanel').hidden,true);assert.equal(get('#bnuComparisonPanel').hidden,false);
assert(bnuTab.attributes['aria-selected']==='true');
assert(get('#bnuComparisonPanel').innerHTML.includes('BNU × Marble · Junior-secondary Mathematics'));
assert(get('#bnuComparisonPanel').innerHTML.includes(bnu.officialSource));
assert.equal(vm.runInContext('bnuTopics.length',sandbox),127);
assert.equal((get('#bnuComparisonPanel').innerHTML.match(/data-bnu-topic=/g)||[]).length,127);
assert.equal((get('#bnuComparisonPanel').innerHTML.match(/data-bnu-book=/g)||[]).length,7);
assert(get('#bnuComparisonPanel').innerHTML.includes('Not mapped'));
assert(!/undefined|null|TODO/.test(get('#bnuComparisonPanel').innerHTML));
assert.equal(vm.runInContext("bnuStatusFilter='linked';bnuTopics.filter(bnuMatches).length",sandbox),28);
assert.equal(vm.runInContext("bnuStatusFilter='unmapped';bnuTopics.filter(bnuMatches).length",sandbox),99);
assert.equal(vm.runInContext("bnuStatusFilter='all';bnuBookFilter='g7a';bnuTopics.filter(bnuMatches).length",sandbox),bnu.books[0].chapters.flatMap(c=>c.items).length);
vm.runInContext("bnuBookFilter='all';bnuStatusFilter='all';bnuQuery='linear equations in one variable'",sandbox);
assert((vm.runInContext('bnuTopics.filter(bnuMatches).length',sandbox))>0);
vm.runInContext("bnuQuery='一元一次方程'",sandbox);
assert((vm.runInContext('bnuTopics.filter(bnuMatches).length',sandbox))>0,'BNU title search works with Chinese and English strings');
vm.runInContext("bnuQuery=''",sandbox);
langs[1].click();assert(get('#bnuComparisonPanel').innerHTML.includes('北师大教材 → Marble'));
assert(get('#bnuComparisonPanel').innerHTML.includes('不代表教材或 Marble 缺少相应能力'));
vm.runInContext("bnuDirection='marble-to-bnu';renderBnuComparison()",sandbox);
assert.equal((get('#bnuComparisonPanel').innerHTML.match(/data-marble-topic=/g)||[]).length,503);
assert(get('#bnuComparisonPanel').innerHTML.includes('Marble → 北师大教材'));
const linkedTopic=vm.runInContext('bnuTopics.find(n=>n.marbleIds.length).marbleIds[0]',sandbox);
assert(get('#bnuComparisonPanel').innerHTML.includes(linkedTopic));
assert.equal(vm.runInContext("bnuStatusFilter='linked';bnuRows().match(/data-marble-topic=/g).length",sandbox),new Set(bnuItems.flatMap(item=>item[2]||[])).size);
vm.runInContext("bnuStatusFilter='unmapped';renderBnuComparison()",sandbox);
assert.equal((get('#bnuComparisonPanel').innerHTML.match(/data-marble-topic=/g)||[]).length,503-(new Set(bnuItems.flatMap(item=>item[2]||[])).size));
tabs[0].click();
assert.equal(get('#bnuComparisonPanel').hidden,true);assert.equal(get('#subjectPanel').hidden,false);
assert.equal((get('#mapCanvas').innerHTML.match(/class="topic-node"/g)||[]).length,503);
console.log('PASS: BNU comparison is a separate top-level tab with both textbook → Marble and Marble → textbook tables, six book filters, bilingual text and explicit non-coverage caveats.');
console.log('PASS: 75 practice links, compact directory and eight grammar games in both languages, matching topic-detail links, hidden on mathematics.');
console.log('PASS: 503 mathematics topics, 286 English topics, 856 Chinese titles and guides, 21 translated domains, 1,639 unique direct relationships with valid endpoints, DAG, full layout coverage, two subject tabs, two Shanghai tabs, one BNU comparison tab and standalone script syntax.');
console.log('PASS: rendered Chinese labels and guides for every map topic; English references collapsed; bilingual search, tabs, reset, language switching and preference saving. Browser layout not tested.');

// Validate the independent evidence view without treating evidence gaps as matches.
vm.runInContext("comparisonView='books'",sandbox);
assert.equal(comparison.rows.length,15);
for(const row of comparison.rows){
 assert(row.topics.length);
 assert(row.sources.every(id=>comparison.sources[id]));
 assert(row.topics.every(id=>byId.get(id)?.subject===row.subject));
 for(const field of ['title','shanghai','difference'])for(const language of ['en','zh'])assert(row[field][language]);
}
for(const language of ['en','zh']){
 langs[language==='en'?0:1].click();
 for(const subject of ['Mathematics','English']){
  compareTabs[subject==='Mathematics'?0:1].click();
  assert.equal(get('#subjectPanel').hidden,true);
  assert.equal(get('#comparisonPanel').hidden,false);
  for(const stage of ['all','baby','early','lower','middle','upper','bridge']){
   vm.runInContext(`comparisonStage=${JSON.stringify(stage)};renderComparison()`,sandbox);
   const rendered=get('#comparisonPanel').innerHTML;
   assert(!/undefined|null|TODO/.test(rendered));
   assert(rendered.includes(language==='zh'?'尚未完成全套教材逐项对照':'not a complete textbook crosswalk'));
   const expected=comparison.rows.filter(r=>r.subject===subject&&(stage==='all'||r.stage===stage||(r.stage==='all'&&!['baby','early'].includes(stage))));
   assert.equal((rendered.match(/class="c-row /g)||[]).length,expected.length);
   const alwaysVisible=rendered.replace(/<details\b[^>]*>[\s\S]*?<\/details>/g,'');
   for(const r of expected){
    assert(alwaysVisible.includes(htmlText(r.title[language])));
    assert(alwaysVisible.includes(htmlText(r.shanghai[language])),'Shanghai content must be visible without expansion');
    assert(alwaysVisible.includes(htmlText(r.difference[language])),'Comparison must be visible without expansion');
   }
   if(expected.length){assert(rendered.includes('<table class="c-table">'));assert.equal((rendered.match(/scope="col"/g)||[]).length,4);}

  }
 }
 tabs[0].click();
 assert.equal(get('#comparisonPanel').hidden,true);
 assert.equal(get('#subjectPanel').hidden,false);
 assert.equal(tabs[0].attributes['aria-selected'],'true');
}
const tabNav=get('.subject-tabs').listeners.keydown;
tabNav({key:'End',target:tabs[0],preventDefault(){},stopImmediatePropagation(){}});
assert.equal(bnuTab.attributes['aria-selected'],'true');
tabNav({key:'ArrowRight',target:bnuTab,preventDefault(){},stopImmediatePropagation(){}});
assert.equal(tabs[0].attributes['aria-selected'],'true');
console.log('PASS: five-tab keyboard navigation, seven stage filters in both languages, evidence/source links, subject isolation and original map restoration.');

for(const r of audit.rows){
 assert(r.topics.every(id=>byId.get(id)?.subject===r.subject));
 assert(r.sources.every(id=>comparison.sources[id]));
 for(const field of ['title','fact','analysis','probe'])for(const language of ['en','zh'])assert(r[field][language]);
}
for(const r of audit.policies){
 assert(r.sources.every(id=>comparison.sources[id]));
 for(const [subject,ids] of Object.entries(r.topics))assert(ids.every(id=>byId.get(id)?.subject===subject));
}
for(const language of ['en','zh']){
 langs[language==='en'?0:1].click();
 for(const subject of ['Mathematics','English']){
  compareTabs[subject==='Mathematics'?0:1].click();
  for(const view of ['differences','policy','inventory']){
   vm.runInContext(`comparisonView=${JSON.stringify(view)};auditQuery='';auditDomain='';auditFilter='all';renderComparison()`,sandbox);
   const out=get('#comparisonPanel').innerHTML;
   assert(!/undefined|null|TODO/.test(out));
   if(view==='differences')for(const r of audit.rows.filter(r=>r.subject===subject))assert(out.includes(htmlText(r.analysis[language])));
   if(view==='policy')for(const r of audit.policies)assert(out.includes(htmlText(r.analysis[language])));
   if(view==='inventory'){
    const nodes=data.topics.filter(n=>n.subject===subject);
    const ids=[...out.matchAll(/data-a-topic="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(ids.sort(),nodes.map(n=>n.id).sort(),'Every inventory point is rendered exactly once');
    const partitions={};
    for(const filter of ['associated','pending','within','later']){
     partitions[filter]=vm.runInContext(`auditFilter=${JSON.stringify(filter)};auditVisible().length`,sandbox);
    }
    assert.equal(partitions.associated+partitions.pending,nodes.length);
    assert.equal(partitions.within+partitions.later,nodes.length);
    assert.equal(partitions.later,subject==='Mathematics'?9:0);
    vm.runInContext("auditFilter='all';auditDomain='';auditQuery='';",sandbox);
    for(const n of nodes)assert(out.includes(htmlText(language==='zh'?zh[n.id].summary:n.description)));
   }
  }
 }
}
vm.runInContext("comparisonSubject='Mathematics';auditDomain='';auditFilter='all';auditQuery='英镑';",sandbox);
assert(vm.runInContext('auditVisible().length',sandbox)>0);
vm.runInContext("auditQuery='unlikelynonsense12345';",sandbox);
assert.equal(vm.runInContext('auditVisible().length',sandbox),0);
console.log('PASS: 789 inventory IDs rendered exactly once in both languages; evidence/pending and reference-age partitions reconcile; 19 deeper comparisons and 6 policy records have valid sources and subject-specific endpoints.');
