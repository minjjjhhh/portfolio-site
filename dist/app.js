'use strict';
const CONTACT_EMAIL='minjjjhhh@gmail.com';
const CONTACT_ENDPOINT='https://formspree.io/f/mljndavk';
const main=document.querySelector('main');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)');
const services=[['Branding & Visual Identity',['브랜딩','브랜드 전략','키비주얼','브랜드 로고','타이포그래피'],'브랜드 방향을 잡고 로고와 키비주얼을 만듭니다.'],['UI/UX Design',['사용자 리서치','정보 구조(IA)','UI 디자인','와이어프레임','프로토타입'],'리서치를 바탕으로 화면 구조를 잡고 프로토타입을 만듭니다.'],['Website Design',['웹 레이아웃','랜딩페이지','웹 UI','반응형 디자인'],'웹 화면 레이아웃과 반응형 UI를 만듭니다.'],['Visual & AI Design',['그래픽 디자인','아트 디렉션','무드보드','AI 이미지 제작'],'무드보드를 잡고, AI 이미지 툴로 시안을 만듭니다.']];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const graphemes=s=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('ko',{granularity:'grapheme'}).segment(s)].map(s=>s.segment):Array.from(s);
const projects = [
  {slug:'mova',name:'MOVA',year:'2026',field:'브랜드 디자인 · 웹 디자인',description:'패션 브랜드 아이덴티티 및 웹·모바일 디자인',workDescription:'브랜드 기획 · UI/UX 디자인',tools:'Figma · AI 이미지 생성 도구',landingImage:'mova-landing.png',workImage:'mova-work.png',categories:['Branding','UI/UX Design','Website Design']},
  {slug:'movera',name:'MOVERA',year:'2026',field:'BX 디자인 · UX 리서치',description:'SPA 패션 브랜드 기획 및 랜딩페이지 콘셉트',workDescription:'브랜드 기획',tools:'Figma · ChatGPT(Work)',landingImage:'movera-landing-20261215.png',workImage:'movera-work.png',categories:['Branding','Strategy & Research']},
  {slug:'oliveyoung',name:'OLIVE YOUNG · SKINSCAN',caseTitle:'OLIVE YOUNG',year:'2026',field:'UI/UX 디자인',description:'기능 발견·진입 경험 개선',tools:'Figma · ChatGPT(Work)',landingImage:'oliveyoung-cover.png',workImage:'oliveyoung-cover.png',categories:['UI/UX Design','Strategy & Research'],intro:"고객의 목소리를 바탕으로, 피부 분석 서비스 ‘스킨스캔’을<br>더 쉽게 발견하고 이용하도록 제안한 UX/UI 리디자인 프로젝트",meta:[['PROJECT','VOC 기반 UX/UI 리디자인'],['MY ROLE','배너 기획 · 시안 보완'],['RESEARCH','팀 VOC 66건 · 설문 22명'],['OUTPUT','홈 메인·띠배너 시안']]},
  {slug:'ithinkso',name:'ITHINKSO',year:'2026',field:'브랜딩 · 웹 디자인',description:'리브랜딩 · 공식몰 리디자인',tools:'Figma · ChatGPT(Work) · Midjourney',landingImage:'ithinkso-cover.png',workImage:'ithinkso-cover.png',categories:['Branding','UI/UX Design','Website Design','Strategy & Research'],intro:"아이띵소의 브랜드 방향성을 정리하고,<br>비주얼 콘텐츠와 공식 온라인몰을 새롭게 제안한 리브랜딩 프로젝트",meta:[['PROJECT','리브랜딩 · 공식몰 리디자인'],['MY ROLE','목업 · SNS · AI 이미지'],['RESEARCH','팀 설문 37명 · 후기 115건'],['OUTPUT','목업 · SNS 콘텐츠 시안']]},
  {slug:'dadok',name:'DADOK · 다독',year:'2026',field:'브랜딩 · UI/UX 디자인',description:'도서 대여·독서 기록 서비스',tools:'Figma · 생성형 AI',landingImage:'dadok-home-20261216.png',workImage:'dadok-work-20261216.png',categories:['Branding','UI/UX Design']}
];

