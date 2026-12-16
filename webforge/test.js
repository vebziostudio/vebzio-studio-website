const fs=require('fs');const {JSDOM}=require('jsdom');
const HTML=fs.readFileSync('/home/user/webforge/index.html','utf8');
const out=[]; let errs=[];
const ok=(n,c,x='')=>out.push((c?'PASS':'FAIL')+'  '+n+(x?'  ['+x+']':''));

function boot(seed){
  const dom=new JSDOM(HTML,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
    beforeParse(w){
      w.navigator.clipboard={writeText:async()=>{}};
      w.prompt=()=>seed&&seed.prompt!==undefined?seed.prompt:"Test Template";
      w.confirm=()=>seed&&seed.confirm!==undefined?seed.confirm:true;
      w.alert=()=>{};
      w.scrollTo=()=>{};
      if(seed&&seed.ls) for(const k in seed.ls) w.localStorage.setItem(k,seed.ls[k]);
      w.addEventListener('error',e=>errs.push(e.message));
    }});
  return dom.window;
}

// ---------- 1. cold boot ----------
let w=boot(); let d=w.document;
ok('nav has 16 tabs', d.querySelectorAll('#nav .tab').length===16, d.querySelectorAll('#nav .tab').length+'');
ok('cold boot creates 1 client', d.querySelectorAll('#clientPicker option').length===1);
ok('business types populated', d.querySelectorAll('#bizType option').length===w.eval('BIZ_TYPES.length'), w.eval('BIZ_TYPES.length')+'');
ok('14 palettes', d.querySelectorAll('#paletteRow .swatch').length===14);
ok('3 package cards', d.querySelectorAll('#pkgWrap .pkg').length===3);
ok('empty prompt renders', d.querySelector('#outBox').textContent.includes('# ROLE'));

// ---------- 2. example client + prompt ----------
d.querySelector('#btnFill').click();
let box=d.querySelector('#outBox').textContent;
['Shivneri Jewellers','919876543210','Since 1989 (35+ years)','--color-primary:   #0E1116',
 'gold / mustard','Package: Business Growth','Write ALL content in BOTH Marathi and English',
 'wa.me/919876543210','LocalBusiness','PLAN.md','HANDOVER.md','NO lorem ipsum',
 'demo.shreewebstudio.com/shivneri-jewellers','# INDUSTRY PLAYBOOK FOR THIS BUSINESS TYPE',
 'best jeweller in Kolhapur','Project slug / folder name / deploy name: shivneri-jewellers'
].forEach(s=>ok('prompt: "'+s.slice(0,34)+'"', box.includes(s)));
const taLines=d.querySelector('#pkgWrap .pkg.sel textarea').value.split("\n").filter(x=>x.trim()).length;
const injected=(box.match(/^   - .+$/gm)||[]).length;
ok('every package line injected', injected===taLines, injected+' vs '+taLines);
ok('no undefined/NaN in prompt', !box.includes('undefined') && !box.includes('NaN'));

// ---------- 3. business intelligence ----------
const intelTxt=d.querySelector('#intelBody').textContent;
ok('intel: jewellery sections', intelTxt.includes('Live rate card table'));
ok('intel: local SEO keyword with city', intelTxt.includes('best jeweller in Kolhapur'));
ok('intel: FAQs', intelTxt.includes('Are your ornaments BIS hallmarked?'));
const beforeSvc=w.eval('state.biz.services').length;
d.querySelector('[data-ins="services"]').click();
ok('insert intel appends to services', w.eval('state.biz.services').length>beforeSvc);
ok('insert intel kept original text', w.eval('state.biz.services').includes('Bridal sets on order'));

// ---------- 4. multi-client CRUD ----------
d.querySelector('#btnNewClient').click();
ok('new client added', d.querySelectorAll('#clientPicker option').length===2);
ok('new client is active & blank', d.querySelector('[data-k="client.name"]').value==='');
d.querySelector('#btnDupClient').click();
ok('duplicate adds 3rd', d.querySelectorAll('#clientPicker option').length===3);
ok('duplicate resets money', w.eval('Number(state.money.advancePaid)')===0);
ok('duplicate resets QC', w.eval('Object.keys(state.qc).length')===0);
ok('table lists 3 rows', d.querySelectorAll('#clientTable tbody tr').length===3);
d.querySelector('#btnDelClient').click();
ok('delete removes client', d.querySelectorAll('#clientPicker option').length===2);
// switch back to the example client
const exId=w.eval('db.clients.find(c=>c.client.biz==="Shivneri Jewellers").id');
w.eval('switchClient("'+exId+'")');
ok('switch client restores data', d.querySelector('[data-k="client.biz"]').value==='Shivneri Jewellers');

// ---------- 5. invoice maths ----------
d.querySelector('#nav .tab[data-goto="invoice"]').click();
const inv=d.querySelector('#invBox').textContent;
ok('invoice: TAX INVOICE when GSTIN set', inv.includes('TAX INVOICE'));
ok('invoice: GSTIN shown', inv.includes('27ABCDE1234F1Z5'));
ok('invoice: taxable 12,999.00', inv.includes('12,999.00'));
ok('invoice: CGST 1,169.91 (12999*18%/2)', inv.includes('1,169.91'));
ok('invoice: total 15,338.82', inv.includes('15,338.82'));
ok('invoice: amount in words', inv.includes('Fifteen Thousand Three Hundred Thirty Eight'));
ok('invoice: SAC code', inv.includes('998314'));
ok('invoice: balance due 5,338.82', inv.includes('5,338.82'), '15338.82 - 10000 paid');
// unregistered path
w.eval('db.settings.gstin=""'); w.eval('renderInv()');
const inv2=d.querySelector('#invBox').textContent;
ok('invoice: BILL OF SUPPLY when unregistered', inv2.includes('BILL OF SUPPLY'));
ok('invoice: no GST charged', inv2.includes('Not applicable (unregistered)') && !inv2.includes('CGST'));
w.eval('db.settings.gstin="27ABCDE1234F1Z5"'); w.eval('renderInv()');
// invoice number
d.querySelector('#btnInvNo').click();
const no=d.querySelector('[data-m="invoiceNo"]').value;
ok('invoice number assigned', /^SW-\d{4}-\d{3}$/.test(no), no);
ok('invoice seq incremented', w.eval('db.seq')===2, w.eval('db.seq')+'');
// receipt
d.querySelector('[data-doc="receipt"]').click();
const rec=d.querySelector('#invBox').textContent;
ok('receipt: advance 10,000.00', rec.includes('10,000.00'));
ok('receipt: balance 2,999.00', rec.includes('2,999.00'));
ok('receipt: in words', rec.includes('Ten Thousand Rupees only'));

