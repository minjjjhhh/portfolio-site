const {test}=require('node:test');
const assert=require('node:assert/strict');
const create=require('../dist/navigation-state.js');

function browser(){
 const location={href:'https://example.com/#home',hash:'#home'};
 const stack=[{state:null,url:location.href}];let index=0;
 const apply=()=>{location.href=stack[index].url;location.hash=new URL(location.href).hash;};
 const history={
  get state(){return stack[index].state;},
  replaceState(state,_,url){stack[index]={state,url:new URL(url,location.href).href};apply();},
  pushState(state,_,url){stack.splice(index+1);stack.push({state,url:new URL(url,location.href).href});index++;apply();},
  back(){index--;apply();},forward(){index++;apply();}
 };
 const values=new Map(),storage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)};
 return {history,location,storage};
}

test('back and forward restore the correct entry, including repeated visits to the same route',()=>{
 const b=browser(),n=create(b);
 n.capture({x:0,y:2048,filter:'All'});
 n.start('#/work/mova');n.capture({x:0,y:960});
 b.history.back();assert.deepEqual(n.start('#home',{traverse:true}),{x:0,y:2048,filter:'All'});
 b.history.forward();assert.deepEqual(n.start('#/work/mova',{traverse:true}),{x:0,y:960});
 n.start('#home');n.capture({x:0,y:3900,filter:'All'});
 n.start('#/work/ithinkso');n.capture({x:0,y:500});
 b.history.back();assert.equal(n.start('#home',{traverse:true}).y,3900);
 b.history.back();assert.equal(n.start('#/work/mova',{traverse:true}).y,960);
 b.history.back();assert.equal(n.start('#home',{traverse:true}).y,2048);
});

test('Work category and filter-strip position survive project visits and a reload',()=>{
 const b=browser(),n=create(b);
 n.start('#/work');n.capture({x:0,y:1300,filter:'UI/UX Design',filterScroll:94});
 n.start('#/work/oliveyoung');n.capture({x:0,y:900});
 b.history.back();
 const restored=n.start('#/work',{traverse:true});
 assert.equal(restored.filter,'UI/UX Design');assert.equal(restored.filterScroll,94);assert.equal(restored.y,1300);
 assert.deepEqual(create(b).read(),restored);
 assert.equal(b.history.scrollRestoration,'manual');
});

test('unavailable session storage still permits in-memory restoration',()=>{
 const b=browser();b.storage={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};
 const n=create(b);n.capture({x:0,y:777});n.start('#/about');
 b.history.back();assert.equal(n.start('#home',{traverse:true}).y,777);
});
