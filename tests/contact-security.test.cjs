const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const securitySource=fs.readFileSync('dist/contact-security.js','utf8');

function setup(){
  const scripts=[],renders=[],removed=[],reset=[];
  const api={render:(el,options)=>{renders.push({el,options});return 'widget-'+renders.length;},remove:id=>removed.push(id),reset:id=>reset.push(id)};
  const window={};
  const context=vm.createContext({window,Promise,Error,setTimeout,clearTimeout,document:{head:{append:s=>scripts.push(s)},createElement:()=>({remove(){}})}});
  vm.runInContext(securitySource+';globalThis.security=ContactSecurity;',context);
  const form=width=>{
    const container={clientWidth:width},message={textContent:''};
    return {isConnected:true,container,message,querySelector:s=>s==='.contact-captcha'?container:message};
  };
  return {context,window,api,scripts,renders,removed,reset,form,bind:f=>context.security.bind(f)};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));

test('late script loading renders only the current route and reuses one script',async()=>{
  const s=setup(),oldForm=s.form(600),newForm=s.form(327);
  s.bind(oldForm);oldForm.isConnected=false;
  const current=s.bind(newForm);
  assert.equal(s.scripts.length,1);
  assert.match(newForm.message.textContent,/불러오는 중/);
  s.window.turnstile=s.api;s.scripts[0].onload();await settle();
  assert.equal(s.renders.length,1);
  assert.equal(s.renders[0].el,newForm.container);
  assert.equal(s.renders[0].options.sitekey,'0x4AAAAAAGpTZdSOEkEDVmm8');
  assert.equal(s.renders[0].options.size,'flexible');
  assert.equal(current.getToken(),'');
  assert.equal(newForm.message.textContent,'','loading copy clears before the visitor verifies');
  s.renders[0].options.callback('verified-token');assert.equal(current.getToken(),'verified-token');
  s.renders[0].options['expired-callback']();assert.equal(current.getToken(),'');
  s.renders[0].options.callback('fresh-token');current.reset();
  assert.equal(current.getToken(),'');assert.equal(s.reset.length,1);
  current.destroy();assert.equal(s.removed.length,1);
  s.renders[0].options.callback('late-token');assert.equal(current.getToken(),'');
});

test('load failures never provide a token and allow a subsequent retry',async()=>{
  const s=setup(),form=s.form(257),current=s.bind(form);
  s.scripts[0].onerror();await settle();
  assert.match(form.message.textContent,/불러오지 못했습니다/);
  assert.equal(current.getToken(),'');assert.equal(s.scripts.length,2);
  s.window.turnstile=s.api;s.scripts[1].onload();await settle();
  assert.equal(s.renders[0].options.size,'compact');
  s.renders[0].options['error-callback']();assert.equal(current.getToken(),'');
});

test('the contact form blocks unverified requests and sends the verified token to Formspree',async()=>{
  let token='',calls=0,resets=0,nextOk=true,submitted;
  const status={textContent:''},button={disabled:false,textContent:''};
  const fields=['name','email','service','message'].map(name=>({id:name,name,value:name==='email'?'test@example.com':'test',type:name==='email'?'email':'text',validity:{valid:true},addEventListener(){},setAttribute(){},getAttribute(){return null;},removeAttribute(){}}));
  const form={action:'https://formspree.io/f/mljndavk',isConnected:true,
    querySelectorAll:selector=>selector.includes('[required]')?fields:[...fields,{name:'cf-turnstile-response',value:''}],
    querySelector:selector=>selector==='.form-status'?status:selector==='[type=submit]'?button:{textContent:''},
    addEventListener:(name,handler)=>{if(name==='submit')submitted=handler;},setAttribute(){},removeAttribute(){},reset(){fields.forEach(f=>f.value='');}};
  class Data{constructor(){this.values=new Map(fields.map(f=>[f.name,f.value]));}set(k,v){this.values.set(k,v);}get(k){return this.values.get(k);}}
  const context=vm.createContext({main:{querySelector:()=>form},ContactSecurity:{bind:()=>({getToken:()=>token,reset:()=>{resets++;token='';}})},FormData:Data,AbortController,setTimeout,clearTimeout,
    CONTACT_EMAIL:'minjjjhhh@gmail.com',fetch:async(url,options)=>{calls++;assert.equal(url,form.action);assert.equal(options.body.get('cf-turnstile-response'),'verified-token');return {ok:nextOk};}});
  const app=fs.readFileSync('dist/app.js','utf8');
  vm.runInContext(app.slice(app.indexOf('function initForm(){'),app.indexOf('let pendingScroll='))+';initForm();',context);
  await submitted({preventDefault(){}});assert.equal(calls,0);assert.match(status.textContent,/스팸 방지 확인/);
  token='verified-token';await submitted({preventDefault(){}});assert.equal(calls,1);assert.equal(resets,1);assert.match(status.textContent,/접수되었습니다/);
  fields.forEach(f=>f.value=f.name==='email'?'test@example.com':'test');
  nextOk=false;token='verified-token';await submitted({preventDefault(){}});
  assert.equal(resets,2);assert.equal(fields[0].value,'test');assert.equal(button.disabled,false);assert.match(status.textContent,/실패/);
});