const CASE_STUDIES = {
  dadok: {
    eyebrow: 'TEAM PROJECT / INDIVIDUAL PORTFOLIO',
    title: 'DADOK · 다독',
    intro: '종이책은 집 앞으로 받아 보고,\n밖에서는 같은 책을 전자책으로 이어 읽는 독서 구독 서비스입니다.',
    meta: [['PROJECT','5인 팀 프로젝트'],['MY ROLE','브랜딩 · 앱 화면 제작 지원'],['OUTPUT','배송 가방 · 차량 래핑 · 옥외광고'],['YEAR','2026']],
    note: '민지혜의 개인 작업과 공동 제작 과정을 담았어요.',
    switchLabel: '팀 자료 보기 ↗',
    extraReturn: true,
    bottomSwitchLabel: '팀 작업 보기 →',
    switchHref: '#/work/dadok/team'
  },
  'dadok-team': {
    eyebrow: 'TEAM PROJECT / FINAL',
    title: 'DADOK · 다독',
    intro: '종이책은 집 앞으로 받아 보고,\n밖에서는 같은 책을 전자책으로 이어 읽는 독서 구독 서비스입니다.',
    meta: [['PROJECT', 'Team Project'], ['FIELD', 'Brand Identity · UX/UI Design'], ['TEAM', '5인'], ['YEAR', '2026']],
    note: '다독 팀이 함께 만든 브랜드와 앱, 웹, 배송 및 광고 디자인을 담았습니다.',
    workLinkOnTop: true,
    switchLabel: '← 개인 작업 보기',
    switchHref: '#/work/dadok',
    extraReturn: true,
    materialsLabel: '팀 포트폴리오'
  },
  "oliveyoung": {
    "eyebrow": "SELECTED WORK    /    PERSONAL CASE STUDY",
    "title": "OLIVE YOUNG",
    "intro": "쇼핑 중에도 스킨스캔을 발견할 수 있도록\n홈 메인 배너와 인기 상품 위 띠배너를 디자인했습니다.",
    "meta": [
      [
        "PROJECT",
        "스킨스캔 UX/UI 개선"
      ],
      [
        "MY ROLE",
        "홈 메인 3안 · 띠배너 2안"
      ],
      [
        "TEAM RESEARCH",
        "VOC 66건 · 설문 22명"
      ],
      [
        "OUTPUT",
        "개인 작업  9장"
      ]
    ],
    "note": "팀에서 함께 조사하고 기획한 내용과 제가 맡은 배너 디자인을 정리했습니다.",
    "switchLabel": "팀 프로젝트 전체 보기 →",
    "switchHref": "#/work/oliveyoung/team"
  },
  "oliveyoung-team": {
    "eyebrow": "TEAM PROJECT    /    FINAL PRESENTATION",
    "title": "OLIVE YOUNG",
    "intro": "스킨스캔을 처음 발견하고 피부 분석 결과를 확인하기까지,\n4명이 함께 제안한 올리브영 앱 개선안입니다.",
    "meta": [
      [
        "PROJECT",
        "스킨스캔 UX/UI 개선"
      ],
      [
        "MY ROLE",
        "배너 기획 · 시안 보완"
      ],
      [
        "TEAM RESEARCH",
        "VOC 66건 · 설문 22명"
      ],
      [
        "OUTPUT",
        "팀 발표 원본  29장"
      ]
    ],
    "note": "팀 발표 당시의 역할을 기준으로 표기했습니다.",
    "switchLabel": "← 개인 작업으로 돌아가기",
    "switchHref": "#/work/oliveyoung"
  },
  "ithinkso": {
    "eyebrow": "SELECTED WORK    /    PERSONAL CASE STUDY",
    "title": "ITHINKSO",
    "intro": "가방의 크기와 쓰임이 잘 보이도록 공식몰 화면을 구성하고,\n쇼핑백과 매장 간판에 브랜드를 적용했습니다.",
    "meta": [
      [
        "PROJECT",
        "리브랜딩 · 공식몰 개편"
      ],
      [
        "MY ROLE",
        "서체 선정 · 웹 UI · 목업"
      ],
      [
        "TEAM RESEARCH",
        "설문 37명 · 후기 115건"
      ],
      [
        "OUTPUT",
        "개인 작업  22장"
      ]
    ],
    "note": "팀 프로젝트 당시 맡은 작업과 발표 후 개인적으로 보완한 화면을 함께 담았습니다.",
    "switchLabel": "팀 프로젝트 전체 보기 →",
    "switchHref": "#/work/ithinkso/team"
  },
  "ithinkso-team": {
    "eyebrow": "TEAM PROJECT    /    FINAL PRESENTATION",
    "title": "ITHINKSO",
    "intro": "일상에서 쓰는 가방이라는 브랜드의 방향을 바탕으로\n5명이 함께 만든 아이띵소 리브랜딩 최종 발표 자료입니다.",
    "meta": [
      [
        "PROJECT",
        "리브랜딩 · 공식몰 개편"
      ],
      [
        "MY ROLE",
        "목업 · SNS · AI 이미지"
      ],
      [
        "TEAM RESEARCH",
        "설문 37명 · 후기 115건"
      ],
      [
        "OUTPUT",
        "팀 발표 원본  23장"
      ]
    ],
    "note": "팀 발표 당시의 역할을 기준으로 표기했습니다.",
    "switchLabel": "← 개인 작업으로 돌아가기",
    "switchHref": "#/work/ithinkso"
  }
};

function media(label, extra='') {
  return `<div class="project-visual ${extra}"><span class="placeholder-label">${escapeHTML(label)}</span></div>`;
}

function projectCard(p, i, work=false) {
  const name=work?p.name:(p.landingName||p.name);
  const href=`#/work/${p.slug}`;
  const image=work?p.workImage:p.landingImage;
  const pendingDetails=!!p.pending;
  const body=`<div class="project-visual${image?' has-image':''}${p.slug==='mova'?' mova-visual':''}" ${pendingDetails?'':`data-cursor="View Project ↗"`}>${image?`<img class="project-image" src="assets/${image}" loading="lazy" alt="${name} ${work?'프로젝트 대표 표지':'브랜드 비주얼'}">${p.slug==='mova'?'<div class="project-image-shade" aria-hidden="true"></div>':''}`:'<span class="placeholder-label">준비 중 · COMING SOON</span>'}${pendingDetails?'':`<div class="marquee" aria-hidden="true"><div class="marquee-track">${Array.from({length:8},()=>`<span>${name} · ${p.year} ·</span>`).join('')}</div></div>`}</div>
    <div class="project-info"><h3>${name}</h3><div class="project-meta"><span>${p.field}</span><span>${work?(p.workDescription||p.description):p.description}</span>${work?'</div><div class="project-meta">':''}<span>${p.tools}</span><span>${p.year}</span><span class="project-link">${pendingDetails?'진행 중 · 준비 중':work?'상세 보기 ↗':'프로젝트 상세 보기 ↗'}</span></div></div>`;
  const attrs=`class="project-card reveal${pendingDetails?' is-pending':''}" data-project="${p.slug}" style="--delay:${i%2*.1}s"`;
  return pendingDetails?`<article ${attrs} aria-label="${name} 준비 중">${body}</article>`:`<a ${attrs} href="${href}" aria-label="${name} 프로젝트 상세 보기">${body}</a>`;
}

