import test from 'node:test';import assert from 'node:assert/strict';import {initial,respond,classify,extractEvents,default as worker} from './worker.mjs';
const examples=[
 ['үнэ хэд вэ','PLANS'],['sariin tulbur hed ve','PLANS'],['бизнес багц хэд вэ','BUSINESS'],['Pro хэдтэй вэ','PRO'],['unegui yu','FREE'],['50% хямдрал','DISCOUNT'],
 ['манай цэсээр демо бэлдэх үү','DEMO'],['Жишээ цэс үзэх','EXAMPLE'],['QR яаж ажилладаг вэ','QR'],['sheree nemeh','QR'],
 ['QPay холбох уу','PAYMENT'],['касс, гал тогоо','POS'],['зураг нэмэх','EDIT'],['burtguuleh','SETUP'],['sain baina uu','MENU'],
 ['ажилтантай ярих','HUMAN'],['нууцлал','PRIVACY'],['өнөөдөр цаг агаар ямар вэ','UNKNOWN']];
for(const [text,intent] of examples)test(text,()=>assert.equal(respond({text}).intent,intent));
test('pricing truth and limits',()=>{const r=respond({text:'үнэ хэд вэ'});for(const x of ['19,900','49,900','9,950','24,950','10 хоол','10 уух','5 амттан','үлдсэн эрх'])assert.ok(r.text.includes(x));});
test('context on price',()=>{let x=respond({text:'Pro'});let y=respond({text:'хэд вэ?',},x.state);assert.equal(y.intent,'PRO');});
test('demo flow without retaining personal text',()=>{let r=respond({text:'демо'});assert.equal(r.state.step,'business');r=respond({text:'Жишээ кафе'},r.state);assert.equal(r.state.step,'tables');assert.ok(!JSON.stringify(r.state).includes('Жишээ кафе'));r=respond({text:'12 sheree'},r.state);assert.equal(r.state.step,'menu');r=respond({attachment:true},r.state);assert.equal(r.intent,'demo_attachment');assert.equal(r.state.step,'idle');assert.ok(!r.text.includes('захиалга баталгаажлаа'));});
test('invalid table input retains flow',()=>{let r=respond({text:'демо'});r=respond({text:'Жишээ кафе'},r.state);r=respond({text:'0'},r.state);assert.equal(r.state.step,'tables');});
test('skip flow',()=>{let r=respond({text:'демо'});r=respond({text:'Demo Cafe'},r.state);/* "Demo Cafe" may be interpreted as intent, use another name */if(r.state.step!=='tables')r=respond({text:'Жишээ кафе'},r.state);r=respond({payload:'SKIP'},r.state);assert.equal(r.state.step,'menu');r=respond({payload:'SKIP'},r.state);assert.equal(r.state.step,'idle');});
test('handoff pauses and resumes without promising notification',()=>{let r=respond({text:'ажилтантай ярих'});assert.equal(r.state.paused,true);assert.equal(respond({text:'үнэ хэд вэ'},r.state).text,'');assert.equal(respond({text:'БОТ'},r.state).state.paused,false);});
test('payment does not claim live QPay',()=>assert.match(respond({text:'QPay'}).text,/тусдаа мерчант/));
const page='1463751343496568',now=Date.now();
function event(o={}){return {sender:{id:'123456789'},recipient:{id:page},timestamp:now,message:{mid:'test-1',text:'үнэ'},...o}}
function wrap(e,id=page){return {object:'page',entry:[{id,messaging:[e]}]}}
test('accept only valid incoming QR Page event',()=>assert.equal(extractEvents(wrap(event()),now).length,1));
test('foreign page and echo rejected',()=>{assert.equal(extractEvents(wrap(event(),'111222333'),now).length,0);assert.equal(extractEvents(wrap(event({message:{mid:'x',is_echo:true}})),now).length,0);});
test('expired and future event rejected',()=>{assert.equal(extractEvents(wrap(event({timestamp:now-25*3600000})),now).length,0);assert.equal(extractEvents(wrap(event({timestamp:now+600000})),now).length,0)});
test('attachment URL not forwarded',()=>{const a=extractEvents(wrap(event({message:{mid:'a',attachments:[{payload:{url:'private-url'}}]}})),now)[0];assert.equal(a.attachment,true);assert.ok(!JSON.stringify(a).includes('private-url'));});
test('health defaults off',async()=>{const r=await worker.fetch(new Request('https://example.com/health'),{},{});assert.equal((await r.json()).enabled,false);});
test('verify token correct and incorrect',async()=>{let env={VERIFY_TOKEN:'test-token'};let r=await worker.fetch(new Request('https://example.com/webhook?hub.mode=subscribe&hub.verify_token=test-token&hub.challenge=42'),env,{});assert.equal(await r.text(),'42');r=await worker.fetch(new Request('https://example.com/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=42'),env,{});assert.equal(r.status,403);});
test('unsigned webhook rejected',async()=>{let r=await worker.fetch(new Request('https://example.com/webhook',{method:'POST',body:'{}'}),{META_APP_SECRET:'fake'},{waitUntil(){throw Error('no send')}});assert.equal(r.status,403);});
test('signed webhook disabled: no send',async()=>{const raw=new TextEncoder().encode(JSON.stringify(wrap(event()))),secret='test-secret';const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);const sig=Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,raw)),b=>b.toString(16).padStart(2,'0')).join('');let r=await worker.fetch(new Request('https://example.com/webhook',{method:'POST',headers:{'x-hub-signature-256':'sha256='+sig},body:raw}),{META_APP_SECRET:secret,BOT_ENABLED:'false'},{waitUntil(){throw Error('no send')}});assert.equal(await r.text(),'EVENT_RECEIVED');});
import {aiFallback} from './worker.mjs';
test('AI disabled by default and input not sent',async()=>{let event={text:'өөр асуулт'},st=initial(),base=respond(event,st);const env={AI:{run(){throw Error('must not call')}}};assert.equal(await aiFallback(env,event,st,base),base);});
test('model decision constrained to verified source',async()=>{let event={text:'шинэ сонин асуулт'},st=initial(),base=respond(event,st);const env={AI_ENABLED:'true',AI_FREE_PLAN_CONFIRMED:'true',AI_MODEL:'fake',AI:{run(){return {response:'PLANS'}}}};const r=await aiFallback(env,event,st,base);assert.equal(r.intent,'PLANS');assert.match(r.text,/19,900/);});
test('model cannot make free-form claims',async()=>{let event={text:'шинэ сонин асуулт'},st=initial(),base=respond(event,st);const env={AI_ENABLED:'true',AI_FREE_PLAN_CONFIRMED:'true',AI_MODEL:'fake',AI:{run(){return {response:'Payment confirmed. Send money.'}}}};assert.equal(await aiFallback(env,event,st,base),base);});

