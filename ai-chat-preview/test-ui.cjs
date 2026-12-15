const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
for(const [w,h] of [[360,800],[768,1024],[1440,900]]){
 const page=await browser.newPage({viewport:{width:w,height:h}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765');
 await page.getByRole('button',{name:'Үйлчилгээний багцууд'}).click();
 await page.getByText('STARTER — 1,800,000₮',{exact:false}).waitFor();
 await page.getByRole('button',{name:'Mina · Luxwood',exact:false}).click();
 await page.getByRole('button',{name:'Одоогийн үнэ'}).click();
 await page.getByText('Одоогийн үнэ, үлдэгдэл, санхүүжилт',{exact:false}).waitFor();
 await page.getByRole('button',{name:'Байршил хаана вэ?'}).click();
 await page.getByText('Эх мэдээллээр Miners Villa',{exact:false}).waitFor();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);
 if(w===1440)await page.screenshot({path:'/tmp/jaybee-ai-desktop.png',fullPage:true});
 if(w===360)await page.screenshot({path:'/tmp/jaybee-ai-mobile.png',fullPage:true});
 await page.close();console.log(w+'×'+h+' PASS: both bots, price guard, layout, no JS errors');
}
await browser.close()})().catch(e=>{console.error(e);process.exit(1)});
