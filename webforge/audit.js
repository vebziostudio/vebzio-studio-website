const fs=require('fs');const {JSDOM}=require('jsdom');
const HTML=fs.readFileSync('index.html','utf8');
const JS=fs.readFileSync('app.js','utf8');
const out=[]; let errs=[];
const ok=(n,c,x='')=>out.push((c?'PASS':'FAIL')+'  '+n+(x?'  ['+x+']':''));

const dom=new JSDOM(HTML,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
 beforeParse(w){ w.navigator.clipboard={writeText:async()=>{}}; w.prompt=()=>"Audit Template";
   w.confirm=()=>false; w.alert=()=>{}; w.scrollTo=()=>{};
   let n=0; w.URL.createObjectURL=(b)=>{w.__blobs=w.__blobs||{};const u='blob:'+(n++);w.__blobs[u]=b;return u;};
   w.URL.revokeObjectURL=()=>{};
   w.addEventListener('error',e=>errs.push('window: '+e.message));
   const oe=w.console.error; w.console.error=(...a)=>{errs.push('console.error: '+a.join(' '));oe(...a);};
 }});
const w=dom.window, d=w.document;
w.eval('db.clients.push(JSON.parse(JSON.stringify(state))); db.clients[1].client.biz="Second Client"; renderClients();');
w.eval('switchClient(db.clients[0].id)');
d.querySelector('#btnFill').click();

// 1. every $("#id") used in JS exists in the HTML
const ids=[...new Set([...JS.matchAll(/\$\("#([A-Za-z0-9_\-]+)"\)/g)].map(m=>m[1]))];
const missing=ids.filter(id=>!d.getElementById(id));
ok('all '+ids.length+' $("#id") selectors resolve in DOM', missing.length===0, missing.join(', '));

// 2. every data-* binding path resolves
const bad=[];
[['data-k','state'],['data-m','state.money'],['data-d','state.dates']].forEach(([attr,root])=>{
  d.querySelectorAll('['+attr+']').forEach(el=>{
    const path=el.getAttribute(attr);
    const cur=w.eval(root+'.'+path);
    if(cur===undefined) bad.push(attr+'="'+path+'"');
  });
});
d.querySelectorAll('[data-s]').forEach(el=>{ if(w.eval('db.settings.'+el.dataset.s)===undefined) bad.push('data-s="'+el.dataset.s+'"'); });
ok('all form bindings map to existing state fields', bad.length===0, bad.join(', '));

// 3. every builder produces clean text (no undefined/NaN/[object Object])
const builders=['buildPrompt','buildRefine','buildHandover','buildProposal','buildObjections',
  'buildContentChecklist','buildGuide','buildInvoiceHTML','buildReceiptHTML','buildPortfolioHTML','toCSV'];
builders.forEach(fn=>{
  let t=''; try{ t=w.eval(fn+'()'); }catch(e){ errs.push(fn+': '+e.message); }
  const dirty=['undefined','NaN','[object Object]'].filter(b=>String(t).includes(b));
  ok(fn+'() clean output', dirty.length===0 && String(t).length>50, dirty.join(',')+' len='+String(t).length);
});

