const fs=require('fs');const {JSDOM}=require('jsdom');
const HTML=fs.readFileSync('index.html','utf8');
(async()=>{
const w=new JSDOM(HTML,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
 beforeParse(x){x.navigator.clipboard={writeText:async()=>{}};x.prompt=()=>"Jewellery + Standard";x.confirm=()=>true;x.scrollTo=()=>{};
   let n=0; x.URL.createObjectURL=(b)=>{x.__blobs=x.__blobs||{};const u='blob:'+ (n++);x.__blobs[u]=b;return u;};
   x.URL.revokeObjectURL=()=>{};}}).window;
const d=w.document;
d.querySelector('#btnFill').click();
// add two more clients with varied data
w.eval(`
 db.clients.unshift(Object.assign(JSON.parse(JSON.stringify(state)),{id:'cB',client:Object.assign({},state.client,{name:'Asha Kulkarni',biz:'Sai Clinic',bizType:'Clinic / Doctor / Hospital',city:'Pune, Maharashtra',phone:'919000000002'}),status:'amc',
   money:{priceOverride:'₹39,999',advancePaid:'20000',balancePaid:'19999',invoiceNo:'SW-2026-002',invoiceDate:'2026-09-01'},pkgId:'premium',
   dates:{demoSent:'2026-08-01',launched:'2026-08-20',domainExpiry:'2026-10-02',amcDue:'2026-09-25',nextFollowUp:''},qc:{}}));
 db.clients.unshift(Object.assign(JSON.parse(JSON.stringify(state)),{id:'cC',client:Object.assign({},state.client,{name:'Vikas Rao',biz:'Rao Gym',bizType:'Gym / Fitness studio',city:'Kolhapur',phone:'919000000003'}),status:'lost',
   money:{priceOverride:'',advancePaid:'',balancePaid:''},pkgId:'basic',dates:{},qc:{}}));
 db.clients[2].qc={'Content::0':true,'Links & leads::1':true,'Mobile (test on a real phone)::0':true};
 db.settings.gstin='27ABCDE1234F1Z5'; db.settings.gstRate=18;
 save(); render();
`);
const blob=w.eval('buildWorkbook()');
const buf=Buffer.from(await blob.arrayBuffer());
fs.writeFileSync('/tmp/test.xlsx',buf);
console.log('xlsx bytes:',buf.length,'| mime:',blob.type.slice(0,50));
// also exercise the real download path
w.eval('document.querySelector("#xBizGrid [data-x=\'Excel workbook (.xlsx)\']").click()');
console.log('download click produced blob:', Object.keys(w.__blobs||{}).length>0);
w.eval('document.querySelector("#xTplGrid #xSaveTpl").click()');
w.eval('document.querySelector("[data-tpl-exp=\'0\']").click()');
const tb=w.__blobs[Object.keys(w.__blobs)[1]];
fs.writeFileSync('/tmp/test-template.json', Buffer.from(await tb.arrayBuffer()));
console.log('template file bytes:', (await tb.arrayBuffer()).byteLength);
})().catch(e=>{console.error('ERR',e);process.exit(1);});