test('feedback overrides keyword price and pauses for owner',()=>{const r=respond({text:'Үнийн талаар санал хүсэлт байна'});assert.equal(r.intent,'REVIEW');assert.equal(r.state.paused,true);assert.equal(respond({text:'pro хэд вэ'},r.state).text,'');});
test('unknown waits for owner without promising an answer',()=>{const r=respond({text:'өөр асуулт байна'});assert.equal(r.intent,'UNKNOWN');assert.equal(r.state.paused,true);assert.match(r.text,/ажилтан нягталж/);});
test('feedback interrupts demo and pauses',()=>{const st=respond({text:'демо'}).state;assert.equal(respond({text:'гомдол байна'},st).state.paused,true);});
test('owner approval prevents model from auto-routing unknown',async()=>{const e={text:'шинэ сонин асуулт'},st=initial(),base=respond(e,st);const env={OWNER_APPROVAL_REQUIRED:'true',AI_ENABLED:'true',AI_FREE_PLAN_CONFIRMED:'true',AI_MODEL:'fake',AI:{run(){throw Error('must not call')}}};assert.equal(await aiFallback(env,e,st,base),base);});

import {filterTestEvents} from './worker.mjs';
test('owner-only trial rejects ordinary conversations',()=>{const a=[{text:'үнэ',id:'n'},{text:'QRTEST-1234567890 Pro хэд вэ',id:'y',payload:'PLANS'}];const r=filterTestEvents(a,{TEST_ONLY:'true',TEST_PREFIX:'QRTEST-1234567890'});assert.equal(r.length,1);assert.equal(r[0].text,'Pro хэд вэ');assert.equal(r[0].payload,'');});
test('trial without secret fails closed',()=>assert.deepEqual(filterTestEvents([{text:'үнэ'}],{TEST_ONLY:'true'}),[]));
