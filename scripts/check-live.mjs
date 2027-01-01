import { chromium } from 'playwright';
import fs from 'node:fs';
const data = name => JSON.parse(fs.readFileSync('public/data/'+name));
const base = 'https://freefromsalary.github.io/global-bio-research-center/';
const reports = data('index.json').reports.slice(0,12).map(r=>data(r.file));
const browser = await chromium.launch({channel:'chrome', headless:true});
try {
 const page = await browser.newPage({timezoneId:'Asia/Seoul'});
 await page.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
 await page.goto(base,{waitUntil:'networkidle'});
 const set = async (id,value)=>page.locator('#'+id).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}))},value);
 for (const section of ['news','clinical','social','keyword']) {
   const kw=section==='keyword';
   const items=kw?data('keyword-research.json').items:reports.flatMap(r=>r.items).filter(i=>i.section===section);
   const candidates=items.filter(i=>i.editorial_review?.status==='reviewed' && i.report_date && i.slot && i.title).sort((a,b)=>(b.report_date+b.slot).localeCompare(a.report_date+a.slot));
   const changed = candidates.filter(i=>reports.some(r=>r.updated_at===reports.map(x=>x.updated_at).sort().at(-1)&&r.items.includes(i)));
   const samples=changed.length?changed.slice(0,6):candidates.slice(0,1);
   // A delayed discovery may belong to an older report date.
   if (kw && candidates.length) {
     const foundAt = i => Date.parse(i.collected_at) || 0;
     const latest = candidates.reduce((a,b)=>foundAt(b)>foundAt(a)?b:a);
     if (!samples.includes(latest)) samples.push(latest);
   }
   if (!samples.length) { console.log('No reviewed sample',section);continue; }
   for(const item of samples){
   if(kw){
     await page.goto(base+'keywords.html',{waitUntil:'networkidle'});
     await set('keywordPeriod','day');await set('keywordDate',item.report_date);await set('keywordSlot',item.slot);
   }else{
     await set('date',item.report_date);await page.locator('[data-slot="'+item.slot+'"]').click();
     await page.locator('[data-section="'+section+'"]').click();
   }
   const cards=page.locator(kw?'#keywordCards':'#cards');
   await cards.getByText(item.title,{exact:false}).first().waitFor({state:'visible',timeout:18000});
   console.log('Visible',section,item.report_date,item.slot,item.id);
   }
 }
} finally { await browser.close(); }
