const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const app=fs.readFileSync('dist/app.js','utf8');
const slice=(from,to)=>app.slice(app.indexOf(from),app.indexOf(to));
const context=vm.createContext({contact:()=>'',footer:()=>''});
vm.runInContext(fs.readFileSync('dist/portfolio-pages.js','utf8')+'\n'+
  slice('const escapeHTML=', 'function media(')+'\n'+
  slice('function detailMeta(', 'function mova()')+'\n'+
  slice('function pageFromHash(', 'function makeRolling(')+'\n'+
  'globalThis.api={pageFromHash,portfolioCase,pages:PORTFOLIO_PAGES};',context);
const {api}=context;

test('personal and team routes render separate materials with round-trip links',()=>{
  for(const [slug,personalCount,teamCount] of [['oliveyoung',9,29],['ithinkso',22,23]]){
    for(const team of [false,true]){
      const route=`#/work/${slug}${team?'/team':''}`;
      const key=slug+(team?'-team':'');
      assert.equal(api.pageFromHash(route),key);
      assert.equal(api.pageFromHash(route+'?preview=1'),key);
      const html=api.portfolioCase(key);
      assert.equal((html.match(/data-case-image=/g)||[]).length,team?teamCount:personalCount);
      const other=`#/work/${slug}${team?'':'/team'}`;
      assert.equal((html.match(new RegExp('href="'+other+'"','g'))||[]).length,2);
      assert.match(html,/TEAM RESEARCH/);
      assert.match(html,/Next \/ /);
      assert.doesNotMatch(html,/Next[^>]*\/team/);
      for(const page of api.pages[key]){
        assert.ok(fs.existsSync('dist/'+page.src),page.src);
        assert.ok(page.width>0&&page.height>0);
      }
    }
  }
});

test('existing primary routes stay intact',()=>{
  for(const [route,key] of [['#home','home'],['#/work','work'],['#/about','about'],['#/work/mova','mova'],['#/work/movera','movera']])
    assert.equal(api.pageFromHash(route),key);
});