function contact() {
  return `<section class="section contact-section" id="contact" aria-labelledby="contact-title">
    <div class="section-heading reveal"><h2 id="contact-title">CONTACT</h2><p>채용 제안이나 궁금한 점이 있다면 편하게 연락해 주세요.</p></div>
    <div class="contact-split"><div class="contact-profile reveal"><div class="contact-portrait"><img src="assets/contact.png" width="1254" height="1254" loading="lazy" alt="노트북 앞에서 디자인을 고민하는 지혜의 일러스트"></div><div class="socials"><a href="https://www.instagram.com/__j1hy3/" target="_blank" rel="noopener noreferrer" aria-label="Instagram 새 탭에서 보기"><img src="assets/instagram.svg" width="22.5184" height="22.5184" alt=""></a><a href="#/about" aria-label="이력서 및 자기소개서 보기"><img src="assets/user.svg" width="27.0221" height="27.0221" alt=""></a></div><div class="contact-details"><a class="roll" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></div></div>
    <form class="contact-form reveal" action="${CONTACT_ENDPOINT}" method="POST" novalidate>
      <div class="field"><label for="name">Name</label><input id="name" name="name" placeholder="이름을 입력해 주세요" autocomplete="name" required maxlength="100" aria-describedby="name-error"><p class="field-error" id="name-error"></p></div>
      <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" placeholder="이메일을 입력해 주세요" autocomplete="email" required maxlength="254" aria-describedby="email-error"><p class="field-error" id="email-error"></p></div>
      <div class="field"><label for="service">Inquiry · 문의 유형</label><select id="service" name="service" required aria-describedby="service-error"><option value="">문의 유형 선택</option><option>채용 및 면접 제안</option><option>프로젝트 협업</option><option>기타 문의</option></select><p class="field-error" id="service-error"></p></div>
      <div class="field"><label for="message">Message</label><textarea id="message" name="message" placeholder="함께 나누고 싶은 이야기를 남겨주세요" required maxlength="4000" aria-describedby="message-error"></textarea><p class="field-error" id="message-error"></p></div>
      <div class="contact-security"><div class="contact-captcha"></div><p class="captcha-status" role="status" aria-live="polite"></p></div>
      <button class="cta" type="submit">Send Message ↗</button><p class="form-note">입력하신 이름·이메일·문의 내용은 Formspree를 통해 전달되며, 문의 답변에 사용됩니다. 스팸 방지를 위해 Cloudflare Turnstile을 사용합니다.</p><p class="form-status" role="status" aria-live="polite"></p>
    </form></div></section>`;
}

function footer() {
  return `<footer class="footer"><div class="footer-name" aria-label="Jihye Minⓜ"><span class="footer-letters" aria-hidden="true">${graphemes('Jihye Minⓜ').map(c=>`<span class="footer-letter${c==='ⓜ'?' footer-mark':''}">${c===' '?'&nbsp;':escapeHTML(c)}</span>`).join('')}</span></div><div class="footer-bottom"><p>Designed by <strong>MinJihye</strong></p><p><button type="button" class="roll" data-info="privacy">Privacy Policy</button> · <button type="button" class="roll" data-info="terms">Terms & Conditions</button></p><p><strong>© 2026</strong> All rights reserved</p></div></footer>`;
}

function landing() {
  const images=['branding','uiux','visual-ai','website'];
  return `<section class="hero hero--editorial" id="home" aria-label="디자이너 소개">
      <img class="hero-background" src="assets/hero-latest.png" width="2021" height="778" fetchpriority="high" alt="">
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="hero-content">
        <h1 class="hero-name">Jihye Min</h1>
        <p class="hero-description">브랜드와 사람을 이해하고,<br>경험을 디자인합니다.</p>
      </div>
      <div class="hero-footer"><div class="hero-footer-row">
        <p class="hero-role">BX & Brand Design · UI/UX Design · Web Design</p>
      </div></div>
    </section>
    <section class="section featured" id="work" aria-labelledby="work-title"><a class="section-heading reveal" href="#/work"><h2 id="work-title" class="roll">FEATURED PROJECTS</h2><p>브랜딩부터 웹, UI/UX까지 작업한 프로젝트</p></a><div class="project-grid">${projects.map((p,i)=>projectCard(p,i)).join('')}</div></section>
    <section class="home-about-section" id="about" aria-label="민지혜 소개">
      <div class="home-about-banner">
        <div class="home-about-identity">
          <img class="home-about-avatar" src="assets/home-about-avatar-20261211.png" width="240" height="240" loading="lazy" alt="민지혜 프로필 사진">
          <h2 class="home-about-name">민지혜 (Min Jihye)</h2>
          <ul class="home-about-tags" aria-label="디자인 분야"><li>BX Design</li><li>UI/UX</li><li>Web</li></ul>
        </div>
        <a class="home-about-button roll" href="#/about">ABOUT ME ↗</a>
      </div>
    </section>
    <section class="section" id="services" aria-labelledby="services-title"><div class="section-heading reveal"><h2 id="services-title">What I Do</h2><p>브랜드의 첫인상부터 상품을 만나는 화면까지</p></div><div class="service-grid">${services.map(([title,tags,desc],i)=>`<article class="service-card reveal" style="--delay:${i%2*.1}s"><div class="service-visual"><img src="assets/${images[i]}.png" width="${i===1?1672:1536}" height="${i===1?941:1024}" loading="lazy" alt="${escapeHTML(title)} 디자인 작업 이미지" data-parallax></div><h3>${escapeHTML(title)}</h3><div class="service-detail"><div class="tags">${tags.map(t=>`<span class="tag"><img src="assets/check.svg" width="24" height="24" alt="">${escapeHTML(t)}</span>`).join('')}</div><p>${escapeHTML(desc)}</p></div></article>`).join('')}</div></section>${contact()}${footer()}`;
}

function work() {
  return `<section class="section work-section" id="work"><div class="section-heading reveal"><h1 class="work-title">Selected Work</h1><p class="work-description">개인 작업과 팀 프로젝트를 모았습니다.</p></div><p class="work-year reveal">© 2026</p><div class="filters reveal" role="group" aria-label="프로젝트 카테고리">${['All','Branding','UI/UX Design','Website Design','Strategy & Research'].map((s,i)=>`<button type="button" class="roll" data-filter="${escapeHTML(s)}" aria-pressed="${i===0}">${escapeHTML(s)}</button>`).join('')}</div><div class="project-grid">${projects.map((p,i)=>projectCard(p,i,true)).join('')}</div><p class="empty-state" hidden>선택한 분야의 프로젝트가 아직 등록되지 않았습니다.</p></section>${contact()}${footer()}`;
}