// ---------- 6. WhatsApp ----------
d.querySelector('#nav .tab[data-goto="whatsapp"]').click();
ok('wa: 8 message cards', d.querySelectorAll('#waList .msg').length===8, d.querySelectorAll('#waList .msg').length+'');
const waTxt=d.querySelector('#waList').textContent;
ok('wa: tokens replaced (name)', waTxt.includes('Rohit ji'));
ok('wa: tokens replaced (demo link)', waTxt.includes('demo.shreewebstudio.com/shivneri-jewellers'));
ok('wa: tokens replaced (price)', waTxt.includes('₹12,999'));
ok('wa: advance computed (50% of 12,999 = 6,499.50 → 6,500)', waTxt.includes('₹6,500'));
ok('wa: no unreplaced token', !/\{\w+\}/.test(waTxt), (waTxt.match(/\{\w+\}/g)||[]).join(','));
const waLinks=[...d.querySelectorAll('#waList a')].map(a=>a.getAttribute('href'));
ok('wa: 8 wa.me links', waLinks.length===8 && waLinks.every(l=>l.startsWith('https://wa.me/919876543210?text=')));
ok('wa: link text is URL-encoded', waLinks[0].includes('%0A') && !waLinks[0].includes(' '));
// language switch
const sel=d.querySelector('#waLang'); sel.value='mr'; sel.dispatchEvent(new w.Event('change',{bubbles:true}));
const mr=d.querySelector('#waList').textContent;
ok('wa: Marathi set renders', mr.includes('नमस्कार') && mr.includes('डेमो'));
ok('wa: Marathi tokens replaced', mr.includes('Rohit') && !/\{\w+\}/.test(mr));
sel.value='hi'; sel.dispatchEvent(new w.Event('change',{bubbles:true}));
ok('wa: Hindi set renders', d.querySelector('#waList').textContent.includes('नमस्ते'));
ok('wa: Hindi has renewal msg', d.querySelector('#waList').textContent.includes('रिन्यू'));
sel.value='en'; sel.dispatchEvent(new w.Event('change',{bubbles:true}));

// ---------- 7. QC checklist ----------
d.querySelector('#nav .tab[data-goto="qc"]').click();
const qcBoxes=d.querySelectorAll('#qcBody input[type=checkbox]');
ok('qc: 40 tickable items', qcBoxes.length===40, qcBoxes.length+'');
ok('qc: starts at 0%', d.querySelector('#qcPct').textContent==='0%');
qcBoxes[0].checked=true; qcBoxes[0].dispatchEvent(new w.Event('input',{bubbles:true}));
ok('qc: tick updates progress', d.querySelector('#qcPct').textContent==='3%', d.querySelector('#qcPct').textContent);
ok('qc: tick persisted to client', w.eval('Object.keys(state.qc).length')===1);
ok('qc: strike-through applied', d.querySelector('#qcBody .qcitem.done')!==null);

// ---------- 8. renewals + dashboard ----------
d.querySelector('#nav .tab[data-goto="clients"]').click();
const near=new Date(Date.now()+20*86400000).toISOString().slice(0,10);
w.eval('state.dates.domainExpiry="'+near+'"; renderRenewals();');
const ren=d.querySelector('#renewalList').textContent;
ok('renewals: AMC due listed', ren.includes('AMC renewal'));
ok('renewals: domain expiry listed', ren.includes('Domain expiry'));
w.eval('state.dates.domainExpiry=new Date(Date.now()+355*86400000).toISOString().slice(0,10); renderRenewals();');
ok('renewals: far-off dates hidden (>45d)', !d.querySelector('#renewalList').textContent.includes('Domain expiry'));
w.eval('state.dates.domainExpiry="'+near+'"; renderRenewals();');
ok('renewals: follow-up listed', ren.includes('Follow-up'));
ok('renewals: days shown', /\d+ days/.test(ren));
ok('dashboard: 8 stat cards', d.querySelectorAll('#statCards .stat').length===8, d.querySelectorAll('#statCards .stat').length+'');
ok('dashboard: money received shown', d.querySelector('#statCards').textContent.includes('10,000'));
// overdue detection
w.eval('state.dates.domainExpiry="2020-01-01"; renderRenewals();');
ok('renewals: overdue flagged', d.querySelector('#renewalList').textContent.includes('OVERDUE'));
w.eval('switchClient("'+exId+'")');

// ---------- 9. other documents ----------
d.querySelector('#nav .tab[data-goto="output"]').click();
[['refine','ROUND 2 — REVISION REQUEST'],['handover','CLIENT HANDOVER SHEET'],
 ['proposal','WEBSITE PROPOSAL'],['objections','OBJECTION REPLIES'],['content','CONTENT CHECKLIST']
].forEach(([k,marker])=>{
  d.querySelector('[data-out="'+k+'"]').click();
  const t=d.querySelector('#outBox').textContent;
  ok('doc '+k+' renders', t.includes(marker));
  ok('doc '+k+' no undefined/NaN', !t.includes('undefined') && !t.includes('NaN'));
});
d.querySelector('[data-out="refine"]').click();
ok('refine: input box visible', d.querySelector('#refineWrap').style.display==='block');
const ri=d.querySelector('#refineInput'); ri.value='1. Make hero full height'; ri.dispatchEvent(new w.Event('input',{bubbles:true}));
ok('refine: changes injected', d.querySelector('#outBox').textContent.includes('Make hero full height'));
ok('refine: guard rails present', d.querySelector('#outBox').textContent.includes('Change ONLY what is listed above'));
d.querySelector('[data-out="content"]').click();
ok('content checklist: industry photos', d.querySelector('#outBox').textContent.includes('Bridal sets on velvet trays'));
d.querySelector('[data-out="objections"]').click();
ok('objections: uses real price', d.querySelector('#outBox').textContent.includes('₹12,999'));
ok('objections: uses his own words', d.querySelector('#outBox').textContent.includes('Most customers come from Google Maps'));
d.querySelector('[data-out="proposal"]').click();
ok('proposal: lists other packages', d.querySelector('#outBox').textContent.includes('Starter Presence') && d.querySelector('#outBox').textContent.includes('Premium Digital Presence'));

// ---------- 10. templates, csv, portfolio ----------
d.querySelector('#nav .tab[data-goto="clients"]').click();
d.querySelector('#btnSaveTemplate').click();
ok('template saved', w.eval('db.templates.length')===1, w.eval('JSON.stringify(db.templates[0]&&db.templates[0].name)'));
d.querySelector('#btnApplyTemplate').click();
ok('template applied without error', w.eval('state.pkgId')==='standard');
const csv=w.eval('toCSV()');
ok('csv: header row', csv.split('\r\n')[0].includes('"Demo link"'));
ok('csv: client row', csv.includes('"Shivneri Jewellers"'));
ok('csv: rows = clients+1', csv.split('\r\n').length===w.eval('db.clients.length')+1, csv.split('\r\n').length+'');
const port=w.eval('buildPortfolioHTML()');
ok('portfolio: valid html doc', port.startsWith('<!DOCTYPE html>') && port.includes('</html>'));
ok('portfolio: lists live project', port.includes('Shivneri Jewellers'));
ok('portfolio: links to demo', port.includes('demo.shreewebstudio.com/shivneri-jewellers'));
ok('portfolio: uses brand colours', port.includes('#0E1116'));

