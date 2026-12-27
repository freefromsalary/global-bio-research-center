import { chromium } from 'playwright';
import {readFileSync} from 'node:fs';
const checks=JSON.parse(readFileSync('review/official.json'));
const hosts=new Set(["madrigalpharma.wd501.myworkdayjobs.com","careers.gene.com","careers.loreal.com","roche.wd3.myworkdayjobs.com","www.mhlw.go.jp","investor.lilly.com","www.tga.gov.au","data.epo.org","www.kipris.or.kr","register.epo.org","investors.gilead.com","www.anzctr.org.au","anzctr.org.au","clinicaltrials.gov","pubmed.ncbi.nlm.nih.gov","kind.krx.co.kr","ddpharmatech.com","careers.regeneron.com","www.novonordisk.com","www.ddpharmatech.com","news.abbvie.com","ir.madrigalpharma.com",'www.oakhillbio.com','jobs.boehringer-ingelheim.com','www.chugai-pharm.co.jp','www.rohto.co.jp','www.globenewswire.com']);
const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
try {
 for(const {id,url,terms} of checks.slice(0,8)){
  if(!/^[a-zA-Z0-9-]+$/.test(id)||!hosts.has(new URL(url).host)||!url.startsWith('https://')||!terms.length) throw Error('Invalid review case');
  const page=await browser.newPage({serviceWorkers:'block'});
  await page.route('**/*',route=>{
   const req=route.request(),u=new URL(req.url());
   return u.protocol==='https:'&&u.host===new URL(url).host&&req.method()==='GET'&&['document','stylesheet','script','xhr','fetch'].includes(req.resourceType())?route.continue():route.abort();
  });
  let result='unavailable';
  try{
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
    if(new URL(url).hostname==='data.epo.org'){
      const text=await page.locator('body').innerText();
      const filing=text.match(/(?:\(21\)|Application number)\D{0,60}((?:\d[ ]*){8}\.\d)/i);
      const publication=text.match(/(?:\(43\)|Date of publication)\D{0,80}(\d{2}\.\d{2}\.\d{4})/i);
      if(filing) result+=' filing='+filing[1].replace(/ /g,'');
      if(publication) result+=' published='+publication[1];
    }
   }
  }catch(e){if(result==='unavailable')result=e.name==='TimeoutError'?'timeout':'navigation failed'}
  console.log('::notice::'+id+' '+result+' '+new Date().toISOString());
  await page.close();
 }
}finally{await browser.close()}
