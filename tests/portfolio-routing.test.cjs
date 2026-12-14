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

vm.runInContext(fs.readFileSync('dist/gallery.js','utf8')+'\n'+
  slice('function movera()', '\nlet currentPage=')+'\n'+
  'globalThis.recruitCases={mova:renderMovaGallery,movera};',context);

test('MOVA outputs open in the existing viewer and retain all six gallery slides',()=>{
  const html=context.recruitCases.mova();
  const indices=[...html.matchAll(/data-case-image="mova" data-page-index="(\d+)"/g)].map(m=>Number(m[1]));
  assert.deepEqual(indices,[0,1,2,3,4,5,6]);
  assert.equal(api.pages.mova.length,7);
  assert.equal((html.match(/data-asset="imgKeyVisual0[1-6]"/g)||[]).length,6);
  for(const src of [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m=>m[1]))
    assert.ok(fs.statSync('dist/'+src).size>0,src);
  assert.doesNotMatch(html,/SELECTED VISUALS|콘텐츠와 디지털 접점/);
});

test('MOVERA explains the design decision between research and strategy without changing findings',()=>{
  const html=context.recruitCases.movera();
  const research=html.indexOf('>리서치</h2>'),decision=html.indexOf('>디자인 방향 설정</h2>'),strategy=html.indexOf('>전략</h2>');
  assert.ok(research>=0&&research<decision&&decision<strategy);
  assert.match(html,/리뷰 15건/);
  assert.match(html,/리뷰 19건/);
  assert.match(html,/긍정 8 · 중립 10 · 부정 1/);
  assert.match(html,/아직 사용자 테스트는 진행하지 않았습니다/);
  assert.match(html,/href="#\/work\/oliveyoung"/);
});