// ---------- 11. persistence + reload ----------
const saved=w.localStorage.getItem('webforge.v2');
ok('persisted to localStorage', saved && saved.includes('Shivneri Jewellers'));
const w2=boot({ls:{'webforge.v2':saved}}); const d2=w2.document;
ok('reload: clients restored', d2.querySelectorAll('#clientPicker option').length===w.eval('db.clients.length'));
ok('reload: active client restored', d2.querySelector('[data-k="client.biz"]').value==='Shivneri Jewellers');
ok('reload: QC ticks restored', w2.eval('Object.keys(state.qc).length')===1);
ok('reload: invoice seq restored', w2.eval('db.seq')===2);
ok('reload: package edits kept', w2.eval('db.packages.length')===3);

// ---------- 12. v1 migration ----------
const v1=JSON.stringify({client:{name:'Old Guy',biz:'Old Shop',bizType:'Salon / Spa / Barber'},
  biz:{services:'Haircut'},design:{primary:'#3B2A3F'},terms:{},tech:{},
  pkgs:[{id:'premium',name:'P',price:'₹1',time:'1d',pages:'1',selected:true,features:'x'}]});
const w3=boot({ls:{'webforge.v1':v1}}); const d3=w3.document;
ok('v1 migration: client imported', w3.eval('db.clients.length')===1 && w3.eval('state.client.biz')==='Old Shop');
ok('v1 migration: selected package mapped', w3.eval('state.pkgId')==='premium', w3.eval('state.pkgId'));
ok('v1 migration: renders', d3.querySelector('#outBox').textContent.includes('Old Shop'));