function detailMeta(items) {return `<dl class="detail-meta reveal">${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;}
function caseNavigation(other) {const next=projects.find(p=>p.slug===other.toLowerCase()||p.name===other);return `<nav class="case-navigation section reveal" aria-label="다른 프로젝트 탐색"><a class="roll" href="#/work">← All Projects</a><a class="roll" href="#/work/${next?.slug||other.toLowerCase()}">Next / ${escapeHTML(next?.name||other)} ↗</a></nav>`;}

function portfolioCase(key) {
  const slug=key.replace(/-team$/, '');
  const project=projects.find(p=>p.slug===slug);
  const detail=CASE_STUDIES[key];
  const pages=PORTFOLIO_PAGES[key];
  const workLink='<a class="case-materials-link" href="#/work">← Work로 돌아가기</a>';
  const switchLink=`<a class="case-materials-link" href="${detail.switchHref}">${escapeHTML(detail.switchLabel)}</a>`;
  return `<article class="case-study portfolio-case${key.startsWith('dadok')?' dadok-preview':''}" id="case-top">
    <section class="section case-intro">
      <p class="case-eyebrow reveal">${escapeHTML(detail.eyebrow)}</p>
      <h1 class="work-title reveal">${escapeHTML(detail.title)}</h1>
      <p class="work-description reveal">${escapeHTML(detail.intro).replace(/\n/g,'<br> ')}</p>
      <div class="case-summary">${detailMeta(detail.meta)}<div class="case-materials-row"><p class="shared-role reveal">${escapeHTML(detail.note)}</p>${detail.workLinkOnTop?workLink:switchLink}</div></div>
    </section>
    <section class="portfolio-pages" aria-label="${escapeHTML(project.name)} ${escapeHTML(detail.materialsLabel||(key.endsWith('-team')?'팀 발표 자료':'개인 포트폴리오'))}">
      <h2 class="sr-only">${escapeHTML(project.name)} 케이스스터디 본문</h2>
      ${key==='dadok-team'?'<div class="dadok-board">':''}
      ${pages.map((page,i)=>`<figure class="portfolio-page"${page.frameWidth ? ` style="width:${page.frameWidth/1264*100}%;margin-top:${page.gap/1264*100}%"` : ''}><button type="button" class="portfolio-page-open" data-case-image="${key}" data-page-index="${i}" aria-label="${escapeHTML(page.alt)} 확대 보기"><img src="${page.src}" width="${page.width}" height="${page.height}" loading="${i===0?'eager':'lazy'}" decoding="async" alt="${escapeHTML(page.alt)}"></button></figure>`).join('')}
      ${key==='dadok-team'?'<p>© 2026 Concept project</p></div>':''}
    </section>
    <nav class="case-materials-bottom section" aria-label="개인 작업과 팀 자료 전환">${detail.extraReturn?workLink:''}${detail.bottomSwitchLabel?switchLink.replace(escapeHTML(detail.switchLabel),escapeHTML(detail.bottomSwitchLabel)):switchLink}</nav>
  </article>${caseNavigation(slug==='oliveyoung'?'ithinkso':'mova')}${contact()}${footer()}`;
}

function mova() {
  return renderMovaGallery()+caseNavigation('MOVERA')+contact()+footer();
}

function researchCard(label,title,body) {return `<div class="research-card"><p class="eyebrow">${label}</p><h3>${title}</h3><p>${body}</p></div>`;}
function scenarios(extra='') {return `<div class="scenario-list ${extra}">${[['01 / WORKDAY','출근길, 단정하게'],['02 / AFTER HOURS','퇴근 후, 가볍게'],['03 / WEEKEND','주말에도, 편안하게']].map(([a,b])=>`<div class="scenario"><p class="eyebrow">${a}</p><p>${b}</p></div>`).join('')}</div>`;}

function movera() {
  return `<article class="case-study movera">
<section class="section"><h1 class="work-title reveal">MOVERA</h1><p class="work-description reveal">한 벌을 출근부터 주말까지 어떻게 입을까?<br> 데일리웨어 브랜드 모베라를 기획했습니다.</p><dl class="detail-meta reveal"><div><dt>PROJECT</dt><dd>SPA 브랜드 기획</dd></div><div><dt>MY ROLE</dt><dd>리서치 · 브랜드 문구 기획</dd></div><div><dt>RESEARCH</dt><dd>경쟁사 5곳 · VOC 100건</dd></div><div><dt>OUTPUT</dt><dd>브랜드 문구 · 랜딩 시안</dd></div></dl>
<div class="movera-hero reveal"><img src="assets/movera-concept-20261215.png" width="2172" height="724" alt="재킷·티셔츠·니트 조끼와 함께 코디한 세 가지 셔츠" data-parallax><div class="movera-hero-content"><div class="movera-hero-copy"><p class="eyebrow">BRAND STRATEGY / CONCEPT PROJECT</p><h2>MOVERA</h2><h3>자주 입는 옷에는 이유가 있다.</h3><p>출근할 때도, 약속이 있는 날에도.<br>한 벌로 완성하는 다양한 코디를 제안합니다.</p></div><div class="movera-moments"><div class="scenario-list"><div class="scenario"><p class="eyebrow">01  /  WORKDAY</p><p>출근길, 단정하게</p></div><div class="scenario"><p class="eyebrow">02  /  AFTER HOURS</p><p>퇴근 후, 가볍게</p></div><div class="scenario"><p class="eyebrow">03  /  WEEKEND</p><p>주말에도, 편안하게</p></div></div></div></div></div></section>
<section class="section"><h2 class="reveal">문제 정의</h2><p class="detail-body read-text">이 옷, 회사에 입고 갔다가 저녁 약속에도 입을 수 있을까?</p><p class="muted reveal">옷을 고를 때 떠올리는 장면이 브랜드 첫 화면에도 보이는지 궁금했습니다.</p><div class="research-panel reveal"><h3 class="panel-title">브랜드가 보여주는 것과 고객이 이야기하는 것</h3><div class="research-grid three"><div class="research-card "><p class="eyebrow">01 / 경쟁사 첫 화면</p><h3>5개 브랜드 비교</h3><p>첫 화면에서는 할인 행사나<br> 시즌별 스타일이 눈에 띄었습니다.</p></div><div class="research-card "><p class="eyebrow">02 / 고객 리뷰</p><h3>VOC 100건</h3><p>100건 중 19건에서 고객이<br> 옷을 입는 상황을 언급했습니다.</p></div><div class="research-card "><p class="eyebrow">03 / 문제 가설</p><h3>한 벌, 세 가지 코디</h3><p>같은 옷을 여러 자리에서 입는<br> 모습을 보면 내 일상에 어울릴지<br> 가늠하기 쉬울 거라 생각했습니다.</p></div></div><p class="insight-strip">한 벌로 출근길부터 주말까지, 세 가지 코디를 보여주자.</p></div></section>
<section class="section"><h2 class="reveal">리서치</h2><p class="detail-body read-text">리뷰 100건 중 19건에서 옷을 입는 상황을 언급했습니다.</p><p class="muted reveal">SPA 브랜드 5곳의 첫 화면과 상품 리뷰 100건을 살펴봤습니다. 첫 화면은 2026.10.01 기준입니다.</p>
<div class="research-panel reveal"><h3 class="panel-title">A. 경쟁사 5곳의 첫 화면 비교</h3><div class="research-grid three competitor"><div class="research-card "><p class="eyebrow">3곳</p><h3>가격·행사 중심</h3><p>무신사 스탠다드 · 유니클로 · 탑텐</p></div><div class="research-card "><p class="eyebrow">1곳</p><h3>스타일 제안 중심</h3><p>스파오</p></div><div class="research-card "><p class="eyebrow">1곳</p><h3>프로젝트 콘텐츠 중심</h3><p>자라</p></div></div><p class="muted">비교한 첫 화면에서는 출근·이동·주말처럼 옷을 입는 상황을 중심으로 소개한 사례를 찾지 못했습니다.</p></div>
<div class="research-panel reveal"><h3 class="panel-title">B. 고객 리뷰 100건에서 자주 언급한 내용</h3><div class="research-grid two"><div class="research-card"><h3 class="panel-title">주요 언급 내용</h3><div class="bar-chart" role="img" aria-label="VOC 주요 카테고리: 착용 상황 19건, 핏·사이즈 15건, 착용감 14건, 품질 12건, 소재 12건, 코디·활용도 11건"><div class="bar-row"><span>착용 상황</span><span class="bar-track"><span class="bar" style="--bar:100.0%"></span></span><strong>19건</strong></div><div class="bar-row"><span>핏·사이즈</span><span class="bar-track"><span class="bar" style="--bar:78.94736842105263%"></span></span><strong>15건</strong></div><div class="bar-row"><span>착용감</span><span class="bar-track"><span class="bar" style="--bar:73.68421052631578%"></span></span><strong>14건</strong></div><div class="bar-row"><span>품질</span><span class="bar-track"><span class="bar" style="--bar:63.1578947368421%"></span></span><strong>12건</strong></div><div class="bar-row"><span>소재</span><span class="bar-track"><span class="bar" style="--bar:63.1578947368421%"></span></span><strong>12건</strong></div><div class="bar-row"><span>코디·활용도</span><span class="bar-track"><span class="bar" style="--bar:57.89473684210527%"></span></span><strong>11건</strong></div></div><p class="small muted">상위 6개 항목 · 리뷰마다 주요 내용 1개로 분류</p></div><div class="research-card voc-highlight"><h3 class="panel-title">가장 많이 언급한 내용: 착용 상황</h3><strong class="stat">19건</strong><p>긍정 8 · 중립 10 · 부정 1</p><p>19건 중 부정적인 리뷰는 1건이었습니다.<br> 나머지 18건은 긍정이나 중립에 해당했습니다.</p></div></div></div>
<div class="key-finding reveal"><p class="eyebrow">KEY FINDING</p><p>어떤 정보가 옷을 고르는 데 도움이 되고, 어떤 정보가 브랜드를 소개하기에 좋을까요?</p></div><p class="small muted reveal">출처: 프로젝트 팀 자체 조사 · 앱 리뷰, 국내 커뮤니티, SNS 등 VOC 100건<br>분석 결과는 수집한 첫 화면과 리뷰 표본을 기준으로 합니다.</p></section>
<section class="section movera-direction"><h2 class="reveal">디자인 방향 설정</h2><p class="detail-body read-text">핏과 사이즈를 먼저 살펴봤는데, 왜 첫 화면에는 코디를 담았을까요?</p><p class="muted reveal">사이즈가 맞지 않아 같은 옷을 다시 샀다는 후기가 있었습니다. 구매에 직접 영향을 준 만큼 핏과 사이즈를 먼저 검토했습니다.</p><div class="research-grid two direction-options reveal"><div class="research-card"><div class="direction-heading"><h3>핏과 사이즈</h3><strong>리뷰 15건</strong></div><p>평소 입는 사이즈를 골라도<br> 옷마다 길이와 품이 다릅니다.</p><p class="direction-action">상품 상세에서  →  실측과 착용 사진 확인</p></div><div class="research-card"><div class="direction-heading"><h3>착용 상황</h3><strong>리뷰 19건</strong></div><p>출근할 때 입은 옷을 저녁 약속에도 입으려면<br> 어떻게 코디하면 좋을까요?</p><p class="direction-action">첫 화면에서  →  상황별 코디 제안</p></div></div><p class="direction-note reveal">매장에서 일할 때도, 직접 옷을 살 때도 핏은 중요했습니다. 다만 제가 본 쇼핑몰에서는 핏과 사이즈를 첫 화면에 내세운 경우가 드물었습니다.<br> 핏은 상품별로 자세히 안내하는 편이 낫다고 봤습니다. 모베라의 첫 화면에는 이 옷을 입고 갈 만한 자리를 보여주기로 했습니다.</p></section>
<section class="section"><h2 class="reveal">전략</h2><p class="detail-body read-text">출근길과 저녁 약속, 주말 외출에 같은 옷을 입는다면?</p><p class="muted reveal">언제 입는지 먼저 쓰고, 그때 어울리는 옷차림을 한마디씩 덧붙였습니다.</p><div class="research-grid three strategy reveal"><div class="research-card compact-copy"><h3>01 / WORKDAY</h3><p>출근길, 단정하게</p><p class="muted">출근할 때</p></div><div class="research-card compact-copy"><h3>02 / AFTER HOURS</h3><p>퇴근 후, 가볍게</p><p class="muted">저녁 약속이 있을 때</p></div><div class="research-card compact-copy"><h3>03 / WEEKEND</h3><p>주말에도, 편안하게</p><p class="muted">쉬는 날 외출할 때</p></div></div><div class="research-panel reveal"><h3 class="panel-title">브랜드 콘셉트와 핵심 문구</h3><div class="research-grid two"><div class="research-card compact-copy"><p class="eyebrow">BRAND CONCEPT</p><h3>한 벌로 여러 코디를 제안하는 데일리웨어</h3><p>같은 옷도 함께 입는 옷에 따라 분위기가 달라집니다.</p></div><div class="research-card compact-copy"><h3>모베라  MOVERA</h3><h3>자주 입는 옷에는 이유가 있다.</h3><p>실용적인 · 편안한 · 담백한 · 트렌디한</p></div></div></div><p class="small muted reveal">브랜드 이름은 ChatGPT가 제안한 후보 중에서 골랐습니다.</p></section>
<section class="section"><h2 class="reveal">결과</h2><p class="detail-body read-text">첫 화면에 ‘오늘도 다른 옷처럼’이라는 문구를 넣었습니다.</p><p class="muted reveal">문구 옆에는 출근길, 퇴근 후, 주말에 어울리는 스타일을 한 줄씩 적었습니다.</p><div class="research-panel landing-concept reveal"><div class="concept-header"><strong>MOVERA</strong><span>LANDING PAGE / COPY DRAFT</span></div><div class="research-grid two"><div class="research-card"><h3>오늘도 다른 옷처럼</h3><p>출근부터 주말까지, 한 벌로 다양하게.<br>MOVERA가 제안하는 코디를 만나보세요.</p><span class="concept-cta">스타일 제안 보기</span></div><div class="scenario-list"><div class="scenario"><p class="eyebrow">01 / WORKDAY</p><p>출근길, 단정하게</p></div><div class="scenario"><p class="eyebrow">02 / AFTER HOURS</p><p>퇴근 후, 가볍게</p></div><div class="scenario"><p class="eyebrow">03 / WEEKEND</p><p>주말에도, 편안하게</p></div></div></div></div><p class="small muted reveal">브랜드 기획과 랜딩페이지 시안까지 진행했습니다.</p></section>
<section class="section"><h2 class="reveal">배운 점</h2><p class="detail-body read-text">처음에는 리뷰에서 가장 자주 나온 말에 눈이 갔습니다.</p><p class="muted reveal">리뷰를 다시 읽으며 옷을 입은 상황을 설명한 글과 실제로 불편을 겪은 글을 구분했습니다.</p><div class="research-grid two lessons reveal"><div class="research-card compact-copy"><h3>01 / 언급 횟수와 불만은 달랐습니다</h3><p>착용 상황을 언급한 19건 중 부정적인 글은 1건이었습니다.<br> 그래서 코디를 제안할 때 참고할 단서로 삼았습니다.</p></div><div class="research-card compact-copy"><h3>02 / 첫 화면은 시기에 따라 달라집니다</h3><p>다섯 브랜드의 첫 화면을 같은 날 비교했습니다.<br> 다른 시즌이나 행사 기간에는 구성이 달라질 수 있습니다.</p></div></div><div class="key-finding next-plan reveal"><p class="eyebrow">NEXT / 사용자 테스트 계획</p><h3>첫 화면을 보여주고 어떤 옷을 언제 입을 수 있을지 물어볼 계획입니다.</h3><div class="validation-questions"><span>01  어느 자리에 입고 싶나요?</span><span>02  어떤 코디를 더 보고 싶나요?</span><span>03  버튼을 누르면 뭐가 나올까요?</span></div></div><p class="small muted reveal">아직 사용자 테스트는 진행하지 않았습니다.</p></section>
</article>${caseNavigation('oliveyoung')}${contact()}${footer()}`;
}

let currentPage='',routeBusy=false,observer=null,reading=[],queuedNavigation=null;
const navigation=createPortfolioNavigation({history,location,storage:sessionStorage});
function captureNavigation(){
  navigation.capture({x:window.scrollX,y:window.scrollY,filter:main.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter||'All',filterScroll:main.querySelector('.filters')?.scrollLeft||0});
}
async function restoreNavigation(saved){
  if(currentPage==='work'){
    const button=[...main.querySelectorAll('[data-filter]')].find(n=>n.dataset.filter===saved.filter);
    button?.click();
    const filters=main.querySelector('.filters');if(filters)filters.scrollLeft=saved.filterScroll||0;
  }
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  window.scrollTo({left:saved.x||0,top:saved.y||0,behavior:'instant'});
}

function pageFromHash(hash){const path=hash.split('?')[0];if(path==='#/work/dadok/team')return 'dadok-team';if(path==='#/work/dadok')return 'dadok';return path==='#/work/oliveyoung/team'?'oliveyoung-team':path==='#/work/ithinkso/team'?'ithinkso-team':path==='#/about'?'about':path==='#/work/oliveyoung'?'oliveyoung':path==='#/work/ithinkso'?'ithinkso':path==='#/work/movera'?'movera':path==='#/work/mova'||path==='#/case'?'mova':path==='#/work'?'work':'home';}
function makeRolling(root=document){root.querySelectorAll('.roll:not([data-roll-ready])').forEach(el=>{const value=el.textContent.trim();el.dataset.rollReady='true';if(!el.hasAttribute('aria-label'))el.setAttribute('aria-label',value);const outer=document.createElement('span');outer.className='roll-text';outer.setAttribute('aria-hidden','true');let groups=[value];if(el.matches('[data-filter]')){outer.classList.add('multiline');if(value==='UI/UX Design')groups=['UI/UX','Design'];if(value==='Website Design')groups=['Website','Design'];if(value==='Strategy & Research')groups=['Strategy &','Research'];}let idx=0;for(const group of groups){const line=document.createElement('span');line.className='roll-line';graphemes(group).forEach(c=>{const letter=document.createElement('span');letter.className='roll-letter';letter.style.setProperty('--i',idx++);for(const cls of ['roll-front','roll-back']){const span=document.createElement('span');span.className=cls;span.textContent=c===' '?'\u00a0':c;letter.append(span);}line.append(letter);});outer.append(line);}el.replaceChildren(outer);});}
function splitReadText(el){el.setAttribute('aria-label',el.textContent);const fragment=document.createDocumentFragment();for(const node of [...el.childNodes]){if(node.nodeType===Node.ELEMENT_NODE){fragment.append(node.cloneNode(true));continue;}for(const word of (node.textContent||'').split(/(\s+)/)){if(!word)continue;if(/^\s+$/.test(word)){fragment.append(document.createTextNode(word));continue;}const group=document.createElement('span');group.className='read-word';group.setAttribute('aria-hidden','true');for(const char of graphemes(word)){const c=document.createElement('span');c.className='read-char';c.textContent=char;group.append(c);}fragment.append(group);}}el.replaceChildren(fragment);return {el,chars:[...el.querySelectorAll('.read-char')]};}
function initView(){main.querySelectorAll('.work-title').forEach(el=>{const label=el.textContent;el.setAttribute('aria-label',label);let i=0;el.innerHTML=label.split(' ').map(word=>'<span class="title-word" aria-hidden="true">'+graphemes(word).map(c=>'<span class="title-char" style="--i:'+(i++)+'">'+escapeHTML(c)+'</span>').join('')+'</span>').join(' ');});makeRolling();initFooterMotion();initGallery();observer?.disconnect();observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target);}},{threshold:.08,rootMargin:'0px 0px -5% 0px'});main.querySelectorAll('.reveal').forEach(el=>observer.observe(el));reading=[...main.querySelectorAll('.read-text')].filter(el=>!el.closest('#about')).map(splitReadText);initForm();updateScroll();document.title='민지혜 | 디자인 포트폴리오';document.body.dataset.page=currentPage;document.querySelectorAll('.header nav a').forEach(a=>{const active=a.getAttribute('href')===(currentPage==='home'?'#home':currentPage==='about'?'#/about':'#/work');if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
function render(page){currentPage=page;main.innerHTML=page==='about'?aboutPage():page==='work'?work():page==='mova'?mova():page==='movera'?movera():Object.hasOwn(CASE_STUDIES,page)?portfolioCase(page):landing();initView();}
async function go(hash,replace=false,traverse=false){
  if(routeBusy){queuedNavigation={hash,replace,traverse};return;}
  captureNavigation();
  routeBusy=true;
  const saved=navigation.start(hash,{replace,traverse});
  const targetPage=pageFromHash(hash);
  closeMenu();cursor.classList.remove('visible');
  try{
    if(targetPage!==currentPage){
      const cover=document.querySelector('.transition-cover');
      if(!reduceMotion.matches){cover.className='transition-cover enter';await new Promise(r=>setTimeout(r,450));}
      render(targetPage);
      window.scrollTo({top:0,behavior:'instant'});
      if(saved)await restoreNavigation(saved);
      if(!reduceMotion.matches){await new Promise(r=>requestAnimationFrame(r));cover.className='transition-cover exit';setTimeout(()=>{cover.className='transition-cover';},650);}
      main.focus({preventScroll:true});
    }else if(saved)await restoreNavigation(saved);
    if(!saved){
      if(hash==='#/about')window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
      else if(targetPage==='home'&&['#home','#about','#contact','#work'].includes(hash))main.querySelector(hash)?.scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth',block:'start'});
      else if(hash==='#contact')main.querySelector('#contact')?.scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'});
    }
  }finally{
    routeBusy=false;
    captureNavigation();
    const next=queuedNavigation;queuedNavigation=null;
    if(next)go(next.hash,next.replace,next.traverse);
  }
}
const toggle=document.querySelector('.menu-toggle'),mobileMenu=document.querySelector('.mobile-menu');
function closeMenu(){document.body.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','메뉴 열기');mobileMenu.inert=true;}
toggle.addEventListener('click',()=>{const open=!document.body.classList.contains('menu-open');document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');mobileMenu.inert=!open;if(open)setTimeout(()=>mobileMenu.querySelector('a').focus(),150);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus();}if(e.key==='Tab'&&document.body.classList.contains('menu-open')){const links=[toggle,...mobileMenu.querySelectorAll('a')];if(e.shiftKey&&document.activeElement===links[0]){e.preventDefault();links.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===links.at(-1)){e.preventDefault();links[0].focus();}}});
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(link&&link.getAttribute('href')!=='#main'&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();let hash=link.getAttribute('href');if(hash==='#contact'&&currentPage!=='home'){closeMenu();main.querySelector('#contact')?.scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'});return;}go(hash);}const filter=e.target.closest('[data-filter]');if(filter){main.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));const category=filter.dataset.filter;let shown=0;main.querySelectorAll('[data-project]').forEach(c=>{const p=projects.find(p=>p.slug===c.dataset.project);c.hidden=category!=='All'&&!p.categories.includes(category);if(!c.hidden){shown++;c.classList.remove('filter-enter');requestAnimationFrame(()=>c.classList.add('filter-enter'));}c.classList.add('in-view');});main.querySelector('.empty-state').hidden=shown>0;}const info=e.target.closest('[data-info]');if(info)showInfo(info.dataset.info);});
window.addEventListener('popstate',()=>go(location.hash||'#home',true,true));
window.addEventListener('hashchange',()=>{const hash=location.hash||'#home';if(hash!==navigation.hash)go(hash,true,true);});
window.addEventListener('pagehide',()=>{if(!routeBusy)captureNavigation();});
const dialog=document.querySelector('dialog');dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function showInfo(type){const messages={privacy:['Privacy Policy','문의 폼에 입력한 이름, 이메일, 문의 유형 및 문의 내용은 Formspree로 전송되어 저장되고 문의 수신 이메일로 전달됩니다. 작성한 내용은 문의 확인과 답변에 사용됩니다. 별도의 분석 쿠키는 사용하지 않습니다.'],terms:['Terms & Conditions','이 포트폴리오의 디자인과 콘텐츠를 무단으로 재배포하지 말아 주세요.'],instagram:['Instagram','Instagram 계정 링크를 준비하고 있습니다. 문의는 '+CONTACT_EMAIL+'으로 보내 주세요.'],profile:['Profile','프로필 링크를 준비하고 있습니다. 문의는 '+CONTACT_EMAIL+'으로 보내 주세요.'],youtube:['YouTube','YouTube 채널 링크를 준비하고 있습니다. 문의는 '+CONTACT_EMAIL+'으로 보내 주세요.']};const [title,body]=messages[type]||messages.profile;dialog.querySelector('h2').textContent=title;dialog.querySelector('p').textContent=body;dialog.showModal();}
function initForm(){
  const form=main.querySelector('.contact-form');if(!form)return;
  const fields=[...form.querySelectorAll('input[required],select[required],textarea[required]')];
  const status=form.querySelector('.form-status');
  const button=form.querySelector('[type=submit]');
  const security=ContactSecurity.bind(form);
  let sending=false;
  function validate(el){let error='';if(!el.value.trim())error=el.name==='service'?'문의 유형을 선택해 주세요.':'내용을 입력해 주세요.';else if(el.type==='email'&&!el.validity.valid)error='올바른 이메일 주소를 입력해 주세요.';el.setAttribute('aria-invalid',String(!!error));form.querySelector('#'+el.id+'-error').textContent=error;return !error;}
  fields.forEach(el=>{el.addEventListener('blur',()=>validate(el));el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')validate(el);if(!sending)status.textContent='';});});
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(sending)return;
    let valid=true;fields.forEach(el=>{if(!validate(el))valid=false;});
    if(!valid){form.querySelector('[aria-invalid=true]')?.focus();return;}
    const token=security.getToken();
    if(!token){status.textContent='스팸 방지 확인을 완료한 뒤 다시 전송해 주세요.';return;}
    const data=new FormData(form);
    data.set('cf-turnstile-response',token);
    data.set('subject','[포트폴리오 문의] '+data.get('service')+' — '+data.get('name'));
    sending=true;button.disabled=true;button.textContent='전송 중…';form.setAttribute('aria-busy','true');status.textContent='문의 내용을 전송하고 있습니다.';
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
      if(!response.ok)throw new Error('Submission failed');
      form.reset();fields.forEach(el=>el.removeAttribute('aria-invalid'));
      status.textContent='문의가 접수되었습니다. 남겨주신 이메일로 답변드리겠습니다.';
    }catch(error){
      status.textContent=error.name==='AbortError'?'응답이 지연되어 접수 여부를 확인하지 못했습니다. 잠시 후 다시 확인하거나 '+CONTACT_EMAIL+'으로 문의해 주세요.':'문의 전송에 실패했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도하거나 '+CONTACT_EMAIL+'으로 직접 보내 주세요.';
    }finally{
      clearTimeout(timeout);security.reset();sending=false;button.disabled=false;button.textContent='Send Message ↗';form.removeAttribute('aria-busy');
    }
  });
}
let pendingScroll=false;function updateScroll(){pendingScroll=false;const topButton=document.querySelector('.case-back-top');if(topButton)topButton.hidden=scrollY<700;document.querySelector('.header').classList.toggle('is-scrolled',scrollY>20);if(!reduceMotion.matches){main.querySelectorAll('[data-parallax]').forEach(img=>{const rect=img.parentElement.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight){const n=(innerHeight/2-rect.top-rect.height/2)/innerHeight;img.style.setProperty('--parallax',Math.max(-22,Math.min(22,n*32))+'px');}});}for(const {el,chars}of reading){const rect=el.getBoundingClientRect();const progress=reduceMotion.matches?1:Math.max(0,Math.min(1,(innerHeight*.92-rect.top)/(innerHeight*.42+rect.height)));chars.forEach((c,i)=>c.classList.toggle('is-lit',i/chars.length<progress));}}
addEventListener('scroll',()=>{if(!routeBusy)captureNavigation();if(!pendingScroll){pendingScroll=true;requestAnimationFrame(updateScroll);}},{passive:true});addEventListener('resize',updateScroll);
const cursor=document.querySelector('.project-cursor');let pointer={x:0,y:0},cursorPoint={x:0,y:0},cursorRAF=0;
function followCursor(){cursorPoint.x+=(pointer.x-cursorPoint.x)*.2;cursorPoint.y+=(pointer.y-cursorPoint.y)*.2;cursor.style.translate=`${cursorPoint.x}px ${cursorPoint.y}px`;if(cursor.classList.contains('visible'))cursorRAF=requestAnimationFrame(followCursor);else cursorRAF=0;}
document.addEventListener('pointermove',e=>{if(!finePointer.matches||reduceMotion.matches)return;pointer={x:e.clientX,y:e.clientY};const target=e.target.closest('[data-cursor]');if(target){cursor.querySelector('span').textContent=target.dataset.cursor;if(!cursor.classList.contains('visible')){cursorPoint={...pointer};cursor.classList.add('visible');}if(!cursorRAF)followCursor();}else cursor.classList.remove('visible');},{passive:true});document.addEventListener('pointerleave',()=>cursor.classList.remove('visible'));
const initialNavigation=navigation.read();
render(pageFromHash(location.hash));document.fonts.ready.then(async()=>{if(initialNavigation)await restoreNavigation(initialNavigation);else if(['#about','#contact'].includes(location.hash))main.querySelector(location.hash)?.scrollIntoView({behavior:'instant'});updateScroll();});

function initFooterMotion(){
  const name=main.querySelector('.footer-name');
  if(!name)return;
  const letters=[...name.querySelectorAll('.footer-letter')];
  // Fit the wide Michroma lettering without stretching it or clipping on mobile.
  const line=name.querySelector('.footer-letters');
  const fit=()=>{
    if(!name.isConnected){observer.disconnect();return;}
    const desired=parseFloat(getComputedStyle(name).fontSize);
    line.style.fontSize=desired+'px';
    const natural=letters.reduce((sum,letter)=>sum+letter.getBoundingClientRect().width,0);
    if(natural>name.clientWidth)line.style.fontSize=(desired*name.clientWidth/natural*.995)+'px';
  };
  const observer=new ResizeObserver(fit);
  observer.observe(name);
  document.fonts.ready.then(fit);
  let frame=0,point=null;
  const reset=()=>{point=null;cancelAnimationFrame(frame);frame=0;letters.forEach(c=>{c.style.removeProperty('transform');c.style.removeProperty('color');});};
  const paint=()=>{frame=0;if(!point||reduceMotion.matches)return;
    const rect=name.getBoundingClientRect();
    const radius=rect.width*.22;
    const dy=(point.y-(rect.top+rect.height/2))*.12;
    letters.forEach(c=>{
      const r=c.getBoundingClientRect();
      const strength=Math.max(0,1-Math.abs(point.x-(r.left+r.width/2))/radius);
      c.style.transform=`translateY(${dy*strength}px)`;
      c.style.color=`color-mix(in srgb, #fff ${strength*100}%, var(--muted))`;
    });
  };
  name.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduceMotion.matches)return;point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(paint);});
  name.addEventListener('pointerleave',reset);
  name.addEventListener('pointercancel',reset);
  reduceMotion.addEventListener('change',reset,{once:true});
}