// 4. click EVERY button in the UI, on every tab — no runtime error allowed
const tabs=[...d.querySelectorAll('#nav .tab')].map(t=>t.dataset.goto);
let clicks=0;
tabs.forEach(tab=>{
  w.eval('go("'+tab+'")');
  d.querySelectorAll('.page.active button, .page.active .tab, #nav .tab').forEach(b=>{
    if(b.disabled) return;
    try{ b.click(); clicks++; }catch(e){ errs.push('click '+tab+' '+(b.id||b.textContent.trim().slice(0,20))+': '+e.message); }
  });
  // exercise every select and text input on the tab
  d.querySelectorAll('.page.active select, .page.active input, .page.active textarea').forEach(el=>{
    if(el.type==='file') return; // filename cannot be set programmatically, by spec
    try{
      if(el.tagName==='SELECT' && el.options.length>1){ el.selectedIndex=el.options.length-1; el.dispatchEvent(new w.Event('change',{bubbles:true})); el.dispatchEvent(new w.Event('input',{bubbles:true})); }
      else { el.value='x'; el.dispatchEvent(new w.Event('input',{bubbles:true})); }
      clicks++;
    }catch(e){ errs.push('input '+tab+' '+(el.dataset.k||el.dataset.s||el.dataset.m||el.id||el.name||'?')+': '+e.message); }
  });
});
ok('UI sweep: '+clicks+' interactions with no errors', errs.filter(e=>!e.includes('Not implemented')).length===0,
  errs.filter(e=>!e.includes('Not implemented')).slice(0,4).join(' | '));

// 5. state still coherent after the sweep
ok('state survived sweep', !!w.eval('state') && !!w.eval('state.client'));
ok('db survived sweep', w.eval('db.clients.length')>=1);
ok('no null writes into state', !JSON.stringify(w.eval('state')).includes('null'));

// 6. every OUTS key has a working fn; every data-out/data-doc button maps to a key
const outKeys=w.eval('Object.keys(OUTS).join(",")');
const btnOuts=[...d.querySelectorAll('[data-out]')].map(b=>b.dataset.out);
ok('every data-out button has a builder', btnOuts.every(k=>outKeys.split(',').includes(k)),
  btnOuts.filter(k=>!outKeys.split(',').includes(k)).join(','));
const docBtns=[...d.querySelectorAll('[data-doc]')].map(b=>b.dataset.doc);
ok('invoice/receipt doc buttons valid', docBtns.length===2 && docBtns.includes('invoice') && docBtns.includes('receipt'));

// 7. print paths exist for each printable doc
['btnPrint','btnPrintGuide','btnQcPrint'].forEach(id=>ok('print button wired: '+id, typeof d.getElementById(id).onclick==='function'));

// 8. persistence round-trip through a hostile/partial save
const partial=JSON.stringify({version:2,clients:[{id:'x1',status:'amc',client:{biz:'Partial Save'},pkgId:'nope'}],activeId:'x1',settings:{},seq:9});
w.localStorage.setItem('webforge.v2',partial);
const dom2=new JSDOM(HTML,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
 beforeParse(x){x.navigator.clipboard={writeText:async()=>{}};x.prompt=()=>"t";x.confirm=()=>false;x.scrollTo=()=>{};
   x.addEventListener('error',e=>errs.push('partial: '+e.message));}});
const w2=dom2.window;
ok('partial/corrupt save: unknown pkgId falls back', ['basic','standard','premium'].includes(w2.eval('state.pkgId')), w2.eval('state.pkgId'));
ok('partial/corrupt save: missing fields filled', w2.eval('typeof state.money.invoiceNo')==='string' && w2.eval('typeof state.dates.amcDue')==='string');
ok('partial/corrupt save: settings defaults restored', w2.eval('db.settings.gstRate')===18 && !!w2.eval('db.settings.sac'));
ok('partial/corrupt save: renders', w2.document.querySelector('#outBox').textContent.length>1000);
w2.localStorage.setItem('webforge.v2','{ this is not json');
const dom3=new JSDOM(HTML,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',
 beforeParse(x){x.navigator.clipboard={writeText:async()=>{}};x.scrollTo=()=>{};}});
ok('corrupt JSON: app still boots', !!dom3.window.eval('state') && dom3.window.eval('db.clients.length')===1);

console.log(out.join('\n'));
const fails=out.filter(l=>l.startsWith('FAIL')).length;
console.log('\n'+(out.length-fails)+'/'+out.length+' passed · '+fails+' failed · '+errs.length+' runtime errors');
if(errs.length) console.log('ERRORS:\n'+[...new Set(errs)].slice(0,12).join('\n'));
process.exit(fails||errs.length?1:0);
