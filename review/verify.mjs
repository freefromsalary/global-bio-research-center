import {spawnSync} from 'node:child_process';
import { chromium } from 'playwright';
import {readFileSync} from 'node:fs';
const checks=JSON.parse(readFileSync('review/official.json'));
const hosts=new Set(["www.chinadrugtrials.org.cn","www.nhsa.gov.cn","news.hbtv.com.cn","www2.xinhuanet.com","ionis.com","anavex.com","oscotec.com","curocellbtx.com","www.pfizerclinicaltrials.com","www.madrigalpharma.com","www.celltrion.com","www1.hkexnews.hk","ddpharmatech.com","www.en.sbpgroup.com","www.boehringer-ingelheim.com","ir.cytokinetics.com","careers.astrazeneca.com","jobs.sanofi.com","pfizer.wd1.myworkdayjobs.com","rctportal.mhlw.go.jp","www.jnj.com","www.blackstone.com","www.businesswire.com","www.abbvieclinicaltrials.com","euclinicaltrials.eu","careers.lilly.com","www.epo.org","job-boards.greenhouse.io","www.sec.gov","www.kelun-biotech.com","en.kintor.com.cn","www.hkexnews.hk","asia.tools.euroland.com","cfi.net.cn","www.kintor.com.cn","static.cninfo.com.cn","www.inventisbio.com","stock.cfi.cn","cn.investing.com","www.yuhan.co.kr","arrowheadpharma.com","altimmune.com","altimmune.applicantpro.com","www.uu.nl","jobs.csiro.au","werkenbij.amsterdamumc.org","www.prnewswire.com","www.gilead.com","ascopubs.org","rss.globenewswire.com","investors.adaptivebiotech.com","ir.harmonybiosciences.com","careers.abbvie.com","jobs.smartrecruiters.com","opportunities.alnylam.com","recruiting.ultipro.com","gilead.wd1.myworkdayjobs.com","vrtx.wd501.myworkdayjobs.com","www.careers.jnj.com","t.me","dart.fss.or.kr","www.olixpharma.com","www.linkedin.com","www.gsk-studyregister.com","en.yaopharma.com","www.gsk.com","www.pfizer.com","madrigalpharma.wd501.myworkdayjobs.com","careers.gene.com","careers.loreal.com","roche.wd3.myworkdayjobs.com","www.mhlw.go.jp","investor.lilly.com","www.tga.gov.au","data.epo.org","www.kipris.or.kr","register.epo.org","investors.gilead.com","www.anzctr.org.au","anzctr.org.au","clinicaltrials.gov","pubmed.ncbi.nlm.nih.gov","kind.krx.co.kr","ddpharmatech.com","careers.regeneron.com","www.novonordisk.com","www.ddpharmatech.com","news.abbvie.com","ir.madrigalpharma.com",'www.oakhillbio.com','jobs.boehringer-ingelheim.com','www.chugai-pharm.co.jp','www.rohto.co.jp','www.globenewswire.com']);
const jobLists=new Set([
  "https://boards-api.greenhouse.io/v1/boards/alnylampharmaceuticals/jobs",
  "https://boards-api.greenhouse.io/v1/boards/arrowheadpharmacareers/jobs",
  "https://boards-api.greenhouse.io/v1/boards/manifoldbio/jobs",
  "https://boards-api.greenhouse.io/v1/boards/superluminalrx/jobs",
  "https://boards-api.greenhouse.io/v1/boards/k18inc/jobs",
  "https://boards-api.greenhouse.io/v1/boards/citytherapeutics/jobs",
  "https://boards-api.greenhouse.io/v1/boards/nutrafol/jobs"
]);
const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
try {
 for(const {id,url,terms} of checks.slice(0,8)){
  if(!/^[a-zA-Z0-9-]+$/.test(id)||(!["https://boards-api.greenhouse.io/v1/boards/superluminalrx/jobs/5446165008","https://boards-api.greenhouse.io/v1/boards/k18inc/jobs/5507430008","https://boards-api.greenhouse.io/v1/boards/citytherapeutics/jobs/5490688008"].includes(url)&&!["https://careers-apply.loreal.com/job/Applicationmethods?jobId=263748","https://fr.linkedin.com/jobs/view/ing%C3%A9nieur-e-de-recherche-biologie-peau-at-l-or%C3%A9al-4501817117","https://fr.linkedin.com/jobs/view/research-engineer-advanced-research-at-l-or%C3%A9al-4500695756"].includes(url)&&!["https://s206.q4cdn.com/795948973/files/doc_events/2026/Dec/15/PFE-2027-Financial-Guidance-Press-Release-FINAL.pdf","https://s206.q4cdn.com/795948973/files/doc_events/2026/Dec/15/Full-Year-2027-Guidance-Charts-FINAL.pdf","https://ir.madrigalpharma.com/static-files/ea470e63-adcf-42ea-9751-214c96fcb13f"].includes(url)&&!["https://news.youth.cn/jk/202701/t20270101_17043971.htm","https://www.chinanews.com.cn/sh/2027/01-02/10758805.shtml"].includes(url)&&!["https://www.wuhan.gov.cn/sy/whyw/202701/t20270102_2906093.shtml","https://www.hunantoday.cn/news/xhn/202701/34674603.html","https://news.cctv.com/2027/01/02/ARTITgSRFaNBz6LqE6gxC9A7270102.shtml","https://www.sciwindbio.com/portal/index/cooperation_detail/id/124.html"].includes(url)&&!["https://www.oryzogen.com/view/456.html","https://pc.hgdaily.com.cn/p/529230.html"].includes(url)&&!["https://trialsearch.who.int/Trial2.aspx?TrialID=NCT07792954","https://trialsearch.who.int/Trial2.aspx?TrialID=NCT07874633","https://trialsearch.who.int/Trial2.aspx?TrialID=CTR20263227","https://trialsearch.who.int/Trial2.aspx?TrialID=CTR20263721","https://trialsearch.who.int/","https://www.who.int/clinical-trials-registry-platform/network/primary-registries"].includes(url)&&!["https://careers.teoxane.com/job/Gen%C3%A8ve-Biological-Technician-1203/1381368255/","https://www.bio-techne.com/about/careers","https://careers.teoxane.com/?locale=en_US","https://biotechne.wd5.myworkdayjobs.com/Biotechne/job/DE---Remote/Field-Applications-Scientist_JR102318","https://biotechne.wd5.myworkdayjobs.com/Biotechne"].includes(url)&&!["https://www.sciwindbio.com/portal/index/pipeline/category_id/3.html","https://www.sciwind.com.cn/portal/index/newsdetail/id/141/category_id/news.html","https://www.sciwind.com.cn/portal/index/newsdetail/id/135/category_id/5.html"].includes(url)&&!["https://www.sciwindbio.com/portal/index/newsdetail/id/122/category_id/5.html"].includes(url)&&!jobLists.has(url)&&!hosts.has(new URL(url).host)&&url!=='https://cdn.pfizer.com/pfizercom/PFE-Key-Ongoing-Clinical-Trials.pdf')||!url.startsWith('https://')||!terms.length) throw Error('Invalid review case');
  const page=await browser.newPage({serviceWorkers:'block'});
  await page.route('**/*',route=>{
   const req=route.request(),u=new URL(req.url());
   const origin=new URL(url);
   const own=u.origin===origin.origin&&['document','stylesheet','script','xhr','fetch'].includes(req.resourceType());
   const cdn=origin.hostname.endsWith('.myworkdayjobs.com')&&['script','stylesheet'].includes(req.resourceType())&&['wd1.myworkdaycdn.com','wd3.myworkdaycdn.com','wd501.myworkdaycdn.com','wd5.myworkdaycdn.com'].includes(u.hostname);
   return u.protocol==='https:'&&req.method()==='GET'&&(own||cdn)?route.continue():route.abort();
  });
  let result='unavailable';
  try{
   // Display the official PDF's text layer as plain text in the isolated browser.
   if(["https://s206.q4cdn.com/795948973/files/doc_events/2026/Dec/15/PFE-2027-Financial-Guidance-Press-Release-FINAL.pdf","https://s206.q4cdn.com/795948973/files/doc_events/2026/Dec/15/Full-Year-2027-Guidance-Charts-FINAL.pdf","https://ir.madrigalpharma.com/static-files/ea470e63-adcf-42ea-9751-214c96fcb13f"].includes(url) || url==='https://www.pfizer.com/print/pdf/node/563784' || url==='https://cdn.pfizer.com/pfizercom/PFE-Key-Ongoing-Clinical-Trials.pdf' || (new URL(url).host==='kind.krx.co.kr' && /^\/external\/dst\/irReference\/\d+\/[^/]+\.pdf$/i.test(new URL(url).pathname)) || (['www.hkexnews.hk','www1.hkexnews.hk'].includes(new URL(url).host) && /^\/listedco\/listconews\/sehk\/\d{4}\/\d{4}\/\d+(?:_c)?\.pdf$/i.test(new URL(url).pathname)) || new URL(url).host==='static.cninfo.com.cn' && /^\/finalpage\/\d{4}-\d\d-\d\d\/\d+\.PDF$/i.test(new URL(url).pathname)){
     await page.route(url,async route=>{
       const pdf=await route.fetch({maxRedirects:0,timeout:16000});
       if(!pdf.ok())return route.fulfill({response:pdf});
       const bytes=await pdf.body();
       if(bytes.length>8000000||bytes.subarray(0,5).toString()!=='%PDF-')return route.abort();
       const out=spawnSync('pdftotext',['-enc','UTF-8','-','-'],{input:bytes,timeout:8000,maxBuffer:1500000});
       if(out.status!==0)return route.abort();
       await route.fulfill({contentType:'text/plain; charset=utf-8',body:out.stdout});
     });
   }
   const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:18000});
   result='HTTP '+res.status();
   if(res.ok()&&new URL(page.url()).pathname.replace(/\/$/,'')===new URL(url).pathname.replace(/\/$/,'')){
    result='missing required evidence';
    await page.waitForFunction(terms=>{
      const norm=t=>t.normalize('NFKC').replace(/\s/g,'').toLowerCase();
      const body=norm(document.body.innerText);
      return terms.every(t=>body.includes(norm(t)));
    },terms,{timeout:6500});
    result='matched '+terms.length;
    if(new URL(url).hostname==='www.hkexnews.hk' && /\.pdf$/i.test(new URL(url).pathname)){
      const text=await page.locator('body').innerText();
      const dates=text.match(/(?:\d{1,2}\s+December\s+2026|December\s+\d{1,2},?\s+2026)/gi)||[];
      result+=' dates='+[...new Set(dates.map(t=>t.replace(/\s+/g,' ')))].slice(0,6).join('|');
    }
    if(jobLists.has(url)){
      const {jobs}=await res.json();
      for(const job of jobs){
        if(!/^\d{8,13}$/.test(String(job.id)))continue;
        const dates=[job.first_published,job.updated_at].map(d=>typeof d==='string'&&/^20\d\d-\d\d-\d\dT[0-9:+.Z-]+$/.test(d)?d:'unknown');
        console.log('::notice::'+id+' listing='+job.id+' first_published='+dates[0]+' updated_at='+dates[1]+' '+new Date().toISOString());
      }
    }
    if(["https://boards-api.greenhouse.io/v1/boards/superluminalrx/jobs/5446165008","https://boards-api.greenhouse.io/v1/boards/k18inc/jobs/5507430008","https://boards-api.greenhouse.io/v1/boards/citytherapeutics/jobs/5490688008"].includes(url)){
      const job=await res.json();
      if(String(job.id)===new URL(url).pathname.split('/').pop())for(const key of ['first_published','updated_at'])if(/^20[0-9T:+.Z-]+$/.test(job[key]))result+=' '+key+'='+job[key];
    }
    const studyPath=new URL(url).pathname;
    if(url==='https://clinicaltrials.gov/api/v2/version'){
      const stamp=(await res.json()).dataTimestamp;
      if(/^20[0-9T:+.Z-]+$/.test(stamp))result+=' dataTimestamp='+stamp;
    }
    if(new URL(url).hostname==='clinicaltrials.gov' && studyPath==='/api/v2/studies'){
      const data=await res.json();
      if(!Array.isArray(data.studies)||!Number.isInteger(data.totalCount))result='invalid registry response';
      else {
        const candidates=data.studies.map(s=>s.protocolSection).filter(p=>p?.designModule?.studyType==='INTERVENTIONAL' && p.armsInterventionsModule?.interventions?.some(t=>['DRUG','BIOLOGICAL','GENETIC'].includes(t.type))).map(p=>p.identificationModule?.nctId).filter(id=>/^NCT\d{8}$/.test(id));
        result+=' total='+data.totalCount+' returned='+data.studies.length+' candidateIds='+candidates.slice(0,100).join(',');
      }
    }
    if(new URL(url).hostname==='clinicaltrials.gov' && /^\/api\/v2\/studies\/NCT\d{8}$/.test(studyPath)){
      const protocol=(await res.json())?.protocolSection;
      if(protocol?.identificationModule?.nctId===studyPath.split('/').pop()){
        const org=protocol.identificationModule.orgStudyIdInfo?.id;
        if(/^C649[0-9]{4}$/.test(org)) result+=' sponsorID='+org;
        try {
          const baseline=JSON.parse(await readFileSync('public/data/clinical-baseline.json','utf8'));
          const target=protocol.identificationModule.nctId;
          let found=false;
          function inspect(row,key){
            if(!row||typeof row!=='object'||found)return;
            if(row.nct===target||key===target){
              const b=row.clinical||row;
              if(b.last_updated_date&&/^\d{4}-\d{2}-\d{2}$/.test(b.last_updated_date)){
                result+=' archived='+b.last_updated_date;
                if(/^[A-Z_]{2,40}$/.test(b.status)) result+=' priorState='+b.status;
                const count=b.enrollment?.count??b.enrollment;
                if(Number.isInteger(count))result+=' priorCount='+count;
                const sameList=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length&&b.length?
                  (JSON.stringify([...a].sort())===JSON.stringify([...b].sort())?'same':'different'):'unknown';
                const outcomes=arr=>arr?.map?.(o=>JSON.stringify([o.measure,o.timeFrame]));
                result+=' phases='+sameList(b.phases,protocol.designModule?.phases);
                result+=' primaryMeasureTime='+sameList(outcomes(b.primary_outcomes),outcomes(protocol.outcomesModule?.primaryOutcomes));
                const prevType=b.enrollment?.type;
                if(['ACTUAL','ESTIMATED'].includes(prevType))result+=' priorType='+prevType;
                found=true;return;
              }
            }
            for(const [k,x] of Object.entries(row))inspect(x,k);
          }
          inspect(baseline,'');
          if(!found) result+=' archived=noDatedMatch';
        }catch{result+=' archived=readError'}
        const n=protocol.designModule?.enrollmentInfo;
        if(Number.isInteger(n?.count)&&n.type==='ESTIMATED') result+=' planned='+n.count;
        if(Number.isInteger(n?.count)&&n.type==='ACTUAL') result+=' actual='+n.count;
        const state=protocol.statusModule?.overallStatus;
        if(/^[A-Z_]{2,40}$/.test(state))result+=' recruitment='+state;
      }
      if(protocol?.identificationModule?.nctId!==studyPath.split('/').pop())result='study identifier mismatch';
      else for(const key of ['studyFirstPostDateStruct','lastUpdatePostDateStruct','resultsFirstPostDateStruct']){
        const field=protocol.statusModule?.[key];
        if(field?.type==='ACTUAL' && /^\d{4}-\d{2}-\d{2}$/.test(field.date)) result+=' '+key+'='+field.date;
      }
    }
    if(new URL(url).hostname==='data.epo.org'){
      const text=await page.locator('body').innerText();
      const filing=text.match(/(?:\(21\)|Application number)\D{0,60}((?:\d[ ]*){8}\.\d)/i);
      const publication=text.match(/(?:\(43\)|Date of publication)\D{0,80}(\d{2}\.\d{2}\.\d{4})/i);
      const wo=text.match(/(?:\(87\)|International publication number)[\s\S]{0,140}?WO\s*(\d{4})\s*\/\s*(\d{6})/i);
      const grant=text.match(/\(45\)[^\d]{0,170}(\d{2}\.\d{2}\.\d{4})/i);
      if(grant) result+=' grantMention='+grant[1];
      if(wo) result+=' family=WO'+wo[1]+wo[2];
      if(filing) result+=' filing='+filing[1].replace(/ /g,'');
      if(publication) result+=' published='+publication[1];
    }
   }
  }catch(e){if(result==='unavailable')result=e.name==='TimeoutError'?'timeout':'navigation failed'}
  if(result==='missing required evidence'){
   const visible=await page.locator('body').innerText({timeout:1500}).catch(()=>'');
   const norm=t=>t.normalize('NFKC').replace(/\s/g,'').toLowerCase();
   result+=' terms='+terms.map(t=>norm(visible).includes(norm(t))?1:0).join('')+' state='+(!visible.trim()?'empty':/job is no longer available|job has been filled|job you are looking for does not exist/i.test(visible)?'unavailable':'unconfirmed');
  }
  if(/^https:\/\/dart\.fss\.or\.kr\/dsaf001\/main\.do\?rcpNo=\d{14}$/.test(url)){
    const receipt=new URL(url).searchParams.get('rcpNo');
    const normalize=s=>s.normalize('NFKC').replace(/\s/g,'').toLowerCase();
    for(const f of page.frames()){
      if(!f.url().startsWith('https://dart.fss.or.kr/report/viewer.do?')||new URL(f.url()).searchParams.get('rcpNo')!==receipt)continue;
      const body=await f.locator('body').innerText({timeout:2500}).catch(()=>'');
      const main=await page.locator('body').innerText().catch(()=>'');
      const bits=terms.map(t=>normalize(main+' '+body).includes(normalize(t))?1:0);
      if(body.length>150&&bits.every(Boolean)) result='matched '+terms.length+' frame='+receipt;
      result+=' doc='+new URL(f.url()).searchParams.get('dcmNo')?.match(/^\d+$/)?.[0]+' checks='+bits.join('')+' codes='+[...new Set(body.match(/OLX\d{3,6}[A-Z]?/g)||[])].slice(0,4).join(',');
    }
  }
  if(['kind.krx.co.kr','www.kipris.or.kr','dart.fss.or.kr','www.ddpharmatech.com'].includes(new URL(url).hostname)&&(result.startsWith('matched ')||result.startsWith('missing required evidence'))){
    await page.waitForTimeout(2200);
    const info=await page.evaluate(()=>{
      const txt=document.body.innerText;
      const fields=Array.from(document.querySelectorAll('input,select')).filter(e=>e.getClientRects().length&&['text','search','date','select-one'].includes(e.type)).map(e=>e.id||e.name).filter(n=>/^[a-zA-Z][a-zA-Z0-9_-]{0,36}$/.test(n));
      return {fields:[...new Set(fields)].slice(0,12),dates:[...new Set(txt.match(/2026[.\/-]12[.\/-]\d{2}/g)||[])].slice(0,8),empty:/조회된 (데이터|자료)가 없습니다|검색결과가 없습니다|조회 결과가 없습니다/.test(txt)};
    });
    result+=' publicSearch='+JSON.stringify(info);
  }
  if(['www.hkexnews.hk','asia.tools.euroland.com'].includes(new URL(url).hostname)){
    const links=await page.locator('a[href]').evaluateAll(as=>as.filter(a=>/KX-826|LUNBOTINIB|D-2570|INVENTISBIO/i.test(a.innerText)).map(a=>a.href).filter(h=>/^https:\/\/(?:www1?\.hkexnews\.hk|asia\.tools\.euroland\.com)\/[a-z0-9_./-]+\.pdf$/i.test(h)).slice(0,5)).catch(()=>[]);
    result+=' links='+links.join(',');
  }
  if(['careers.teoxane.com','biotechne.wd5.myworkdayjobs.com','www.uu.nl','werkenbij.amsterdamumc.org','careers.abbvie.com','careers.loreal.com','job-boards.greenhouse.io','arrowheadpharma.com','www.pfizer.com','pfizer.wd1.myworkdayjobs.com','madrigalpharma.wd501.myworkdayjobs.com'].includes(new URL(url).hostname)){
    let job=new URL(url).pathname.match(/\/about\/careers\/job\/(\d{7})$/)?.[1] || new URL(url).pathname.match(/_(JR_?\d{6}|\d{7})(?:-\d+)?$/)?.[1] || new URL(url).pathname.match(/\/(\d{10,13})\/?$/)?.[1];
    const body=await page.locator('body').innerText({timeout:2000}).catch(()=>'');
    const ref=body.match(/(?:reference number|job id|numéro de référence|número de referência|número de referencia)\s*:?\s*(\d{5,9})/i)?.[1];
    const date=body.match(/\b\d{1,2} [A-Za-zÀ-ÿ]{3,10} 2026\b/)?.[0];
    if(date)result+=' date='+date;
    const posting=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(node=>{
      try {const d=JSON.parse(node.textContent);return [d].flat().flatMap(o=>o['@graph']||[o]).filter(o=>o?.['@type']==='JobPosting').map(o=>o.datePosted)}catch{return []}
    })).catch(()=>[]);
    for(const s of posting)if(typeof s==='string'&&/^20\d\d-\d\d-\d\d(?:T[0-9:+.Z-]+)?$/.test(s))result+=' datePosted='+s;
    if(ref)result+=' ref='+ref;
    if (['www.uu.nl','werkenbij.amsterdamumc.org','careers.abbvie.com'].includes(new URL(url).hostname)) {
      const code=body.match(/Job ID:\s*(R\d{7,10})/i)?.[1];
      const slug=new URL(url).pathname.split('/').filter(Boolean).pop();
      job=code || (slug?.length>24 ? slug : null);
      if(code)result+=' id='+code;
    }
    if(job)try{
      const reports=JSON.parse(readFileSync('public/data/index.json','utf8')).reports;
      let checked=0, matches=[];
      for(const {file} of reports){
        if(!/^\d{4}-\d\d-\d\d-(AM|PM)\.json$/.test(file))continue;
        const data=JSON.parse(readFileSync('public/data/'+file,'utf8'));
        checked++;
        if(data.items.some(t=>t.section==='social'&&(
          JSON.stringify(t).includes(job)||t.sources?.some(s=>s.url===url)||(new URL(url).hostname==='careers.loreal.com'&&ref&&/loreal\.com/i.test(JSON.stringify(t))&&JSON.stringify(t).split(/\D+/).includes(ref)))))matches.push(file.slice(0,-5));
      }
      result+=' reports='+checked+' first='+(matches.sort()[0]||'none');
    }catch{result+=' archive=incomplete'}
  }
  if(['altimmune.applicantpro.com','recruiting.ultipro.com'].includes(new URL(url).hostname)&&result.startsWith('matched ')){
    const txt=await page.locator('body').innerText();
    const count=txt.match(/Number of Jobs:\s*(\d+)/i)?.[1];
    const dates=txt.match(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, 2026/g)||[];
    result+=' count='+(count||'unknown')+' dates='+JSON.stringify(dates.slice(0,30));
  }
  if(/^https:\/\/t\.me\/s\/(olix_official|dndpharmatech)$/.test(url)&&result.startsWith('matched ')){
    const posts=await page.locator('[data-post]').evaluateAll((nodes,terms)=>nodes.map(node=>{const key=node.getAttribute('data-post');const stamp=node.querySelector('time[datetime]')?.getAttribute('datetime');const body=node.innerText.normalize('NFKC').replace(/\s/g,'').toLowerCase();return /^(olix_official|dndpharmatech)\/\d+$/.test(key)&&/^20\d\d-\d\d-\d\dT[0-9:+.Z-]+$/.test(stamp)&&terms.every(t=>body.includes(t.normalize('NFKC').replace(/\s/g,'').toLowerCase()))?key+'@'+stamp:null}).filter(Boolean).slice(-5),terms);
    result=posts.length?result+' datedPosts='+posts.join(','):'no dated post match';
  }
  console.log('::notice::'+id+' '+result+' '+new Date().toISOString());
  await page.close();
 }
}finally{await browser.close()}