// ---------- 13. guide ----------
d3.querySelector('#nav .tab[data-goto="guide"]').click();
const g=d3.querySelector('#guideBody').innerHTML;
ok('guide: 11 parts (0 + A–J)', (g.match(/<h2>/g)||[]).length===11, (g.match(/<h2>/g)||[]).length+'');
ok('guide: Part J deploy-my-agency present', g.includes('Part J') && /Deploy or not/.test(g));
ok('guide: Part J covers free + domain + cPanel', /app\.netlify\.com\/drop/.test(g) && /75\.2\.60\.5/.test(g) && /cPanel/.test(g) && /File Manager/.test(g));
ok('guide: Part J states the tool-hosting data limit', /each browser's storage|empty<\/b> copy|browser.{0,40}storage/i.test(g));
ok('guide: operating system section', g.includes('Your real-time operating system') && g.includes('Antigravity'));
ok('guide: netlify drop', g.includes('app.netlify.com/drop'));
ok('guide: vercel non-commercial', g.includes('non-commercial only'));
ok('guide: business.site dead', g.includes('business.site'));


// ---------- 14. export centre ----------
d3.querySelector('#nav .tab[data-goto="export"]').click();
ok('export tab is tab 16', d3.querySelectorAll('#nav .tab').length===16, d3.querySelectorAll('#nav .tab').length+'');
ok('export: client cards rendered', d3.querySelectorAll('#xClientGrid .xcard').length===12, d3.querySelectorAll('#xClientGrid .xcard').length+'');
ok('export: business cards rendered', d3.querySelectorAll('#xBizGrid .xcard').length===5, d3.querySelectorAll('#xBizGrid .xcard').length+'');
ok('export: shows active client', d3.querySelector('#xClient').textContent.length>0);

// ---------- 15. xlsx is a real OOXML package ----------
const xlsx=w.eval('buildWorkbook()');
ok('xlsx: correct MIME', xlsx.type.includes('spreadsheetml.sheet'));
const sheets=w.eval('[sheetClients(),sheetMoney(),sheetRenewals(),sheetPackages(),sheetQC()].map(s=>s.name).join(",")');
ok('xlsx: 5 sheets defined', sheets==='Clients,Money,Renewals,Packages,QC status', sheets);
ok('xlsx: money totals exclude lost deals', w.eval('sheetMoney().rows[sheetMoney().rows.length-1][0]').includes('excluding lost'));
ok('xlsx: gst math 12999@18% -> 2339.82', w.eval('gstFor(state).tax')===2339.82, w.eval('gstFor(state).tax')+'');
ok('xlsx: xml escaping works', w.eval('xmlEsc("A & B <c>")')==='A &amp; B &lt;c&gt;', w.eval('xmlEsc("A & B <c>")'));
ok('xlsx: xml escapes quotes', w.eval('xmlEsc("say \\"hi\\"")')==='say &quot;hi&quot;');
ok('xlsx: strips control chars', w.eval('xmlEsc("a\\u0001b")')==='ab');
ok('xlsx: col names roll past Z', w.eval('colName(0)+","+colName(25)+","+colName(26)+","+colName(27)')==='A,Z,AA,AB', w.eval('colName(26)+colName(27)'));
ok('xlsx: sheet name sanitised & capped', (()=>{const n=w.eval('sheetName("Bad/[Name]:*?\\\\x")'); return n.length<=31 && !/[\[\]:*?/\\]/.test(n);})(), w.eval('sheetName("Bad/[Name]:*?\\\\x")'));
ok('xlsx: empty sheet name falls back', w.eval('sheetName("")')==='Sheet');

// ---------- 16. template files ----------
d3.querySelector('#xSaveTpl').click();
ok('template: saved via export centre', w3.eval('db.templates.length')>=1, w3.eval('db.templates.length')+'');
ok('template: list table rendered', d3.querySelectorAll('#tplList [data-tpl-apply]').length>=1);
const tf=w3.eval('tplFile(db.templates[0])');
ok('template: file is tagged json', JSON.parse(tf).type==='webforge-template');
ok('template: carries design not personal data', JSON.parse(tf).design && !JSON.parse(tf).client);
// mutate then re-apply the template to prove it round-trips
w3.eval('state.design.primary="#123456"; db.templates[0].design.primary="#FF0000"; applyTemplateObj(db.templates[0]); render();');
ok('template: apply restores saved colour', w3.eval('state.design.primary')==='#FF0000', w3.eval('state.design.primary'));

// ---------- 17. PDF print pipeline ----------
w3.eval('printNow("Test Doc")');
const ph=d3.querySelector('#printHead').innerHTML;
ok('pdf: print header shows doc title', ph.includes('Test Doc'), ph.slice(0,60));
ok('pdf: print header shows ACTIVE client', ph.includes(w3.eval('clientLabel(state)')), w3.eval('clientLabel(state)'));
ok('pdf: header is print-only (hidden on screen)', d3.defaultView.getComputedStyle(d3.querySelector('#printHead')).display==='none');


// ---------- 18. package blueprints (the 3 new briefs) ----------
d.querySelector('#nav .tab[data-goto="output"]').click();
d.querySelector('[data-out="prompt"]').click();
const stdPrompt=d.querySelector('#outBox').textContent;
ok('blueprint: 6 pages listed for Business Growth', (stdPrompt.match(/^## PAGE \d+ —/gm)||[]).length===6, (stdPrompt.match(/^## PAGE \d+ —/gm)||[]).length+' pages');
ok('blueprint: home sections present', stdPrompt.includes('Full-screen hero with parallax background'));
ok('blueprint: interactive list present', stdPrompt.includes('Floating WhatsApp widget'));
ok('blueprint: design system present', stdPrompt.includes('Glassmorphism on cards'));
ok('guardrail: dead unsplash source blocked', stdPrompt.includes('source.unsplash.com') && stdPrompt.includes('shut down in June 2024'));
ok('guardrail: working image services suggested', stdPrompt.includes('picsum.photos') && stdPrompt.includes('loremflickr.com'));
ok('guardrail: PLAN.md still required', stdPrompt.includes('Do not write any website code before PLAN.md exists'));
ok('guardrail: handover still required', stdPrompt.includes('Create HANDOVER.md'));
ok('guardrail: no-lorem rule kept', stdPrompt.includes('NO lorem ipsum'));
ok('structure: single file by default', stdPrompt.includes('ONE self-contained index.html'));
// switch to multi-file
const stEl=d.querySelector('[data-k="tech.structure"]');
stEl.selectedIndex=1; stEl.dispatchEvent(new w.Event('input',{bubbles:true}));
ok('structure: multi-file instruction', d.querySelector('#outBox').textContent.includes('A separate .html file per page'));
stEl.selectedIndex=0; stEl.dispatchEvent(new w.Event('input',{bubbles:true}));
// premium blueprint
d.querySelectorAll('#pkgWrap .pkg')[2].click();
const premPrompt=d.querySelector('#outBox').textContent;
ok('blueprint: 10 pages for Premium', (premPrompt.match(/^## PAGE \d+ —/gm)||[]).length===10, (premPrompt.match(/^## PAGE \d+ —/gm)||[]).length+' pages');
ok('blueprint: booking page spec', premPrompt.includes('4-step') || premPrompt.includes('Step 1 — select a service'));
ok('blueprint: privacy page spec', premPrompt.includes('PRIVACY & TERMS'));
ok('blueprint: premium design system', premPrompt.includes('ultra-premium') || premPrompt.includes('10-step type scale'));
ok('premium: no undefined/NaN', !premPrompt.includes('undefined') && !premPrompt.includes('NaN'));
d.querySelectorAll('#pkgWrap .pkg')[1].click();


// ---------- 19. device sync round-trip ----------
const before=w3.eval('db.clients.length');
const code=w3.eval('(()=>{const c=btoa(unescape(encodeURIComponent(JSON.stringify(db))));return c;})()');
ok('sync: code is a non-empty string', typeof code==='string' && code.length>50, code.length+' chars');
ok('sync: decodes back to same client count', (function(){const j=decodeURIComponent(escape(atob(code)));return JSON.parse(j).clients.length===before;})());
ok('sync: buttons present', !!d3.querySelector('#btnSyncCopy') && !!d3.querySelector('#btnSyncPaste'));
ok('sync: modal hidden by default', d3.querySelector('#syncModal').style.display==='none');
// mobile bottom bar
ok('mobile: bottom copy bar exists', !!d3.querySelector('#mobCopy'));
ok('mobile: bottom bar hidden on desktop', d3.defaultView.getComputedStyle(d3.querySelector('.mob-bar')).display==='none');

// ---------- 20. PWA markers ----------
const rawHtml=require('fs').readFileSync('index.html','utf8');
ok('pwa: manifest linked', rawHtml.includes('manifest.webmanifest'));
ok('pwa: theme-color set', rawHtml.includes('theme-color'));
ok('pwa: apple-touch-icon set', rawHtml.includes('apple-touch-icon'));
ok('pwa: service worker registered (http only)', rawHtml.includes('navigator.serviceWorker.register("sw.js")') && rawHtml.includes('location.protocol!=="file:"'));
ok('pwa: sw.js caches the app shell', require('fs').readFileSync('sw.js','utf8').includes('webforge-v1'));

// ---------- 21. new modules: overview / library / snippets / revisions / AI / UPI ----------
ok('overview: 12 workflow steps rendered', d3.querySelectorAll('#ovGrid .xcard').length===12, d3.querySelectorAll('#ovGrid .xcard').length+'');
ok('overview: step cards link to real pages', (function(){
  const pages=[...d3.querySelectorAll('.page')].map(p=>p.dataset.page);
  return [...d3.querySelectorAll('#ovGrid [data-goto]')].every(b=>pages.includes(b.dataset.goto));
})());
ok('library: prompt cards rendered', d3.querySelectorAll('#libList [data-lib]').length>=14, d3.querySelectorAll('#libList [data-lib]').length+'');
ok('library: every prompt builds clean text', (function(){
  const lib=d3.defaultView.LIB();
  return lib.length>=14 && lib.every(function(i){ const t=i.f(); return typeof t==='string' && t.length>50 && !/undefined|NaN/.test(t); });
})(), d3.defaultView.LIB().length+' prompts');
ok('library: includes AI image prompt entry', (function(){
  return d3.defaultView.LIB().some(function(i){ return /pollinations\.ai/.test(i.f()); });
})());
ok('snippets: 12 code blocks rendered', d3.querySelectorAll('#snipList [data-snip]').length===12, d3.querySelectorAll('#snipList [data-snip]').length+'');
ok('snippets: JSON-LD block is valid JSON', (function(){
  const j=d3.defaultView.SNIP().filter(function(x){return /JSON-LD/.test(x.t);})[0].c;
  const inner=j.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,'');
  try{ const o=JSON.parse(inner); return o['@type']==='LocalBusiness' && !!o.telephone; }catch(e){ return false; }
})());
ok('snippets: WhatsApp float uses client phone', /wa\.me\/\d/.test(d3.defaultView.SNIP()[0].c));
ok('snippets: no stray script-tag breakage', !/<\/script>/.test(require('fs').readFileSync('app.js','utf8').replace(/<\\\/script>/g,'')));
ok('revisions: client name shown', d3.querySelector('#revClient').textContent.length>0);
d3.defaultView.eval("state.terms.revisions='2 rounds included'");
ok('revisions: free rounds parsed from terms', d3.defaultView.freeRounds()===2, d3.defaultView.freeRounds()+'');
ok('revisions: add + log works', (function(){
  const w=d3.defaultView, n=(w.eval('state.revisions')||[]).length;
  w.addRevision();
  return w.eval('state.revisions').length===n+1 && /Test Template/.test(w.eval('state.revisions')[n].note);
})());
ok('revisions: over-round warning appears', (function(){
  const w=d3.defaultView;
  w.eval("state.revisions.push({date:todayISO(),note:'extra one'},{date:todayISO(),note:'extra two'},{date:todayISO(),note:'extra three'});renderRevisions();");
  return /used\s*<\/b> rounds/.test(d3.querySelector('#revList').innerHTML) || /only/.test(d3.querySelector('#revList').textContent);
})());
ok('revisions: change-methods text mentions free rounds', /free revision round/.test(d3.querySelector('#changeMethods').textContent));
ok('ai: image set uses pollinations with no key', (function(){
  const set=d3.defaultView.aiSet('salon');
  return set.length===6 && set.every(function(x){ return /^https:\/\/image\.pollinations\.ai\/prompt\//.test(x.u) && /nologo=true/.test(x.u); });
})());
ok('ai: render produces img tags', (function(){ d3.defaultView.renderAi(d3.defaultView.aiSet('salon')); return d3.querySelectorAll('#aiOut img').length===6; })());
ok('upi: link carries vpa, amount and currency', (function(){
  const w=d3.defaultView; w.eval("db.settings.upiId='agency@upi'");
  const l=w.upiPayLink();
  return /^upi:\/\/pay\?/.test(l) && /pa=agency%40upi/.test(l) && /cu=INR/.test(l) && /am=\d+\.\d\d/.test(l);
})(), d3.defaultView.upiPayLink());
ok('upi: amount equals balance due', (function(){
  const w=d3.defaultView;
  return new RegExp('am='+w.balanceDue().toFixed(2)).test(w.upiPayLink());
})());
ok('upi: QR link wraps the pay link', (function(){
  const w=d3.defaultView;
  return /qrserver\.com/.test(w.upiQrLink()) && decodeURIComponent(w.upiQrLink()).includes('upi://pay');
})());
(function(){
  const nearD=new Date(Date.now()+12*86400000).toISOString().slice(0,10);
  d3.defaultView.eval('state.dates.domainExpiry="'+nearD+'"; state.dates.amcDue="'+nearD+'"; renderRenewals();');
  const links=d3.querySelectorAll('#renewalList a[href^="https://wa.me/"]');
  const pills=d3.querySelectorAll('#renewalList .pill');
  ok('renewals: rows carry a remind link or an add-phone prompt', links.length+pills.length>0, links.length+' links / '+pills.length+' prompts');
  ok('renewals: no broken wa.me link without a phone', [...links].every(a=>/wa\.me\/\d{10,}/.test(a.getAttribute('href'))), links.length?links[0].getAttribute('href').slice(0,40):'none');
})();
ok('syncOutButtons: toggles primary on active output', (function(){
  const w=d3.defaultView; w.eval("currentOut='refine';syncOutButtons();");
  return [...d3.querySelectorAll('[data-out]')].filter(b=>b.classList.contains('primary')).length===1;
})());

// ---------- 22. portal / deploy / email ----------
ok('portal: builds a full HTML document', (function(){
  const h=d3.defaultView.buildPortalHTML();
  return /^<!doctype html>/.test(h) && /<\/html>\s*$/.test(h) && h.length>2500;
})(), d3.defaultView.buildPortalHTML().length+' chars');
ok('portal: carries client data, not placeholders', (function(){
  const h=d3.defaultView.buildPortalHTML();
  return !/undefined|NaN|\[object Object\]/.test(h);
})());
ok('portal: no external CDN dependency (works offline)', (function(){
  const h=d3.defaultView.buildPortalHTML();
  return !/(https?:)?\/\/(cdn|unpkg|fonts\.googleapis|jsdelivr)/.test(h) && !/<link[^>]+stylesheet/.test(h);
})());
ok('portal: embeds a 4-digit phone gate when a phone exists', (function(){
  const w=d3.defaultView;
  w.eval("state.client.phone='919876543210'");
  const m=w.buildPortalHTML().match(/"gate":"(\d*)"/);
  w.eval("state.client.phone=''");
  return !!m && m[1]==='3210';
})());
ok('portal: no phone = gate skipped, page still opens', (function(){
  const h=d3.defaultView.buildPortalHTML();
  return /"gate":""/.test(h) && /if\(!D\.gate\|\|D\.gate\.length<4\)/.test(h);
})());
ok('portal: script tag properly closed (no build breakage)', /<\/script>\s*<\/body>/.test(d3.defaultView.buildPortalHTML()));
ok('portal: renders as valid DOM', (function(){
  const {JSDOM:J}=require('jsdom');
  const dom=new JSDOM(d3.defaultView.buildPortalHTML());
  return !!dom.window.document.querySelector('#pin') && !!dom.window.document.querySelector('#app');
})());
ok('deploy: checklist has the 7 pre-launch boxes', (function(){
  const t=d3.defaultView.buildDeployChecklist();
  return (t.match(/\[ \]/g)||[]).length===7;
})());
ok('deploy: mentions Drop URL, DNS records and HTTPS force', (function(){
  const t=d3.defaultView.buildDeployChecklist();
  return /app\.netlify\.com\/drop/.test(t) && /75\.2\.60\.5/.test(t) && /Force HTTPS/.test(t) && /CNAME/.test(t);
})());
ok('deploy: adapts to multi-file structure', (function(){
  const w=d3.defaultView;
  w.eval('state.tech.structure="Single index.html, pages as sections (easiest to host — recommended)"');
  const before=w.buildDeployChecklist();
  w.eval('state.tech.structure="Separate .html file per page (better for SEO on large sites)"');
  const after=w.buildDeployChecklist();
  w.eval('state.tech.structure="Single index.html, pages as sections (easiest to host — recommended)"');
  return !/about\.html/.test(before) && /about\.html/.test(after);
})());
ok('email: three reminder types build mailto links', (function(){
  const w=d3.defaultView;
  return ['amc','domain','followup'].every(function(k){
    const e=w.eval("emailReminder('"+k+"')");
    return /^mailto:/.test(e.href) && e.subj.length>10 && e.body.length>100;
  });
})());
ok('email: subject/body are URL-encoded', (function(){
  const e=d3.defaultView.emailReminder('amc');
  return /subject=/.test(e.href) && /body=/.test(e.href) && !/\s/.test(e.href.split('?')[1]||'');
})());
ok('email: AMC body states the due date and amount', (function(){
  const e=d3.defaultView.emailReminder('amc');
  return /due on/.test(e.body) && /AMC of/.test(e.body);
})());
ok('email: domain body warns about the expiry', (function(){
  const e=d3.defaultView.emailReminder('domain');
  return /expires on/.test(e.subj) && /stop opening/.test(e.body);
})());
ok('export: portal + deploy + email cards wired', (function(){
  const t=[...d3.querySelectorAll('#xClientGrid .xcard')].map(c=>c.textContent).join(' ');
  return /portal/i.test(t) && /Netlify deploy checklist/.test(t) && /Renewal email pack/.test(t);
})());

// ---------- 23. portal page actually RUNS (executes its inline script) ----------
(function(){
  const {JSDOM:J}=require('jsdom');
  const w=d3.defaultView;
  w.eval("state.client.phone='919876543210'; state.client.biz='Shree Jewellers'; state.client.name='Ramesh Kulkarni'; state.client.city='Kolhapur, Maharashtra'; renderRenewals();");
  const html=w.buildPortalHTML();
  const errs=[];
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
    beforeParse(x){ x.scrollTo=()=>{}; x.addEventListener('error',e=>errs.push(e.message)); }});
  const pd=dom.window.document;
  ok('portal: inline script runs with no error', errs.length===0, errs.join(' | '));
  ok('portal: gate shown, app hidden before PIN', pd.querySelector('#gate').style.display!=='none' && pd.querySelector('#app').style.display==='none');
  pd.querySelector('#pin').value='9999'; dom.window.tryOpen();
  ok('portal: wrong PIN rejected', pd.querySelector('#app').style.display==='none' && /does not match/.test(pd.querySelector('#err').textContent));
  pd.querySelector('#pin').value='3210'; dom.window.tryOpen();
  ok('portal: correct PIN opens the page', pd.querySelector('#app').style.display==='block' && pd.querySelector('#gate').style.display==='none');
  ok('portal: business name rendered from client data', pd.querySelector('#t').textContent==='Shree Jewellers', pd.querySelector('#t').textContent);
  ok('portal: site/pay/renewal blocks populated', (function(){
    return pd.querySelector('#site').innerHTML.length>50 && pd.querySelector('#pay').innerHTML.length>50 && pd.querySelector('#ren').innerHTML.length>50;
  })());
  ok('portal: WhatsApp button uses the client phone', /wa\.me\/919876543210/.test(pd.querySelector('#talk').innerHTML), pd.querySelector('#talk').innerHTML.slice(0,60));
  ok('portal: progress bar width computed', /%/.test(pd.querySelector('#pbar').style.width), pd.querySelector('#pbar').style.width);
  dom.window.close();
})();

// ---------- 24. AUTO-DESIGN engine ----------
(function(){
  const w=d3.defaultView;
  const set=(o)=>w.eval('Object.assign(state.client,'+JSON.stringify(o.c||{})+');Object.assign(state.biz,'+JSON.stringify(o.b||{})+');');

  set({c:{bizType:'Jewellery',biz:'Shree Jewellers',city:'Kolhapur, Maharashtra'},b:{area:'Shivaji Chowk, Panhala, Kagal',audience:'Brides & families, 25-55'}});
  let a=w.eval('autoDesign()');
  ok('auto: jewellery gets the luxury palette', a.design.primary==='#0E1116' && a.design.secondary==='#C9A227', a.design.primary+' '+a.design.secondary);
  ok('auto: jewellery gets Premium style', /Premium \/ luxury/.test(a.design.style), a.design.style);
  ok('auto: Maharashtra non-metro picks bilingual Marathi', a.design.lang==='Bilingual: Marathi + English (language switcher)', a.design.lang);
  ok('auto: Marathi forces a Devanagari-capable font', /Devanagari/.test(a.design.font), a.design.font);
  ok('auto: Kolhapur detected as tier-2, not metro', a.local.tier===2 && a.local.state==='Maharashtra', a.local.tierLabel);
  ok('auto: Maharashtra festival window surfaced', a.local.festivals.length>0 && /Ganesh/.test(a.local.festivals[0]), a.local.festivals[0]);

  // regression: state must never be listed as a service area
  ok('auto: service area excludes the state name', a.local.areas.indexOf('Maharashtra')===-1, a.local.areas.join(', '));
  ok('auto: service area keeps the real localities', a.local.areas.join(',').includes('Panhala') && a.local.areas.join(',').includes('Kagal'), a.local.areas.join(', '));
  ok('auto: service area includes the city first', a.local.areas[0]==='Kolhapur', a.local.areas[0]);
  ok('auto: area radius text is stripped', (function(){
    set({b:{area:'Kolhapur, Panhala — 40 km radius'}});
    return w.eval('localIntel().areas').join(',').indexOf('radius')===-1;
  })(), w.eval('localIntel().areas').join(', '));

  // regression: an age RANGE must not read as "older"
  set({b:{audience:'Brides & families, 25-55'}});
  ok('auto: age range 25-55 is NOT classified older', !/Audience — older/.test(w.eval('autoDesign()').reasons.map(r=>r.h).join(' ')), w.eval('autoDesign()').reasons.map(r=>r.h).join(' '));
  ok('auto: age range 25-55 keeps motion', w.eval('autoDesign().design.motion').indexOf('None')<0, w.eval('autoDesign().design.motion'));
  set({b:{audience:'Seniors 50+ and retired'}});
  ok('auto: explicit seniors DO get static motion', w.eval('autoDesign().design.motion').indexOf('None')===0, w.eval('autoDesign().design.motion'));
  set({b:{audience:'Young students 18-25'}});
  ok('auto: young audience gets playful motion', /Rich & playful/.test(w.eval('autoDesign().design.motion')), w.eval('autoDesign().design.motion'));

  // metro vs tier-2 language split
  set({c:{city:'Mumbai, Maharashtra',bizType:'Clinic / Doctor / Hospital'}});
  ok('auto: metro picks English-first', w.eval('autoDesign().design.lang')==='English', w.eval('autoDesign().design.lang'));
  set({c:{city:'Kolhapur, Maharashtra',bizType:'Clinic / Doctor / Hospital'}});
  ok('auto: tier-2 picks bilingual', /Bilingual/.test(w.eval('autoDesign().design.lang')), w.eval('autoDesign().design.lang'));

  // industry mapping
  const map=[['Salon / Spa / Barber','#3B2A3F'],['Gym / Fitness studio','#111111'],['Real estate / Builders','#1F2937'],
             ['CA / Tax consultant','#16324F'],['IT company / Software services','#0B1020'],['Agri business / Dairy / Seeds','#2F5D3A'],
             ['Restaurant / Café / Bakery','#B03A2E'],['Coaching class / Institute / School','#1E3A8A']];
  ok('auto: 8 industries map to their own palette', map.every(function(m){
    set({c:{bizType:m[0],city:'Kolhapur, Maharashtra'}});
    return w.eval('autoDesign().design.primary')===m[1];
  }), map.map(m=>m[1]).join(','));
  set({c:{bizType:'Other',biz:'Something unusual'}});
  ok('auto: unknown industry falls back safely', /^#/.test(w.eval('autoDesign().design.primary')) && w.eval('autoDesign().reasons').length>0);

  // price position
  set({c:{bizType:'Jewellery',city:'Kolhapur, Maharashtra'},b:{usp:'Bridal luxury imported sets',price:'₹80,000 premium'}});
  ok('auto: premium USP keeps the luxury treatment', /Premium/.test(w.eval('autoDesign().design.style')), w.eval('autoDesign().design.style'));
  set({c:{bizType:'Jewellery'},b:{usp:'cheapest rates',price:'budget affordable'}});
  ok('auto: budget USP moves luxury down to friendly', /Warm & friendly/.test(w.eval('autoDesign().design.style')), w.eval('autoDesign().design.style'));

  // package drives motion
  set({c:{bizType:'Event management / Wedding planner',city:'Kolhapur, Maharashtra'},b:{usp:'premium weddings',price:'₹2,00,000'}});
  w.eval("state.pkgId='starter'");
  ok('auto: starter package forces static + single page', (function(){
    const d=w.eval('autoDesign().design');
    return d.motion.indexOf('None')===0 && /Single page/.test(d.layout);
  })(), w.eval('autoDesign().design.motion'));
  w.eval("state.pkgId='standard'");

  // reasons + prompt injection
  ok('auto: every decision has a written reason', w.eval('autoDesign().reasons').every(r=>r.h.length>2 && r.b.length>20));
  ok('auto: missing location is called out', (function(){
    set({c:{city:'',bizType:'Jewellery'},b:{area:''}});
    return /Missing — location/.test(w.eval('autoDesign().reasons').map(r=>r.h).join(' '));
  })());
  set({c:{bizType:'Jewellery',biz:'Shree Jewellers',city:'Kolhapur, Maharashtra'},b:{area:'Panhala, Kagal, Panhala'}});
  const sec=w.eval('buildLocalSection()');
  ok('prompt: location section names the city in H1/title', /hero sub-headline|H1/.test(sec) && /Kolhapur/.test(sec));
  ok('prompt: lists the areas to serve', /Areas we serve/.test(sec) && /Panhala/.test(sec) && /Kagal/.test(sec));
  ok('prompt: areas are de-duplicated', (sec.match(/Panhala/g)||[]).length<=2, (sec.match(/Panhala/g)||[]).length+' mentions');
  ok('prompt: asks for the language switcher object', /LANG object/.test(sec) && /switcher/.test(sec));
  ok('prompt: demands real Devanagari glyphs', /Devanagari/.test(sec));
  ok('prompt: bans invented landmarks', /Never invent nearby landmarks/.test(sec));
  ok('prompt: location block reaches the master prompt', w.eval('buildPrompt()').includes('## LOCATION & LOCAL MARKET'));
  ok('prompt: no undefined in the location block', !/undefined|NaN|\[object Object\]/.test(sec));

  // toggle behaviour
  w.eval("state.design.auto=true");
  w.eval('Object.assign(state.client,{bizType:"Gym / Fitness studio"});');
  w.eval('applyAutoDesign(true)');
  ok('auto: applyAutoDesign writes the palette into state', w.eval('state.design.primary')==='#111111', w.eval('state.design.primary'));
  ok('auto: renders the reasoning list', (function(){ w.eval('renderAutoDesign()'); return d3.querySelector('#autoDesign').textContent.includes('Industry'); })());
  ok('auto: manual control shows the frozen notice', (function(){
    w.eval('state.design.auto=false; renderAutoDesign();');
    const t=d3.querySelector('#autoDesign').textContent;
    w.eval('state.design.auto=true; renderAutoDesign();');
    return /Manual control is on/.test(t);
  })());
  ok('auto: manual edit of a design field pauses auto', (function(){
    w.eval('state.design.auto=true');
    const el=d3.querySelector('[data-k="design.primary"]');
    el.value='#123456'; el.dispatchEvent(new w.Event('input',{bubbles:true}));
    const off=w.eval('state.design.auto')===false;
    w.eval('state.design.auto=true');
    return off;
  })());
  ok('auto: editing a CLIENT field re-applies the design', (function(){
    w.eval('state.design.auto=true');
    const el=d3.querySelector('[data-k="client.bizType"]');
    el.value='Salon / Spa / Barber'; el.dispatchEvent(new w.Event('input',{bubbles:true}));
    const p=w.eval('state.design.primary');
    return p==='#3B2A3F';
  })(), w.eval('state.design.primary'));
})();

// ---------- 25. every business type maps to a sensible profile ----------
(function(){
  const w=d3.defaultView;
  w.eval("state.client.biz=''; state.biz.services=''; state.biz.usp=''; state.biz.price=''; state.biz.audience=''; state.client.city='Kolhapur, Maharashtra'; state.pkgId='standard';");
  const types=w.eval('BIZ_TYPES').filter(t=>t.indexOf('\u2014')<0 && t!=='Other');
  const bad=types.filter(function(t){
    w.eval('state.client.bizType='+JSON.stringify(t));
    return w.eval('autoDesign().profile')==='fallback';
  });
  ok('auto: all '+types.length+' business types get a real profile', bad.length===0, bad.join(', ')||'none fell back');
  // substring traps
  w.eval("state.client.bizType='Salon / Spa / Barber'");
  ok('auto: barber is not classified as a bar/restaurant', w.eval('autoDesign().profile')==='beauty', w.eval('autoDesign().profile'));
  w.eval("state.client.bizType='Retail shop / Showroom'");
  ok('auto: generic showroom is not classified as automotive', w.eval('autoDesign().profile')==='retail', w.eval('autoDesign().profile'));
  w.eval("state.client.bizType='Furniture / Home décor'");
  ok('auto: furniture gets the home profile', w.eval('autoDesign().profile')==='home', w.eval('autoDesign().profile'));
  w.eval("state.client.bizType='Automobile / Car showroom'");
  ok('auto: car showroom still maps to automotive', w.eval('autoDesign().profile')==='auto', w.eval('autoDesign().profile'));
  // the selected type must beat a misleading business name
  w.eval("state.client.bizType='Salon / Spa / Barber'; state.client.biz='Golden Touch Jewellers'");
  ok('auto: selected type beats a misleading business name', w.eval('autoDesign().profile')==='beauty', w.eval('autoDesign().profile'));
  // and with no type at all, the name is used
  w.eval("state.client.bizType=''; state.client.biz='Golden Touch Jewellers'");
  ok('auto: with no type, the business name decides', w.eval('autoDesign().profile')==='jewellery', w.eval('autoDesign().profile'));
  w.eval("state.client.biz=''; state.client.bizType='Jewellery';");
})();

// ---------- 26. smart terms / auto build / suggestion chips ----------
(function(){
  const w=d3.defaultView;

  // terms are selects with the common options
  ok('terms: advance select has the 50/50 default', [...d3.querySelectorAll('#selAdvance option')].some(o=>/50% advance, 50% before launch/.test(o.textContent)));
  ok('terms: delivery select offers a range', [...d3.querySelectorAll('#selDel option')].length>=5, d3.querySelectorAll('#selDel option').length+' options');

  // smart terms per package
  w.eval("state.pkgId='basic'"); w.eval("applySmartTerms(true)");
  ok('terms: starter (3p) suggests 5 days + 2 rounds', w.eval("state.terms.delivery")==="5 working days" && w.eval("state.terms.revisions")==="2 rounds included", w.eval("state.terms.delivery")+" / "+w.eval("state.terms.revisions"));
  w.eval("state.pkgId='premium'"); w.eval("applySmartTerms(true)");
  ok('terms: premium (10p) suggests 10 days + 3 rounds', w.eval("state.terms.delivery")==="10 working days" && w.eval("state.terms.revisions")==="3 rounds included", w.eval("state.terms.delivery")+" / "+w.eval("state.terms.revisions"));
  ok('terms: selects reflect the new values', [...d3.querySelectorAll('#selDel option')].find(o=>o.selected).textContent==="10 working days");

  // auto build decisions
  w.eval("state.client.bizType='Restaurant / Café / Bakery'; state.tech.auto=true; applyAutoTech(true);");
  let t=w.eval('autoTech()');
  ok('build: walk-in business gets map + WhatsApp form', t.out.map==="Yes" && /WhatsApp message/.test(t.out.form), t.out.map+" / "+t.out.form.split(" (")[0]);
  ok('build: 3-page starter keeps single-file structure', (function(){ w.eval("state.pkgId='basic'"); return w.eval('autoTech().out.structure').indexOf('Single index')===0; })());
  w.eval("state.client.bizType='IT company / Software services'");
  t=w.eval('autoTech()');
  ok('build: remote business drops the map and uses illustrated images', t.out.map==="No" && /AI-generated/.test(t.out.images), t.out.map+" / "+t.out.images.split(" (")[0]);
  ok('build: every field has a why', ['stack','structure','form','host','whatsapp','map','images'].every(k=> (t.why[k]||'').length>10));
  ok('build: formal business captures email too', (function(){ w.eval("state.client.bizType='CA / Tax consultant'"); return /Both WhatsApp and email/.test(w.eval('autoTech().out.form')); })());
  ok('build: wordpress when client wants self-editing', (function(){ w.eval("state.client.bizType='Retail shop / Showroom'; state.client.goal='I want to edit it myself later'"); return /WordPress/.test(w.eval('autoTech().out.stack')); })(), w.eval('autoTech().out.stack'));

  // why notes render when auto on
  ok('build: why notes appear under selects', (function(){ w.eval("state.tech.auto=true; renderTechWhy();"); return d3.querySelector('#whyMap').textContent.length>2 && /↳/.test(d3.querySelector('#whyMap').textContent); })(), d3.querySelector('#whyMap').textContent);
  ok('build: why notes hidden when manual', (function(){
    w.eval("state.tech.auto=false; renderTechWhy();");
    const r=d3.querySelector('#whyMap').textContent;
    w.eval("state.tech.auto=true; renderTechWhy();");
    return r==='';
  })());

  // suggestions: smart chips for the industry
  w.eval("state.client.bizType='Jewellery'; renderSuggestions();");
  const smart=[...d3.querySelectorAll('#suggSmart .chip')].map(c=>c.textContent);
  ok('sugg: jewellery gets rate-card + hallmark suggestions', smart.some(x=>/rate card/i.test(x)) && smart.some(x=>/hallmark|badge/i.test(x)), smart.length+' chips');
  ok('sugg: generic add + avoid chip rows exist', d3.querySelectorAll('#chipsAdd .chip').length>=6 && d3.querySelectorAll('#chipsAvoid .chip').length>=6);

  // chip click appends, second click removes
  w.eval("state.tech.extra=''; renderSuggestions();");
  const chip=d3.querySelector('#suggSmart .chip');
  const label=chip.getAttribute('data-sugg');
  chip.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok('sugg: clicking a chip adds it to Extra instructions', w.eval('state.tech.extra').includes(label), w.eval('state.tech.extra').slice(0,40));
  const chip2=[...d3.querySelectorAll('#suggSmart .chip')].find(c=>c.getAttribute('data-sugg')===label);
  chip2.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok('sugg: clicking again removes it (toggle)', !w.eval('state.tech.extra').includes(label));
  w.eval("state.tech.extra=''; state.tech.avoid='';");

  // avoid chip goes to the avoid box
  const av=d3.querySelector('#chipsAvoid .chip');
  const avl=av.getAttribute('data-sugg');
  av.dispatchEvent(new w.Event('click',{bubbles:true}));
  ok('sugg: avoid chip lands in Strictly avoid', w.eval('state.tech.avoid').includes(avl), w.eval('state.tech.avoid').slice(0,40));
  w.eval("state.tech.avoid=''; renderSuggestions();");

  // manual edit pauses build auto
  ok('build: manual change of a tech select pauses auto', (function(){
    w.eval("state.tech.auto=true");
    const el=d3.querySelector('#selStack');
    el.selectedIndex=1; el.dispatchEvent(new w.Event('input',{bubbles:true}));
    const off=w.eval('state.tech.auto')===false;
    w.eval("state.tech.auto=true; applyAutoTech(true);");
    return off;
  })());
})();

// ---------- 27. overview top block / branding / invoice print chrome ----------
(function(){
  const w=d3.defaultView;
  // device steps present
  w.eval('renderOverview()');
  const top=d3.querySelector('#ovTop').textContent;
  ok('overview: what-is line present', /runs your entire web-design business/i.test(top));
  ok('overview: laptop + mobile step columns', /Laptop \/ Desktop/.test(top) && /Mobile phone/.test(top));
  ok('overview: mentions offline + Add to Home screen', /offline/i.test(top) && /Add to Home screen/.test(top));
  ok('overview: mentions sync between devices', /sync code/i.test(top));
  ok('overview: has ordered steps for both devices', d3.querySelectorAll('#ovTop ol').length===2 && d3.querySelectorAll('#ovTop ol li').length>=8, d3.querySelectorAll('#ovTop ol li').length+' steps');

  // branding follows agency name
  w.eval("db.settings.agencyName='ShreeWeb Studio'; renderOverview();");
  ok('brand: logo main shows agency name', d3.querySelector('#logoMain').textContent==='ShreeWeb Studio', d3.querySelector('#logoMain').textContent);
  ok('brand: overview what-is uses agency name', d3.querySelector('#ovTop').textContent.includes('ShreeWeb Studio'));
  w.eval("db.settings.agencyName=''; renderOverview();");
  ok('brand: falls back to WebForge when no agency name', d3.querySelector('#logoMain').textContent==='WebForge');

  // invoice print chrome removed in CSS, invoice body intact
  const raw=require('fs').readFileSync('index.html','utf8');
  ok('print: section heading + helper sub hidden in PDF', raw.includes('section.page h1, section.page > .sub{display:none!important}'));
  ok('print: only active page prints', raw.includes('section.page:not(.printing){display:none!important}'));
  const inv=w.eval('buildInvoiceHTML()');
  ok('invoice: still a tax invoice document', /TAX INVOICE|BILL OF SUPPLY/.test(inv) && /Amount in words/.test(inv));
  ok('invoice: no UI section heading inside the doc', !/8 · Invoice/.test(inv) && !/receipt & payments/.test(inv));
})();

console.log(out.join('\n'));
const fails=out.filter(l=>l.startsWith('FAIL')).length;
console.log('\n'+(out.length-fails)+'/'+out.length+' passed · '+fails+' failed · '+errs.length+' runtime errors');
if(errs.length) console.log([...new Set(errs)].join('\n'));
process.exit(fails||errs.length?1:0);
