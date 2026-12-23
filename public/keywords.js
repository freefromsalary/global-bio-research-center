import {keywordResults,matchGroup,coreVisible} from './keyword-policy.js?v=3';
const $=s=>document.querySelector(s),make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
let groups=[],items=[],research={},groupId='all',page=1,failures=[];
const kstDay=(value=new Date())=>{const d=new Date(value);if(Number.isNaN(d.getTime()))return '';return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);};
const reportDay=i=>i.report_date||kstDay(i.collected_at);
function inPeriod(i){return ($('#keywordPeriod').value==='all'||reportDay(i)===$('#keywordDate').value)&&($('#keywordSlot').value==='all'||i.slot===$('#keywordSlot').value);}
const safe=u=>{try{const x=new URL(u);return x.protocol==='https:'?x.href:null;}catch{return null;}};
function link(label,url){const a=make('a',label);a.href=safe(url)||'#';a.target='_blank';a.rel='noopener noreferrer';return a;}
function date(i){return i.published_at?new Date(i.published_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):i.published_date||i.job?.displayed_date||i.clinical?.last_updated_date||'미확인';}
function render(){
 const active=groups.find(g=>g.id===groupId),result=keywordResults(items.filter(inPeriod),groups,{groupId,query:$('#keywordQuery').value.trim(),kind:$('#keywordKind').value}),pages=Math.max(1,Math.ceil(result.length/15));page=Math.min(page,pages);
 $('#keywordDate').disabled=$('#keywordPeriod').value==='all';
 const periodLabel=$('#keywordPeriod').value==='all'?'전체 기간':$('#keywordDate').value;
 const sessions=(research.sessions||[]).filter(inPeriod);
 $('#keywordSession').textContent=sessions.length?sessions.map(s=>s.report_date+' '+(s.slot==='AM'?'오전':'오후')+' · '+({completed:'조사 완료',partial:'일부 미확인',failed:'조사 실패'}[s.status]||'상태 미확인')+' · '+(s.summary||'')).join(' / '):'선택한 기간의 별도 키워드 조사 완료 기록이 없습니다. 새 소식이 없다고 확인된 상태와는 다릅니다.';
 $('#keywordGroups').replaceChildren(...[{id:'all',name:'전체 관심 키워드'},...groups].map(g=>{const b=make('button',g.name);b.classList.toggle('active',g.id===groupId);b.onclick=()=>{groupId=g.id;page=1;render();};return b;}));
 $('#keywordSummary').replaceChildren(make('h2',active?.name||'내 관심 자산·기업'),make('p',active?.description||'디앤디파마텍·UCN2·올릭스 전체 자산, 화이자 비만 자산과 주요 기업의 MASH·BD를 추적합니다.'),make('p',periodLabel+' · 검토된 핵심 소식 '+result.length+'건 · 같은 사건은 최신 버전 중심으로 통합'));
 const links=make('div',undefined,'keyword-query-links'),phrase=active?active.aliases[0]||active.companies?.[0]||active.name:$('#keywordQuery').value.trim();
 if(phrase){links.append(link('Google에서 찾기','https://www.google.com/search?q='+encodeURIComponent(phrase)),link('LinkedIn 공개 자료','https://www.google.com/search?q='+encodeURIComponent('site:linkedin.com '+phrase)),link('임상 등록처','https://clinicaltrials.gov/search?term='+encodeURIComponent(phrase)),link('KIND 공시','https://kind.krx.co.kr/'),link('KIPRIS 특허','https://www.kipris.or.kr/'));$('#keywordSummary').append(links,make('small','KIND·KIPRIS는 해당 사이트에서 회사명·권리자·발명명칭을 함께 확인합니다. 출원인 이름만으로 자산 소유·BD 체결을 단정하지 않습니다.'));}
 $('#keywordAliases').replaceChildren(...(active?[active]:groups).map(g=>make('p',g.name+' — '+[...g.aliases,...(g.companies||[])].join(' · ')+(g.patterns?.length?' · 신규 코드 패턴도 탐색':''))));
 $('#keywordSources').replaceChildren(...[...new Map((active?.sources?.length?active.sources:research.sources||[]).map(s=>[s.url,s])).values()].map(s=>link(s.label,s.url)));
 $('#keywordHeading').textContent=(active?.name||'전체 관심사')+' · 핵심 소식';
 $('#keywordCards').replaceChildren(...result.slice((page-1)*15,page*15).map(({item:i,matches})=>{
 const c=make('article',undefined,'card'),meta=make('div',undefined,'meta');meta.append(make('span',i.section==='news'?'뉴스·계약·규제':i.section==='clinical'?'임상':'채용·소셜'),make('span',date(i)),make('span',i.origin==='keyword_research'?'별도 키워드 조사':'브리핑 아카이브'));c.append(meta,make('h3',i.title),make('p',i.highlight||i.summary.slice(0,180),'keyword-why'),make('p',i.summary.replace(/<[^>]+>/g,' ')));
 const chips=make('div',undefined,'keyword-chips');matches.forEach(m=>chips.append(make('span',m.group.name+' · '+m.hits.slice(0,3).join(', '))));c.append(chips);
 const src=make('div',undefined,'sources');for(const s of i.sources||[])if(safe(s.url))src.append(link(s.label,s.url));src.append(make('p','원문 표시일 '+date(i)+' · 발견 시각 '+(i.collected_at?new Date(i.collected_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):'미확인')+' · 저장 회차 '+i.report_date+' '+i.slot));c.append(src);return c;}));
 if(!result.length)$('#keywordCards').append(make('p','현재 조건에서 검토된 핵심 소식이 없습니다. 원자료 전체나 외부 사이트 전체에 소식이 없다는 뜻은 아닙니다.','empty'));
 const prev=make('button','이전'),next=make('button','다음');prev.disabled=page===1;next.disabled=page>=pages;prev.onclick=()=>{page--;render();};next.onclick=()=>{page++;render();};$('#keywordPagination').replaceChildren(prev,make('span',page+' / '+pages),next);
 $('#keywordCoverage').replaceChildren(make('p',research.updated_at?'별도 조사 저장: '+research.updated_at:'별도 키워드 수집은 아직 시작 전입니다. 지금 표시되는 내용은 검토된 기존 브리핑에서 선별합니다.'),...(research.coverage||[]).map(c=>make('p',(c.status||'미확인')+' · '+c.source+' — '+(c.reason||''))),...failures.map(f=>make('p','읽기 실패: '+f)));
}
async function json(path){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);try{const r=await fetch(path,{cache:'no-store',signal:controller.signal});if(!r.ok)throw Error(path+' ('+r.status+')');return await r.json();}finally{clearTimeout(timer);}}
async function load(){try{
 $('#keywordStatus').textContent='관심 키워드와 아카이브를 불러오는 중입니다.';
 const [dict,index]=await Promise.all([json('data/keyword-watchlist.json'),json('data/index.json')]);groups=dict.groups;research={sources:dict.sources};
 try{research={...research,...await json('data/keyword-research.json')};}catch(e){failures.push('별도 키워드 조사 파일');}
 items=[...(research.items||[])];render();$('#keywordStatus').textContent='별도 키워드 조사 '+items.length+'건 표시 · 과거 브리핑을 추가로 불러오는 중입니다.';
 const reports=[];failures=failures.filter(f=>f==='별도 키워드 조사 파일');for(let k=0;k<index.reports.length;k+=6){const batch=await Promise.allSettled(index.reports.slice(k,k+6).map(r=>{if(!/^\d{4}-\d{2}-\d{2}-(AM|PM)\.json$/.test(r.file))throw Error('잘못된 경로');return json('data/'+r.file);}));batch.forEach((x,j)=>x.status==='fulfilled'?reports.push(x.value):failures.push(index.reports[k+j].file));items=[...reports.flatMap(r=>r.items||[]),...(research.items||[])];render();$('#keywordStatus').textContent='브리핑 '+reports.length+'회차 + 별도 키워드 '+(research.items?.length||0)+'건 · 과거 자료 추가 로딩 중';}
 items=[...reports.flatMap(r=>r.items||[]),...(research.items||[])];
 $('#keywordStatus').textContent='검토된 브리핑 '+reports.length+'회차 + 별도 키워드 조사 '+(research.items?.length||0)+'건 · 한/영·코드 별칭 연동'+(failures.length?' · 일부 읽기 실패':'');render();
 }catch(e){$('#keywordStatus').textContent='불러오지 못했습니다: '+e.message;}}
$('#keywordDate').value=kstDay();
for(const id of ['keywordDate','keywordPeriod','keywordSlot'])$('#'+id).onchange=()=>{page=1;render();};
$('#keywordToday').onclick=()=>{$('#keywordDate').value=kstDay();$('#keywordPeriod').value='day';$('#keywordSlot').value='all';page=1;render();};
$('#keywordQuery').oninput=()=>{page=1;render();};$('#keywordKind').onchange=()=>{page=1;render();};$('#resetKeywords').onclick=()=>{groupId='all';page=1;$('#keywordQuery').value='';$('#keywordKind').value='all';render();};$('#reloadKeywords').onclick=load;await load();
