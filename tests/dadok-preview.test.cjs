const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const app=fs.readFileSync('dist/app.js','utf8');
const slice=(from,to)=>app.slice(app.indexOf(from),app.indexOf(to));
const context=vm.createContext({location:{hostname:'localhost'},contact:()=>'',footer:()=>''});
vm.runInContext(fs.readFileSync('dist/portfolio-pages.js','utf8')+'\n'+
 slice('const escapeHTML=','function contact()')+'\n'+
 slice('function detailMeta(', 'function mova()')+'\n'+
 slice('function pageFromHash(', 'function makeRolling(')+'\n'+
 'globalThis.api={pageFromHash,portfolioCase,projectCard,projects,pages:PORTFOLIO_PAGES};',context);
const {api}=context;

test('public DADOK cards open personal work and both public routes resolve',()=>{
 context.location.hostname='portfolio-site-ewc.pages.dev';
 assert.equal(api.pageFromHash('#/work/dadok'),'dadok');
 assert.equal(api.pageFromHash('#/work/dadok/team'),'dadok-team');
 assert.equal(api.pageFromHash('#/work/dadok/team?preview=1'),'dadok-team');
 const dadok=api.projects.find(p=>p.slug==='dadok');
 for(const work of [false,true]){
  const card=api.projectCard(dadok,4,work);
  assert.match(card,/href="#\/work\/dadok"/);
  assert.doesNotMatch(card,/COMING SOON|준비 중|is-pending/);
 }
 assert.equal(api.pages.dadok.length,21);
 const personal=api.portfolioCase('dadok');
 assert.equal((personal.match(/data-case-image="dadok"/g)||[]).length,21);
 assert.equal((personal.match(/href="#\/work\/dadok\/team"/g)||[]).length,2);
 for(const page of api.pages.dadok){const bytes=fs.readFileSync('dist/'+page.src);assert.equal(bytes.readUInt32BE(16),1264);assert.equal(bytes.readUInt32BE(20),711);}
});

test('DADOK renders the Final board at its native section proportions, with existing viewer and return links',()=>{
 const pages=api.pages['dadok-team'];
 assert.equal(pages.length,18);
 for(const [i,page] of pages.entries()){
  assert.equal(page.src,`assets/dadok-team/page-${String(i+1).padStart(2,'0')}.png`);
  const bytes=fs.readFileSync('dist/'+page.src);
  assert.equal(bytes.subarray(1,4).toString(),'PNG');
  assert.equal(bytes.readUInt32BE(16),page.width);
  assert.equal(bytes.readUInt32BE(20),page.height);
  assert.ok(page.figmaNodeId && page.frameWidth <= 1264 && page.gap >= 0);
 }
 const html=api.portfolioCase('dadok-team');
 assert.equal((html.match(/data-case-image="dadok-team"/g)||[]).length,18);
 assert.match(html.replace(/<br> /g,' '),/종이책은 집 앞으로 받아 보고, 밖에서는 같은 책을 전자책으로 이어 읽는 독서 구독 서비스입니다\./);
 assert.match(html,/5인/);
 assert.match(html,/TEAM PROJECT \/ FINAL/);
 assert.doesNotMatch(html,/C안|PREVIEW/);
 assert.equal((html.match(/← Work로 돌아가기/g)||[]).length,2);
 assert.equal((html.match(/href="#\/work\/dadok"/g)||[]).length,1);
 assert.doesNotMatch(html,/최종 발표자료|팀 발표 자료|download=|\.pdf/);
});
