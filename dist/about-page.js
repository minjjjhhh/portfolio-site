'use strict';
const ABOUT_ENTRIES=[
  {
    "label": "2022.06 — 2026.06",
    "title": "TOPTEN · 부점장 → 점장",
    "body": "매장 운영 총괄 · 직원 교육 · 업무 루틴 정리"
  },
  {
    "label": "2019.04 — 2021.11",
    "title": "대원유통 · 디지털프라자 율하점",
    "body": "상품 촬영·이미지 제작 · 온라인 판매 운영"
  },
  {
    "label": "2012.11 — 2018.02",
    "title": "UNIQLO · 최종 SP",
    "body": "점장 대행업무 · 매장 운영 지원 · 재고 · 레이아웃 지시"
  },
  {
    "label": "2026.08 — 2026.12 · 수료",
    "title": "오즈코딩스쿨\nAI BX 프로덕트 디자이너 캠프 1기",
    "body": "2009.03 — 2014.02\n대구가톨릭대학교 컴퓨터공학과 졸업"
  },
  {
    "label": "VOC 기반 UX/UI 리디자인",
    "title": "SKINSCAN",
    "body": "홈 배너·띠배너 제안 · 팀 발표자료 정리"
  },
  {
    "label": "리브랜딩 · 공식몰 리디자인",
    "title": "ITHINKSO",
    "body": "브랜드 목업·SNS 카드 · 발표자료 정리"
  },
  {
    "label": "도서 대여·독서 기록 서비스",
    "title": "DADOK",
    "body": "UI·UX 화면·문구 보완 · 팀원 지원 · 진행 중"
  },
  {
    "label": "MIN JIHYE / 자기소개",
    "title": "오래된 관심을, 새로운 일로",
    "body": "중학생 때부터 Photoshop을 혼자 익혔습니다. 온라인 판매 업무에서 상품을 촬영하고 보정해 상품 이미지와 배너, 구매·배송 안내 이미지를 만들었고, 지금은 오즈코딩스쿨 캠프에서 디자인을 배우고 있습니다."
  },
  {
    "label": "MIN JIHYE / 자기소개",
    "title": "설명에서 끝내지 않고, 직접 해볼 수 있게",
    "body": "오픈 인원이 두 명에서 한 명으로 줄었을 때는 본사 매뉴얼을 기준으로 시간대별 업무를 정리해, 혼자 오픈해도 따라가면 되는 루틴을 만들었습니다. 엑셀 보고가 낯선 직원에게는 먼저 시범을 보여주고 직접 해보게 했습니다. 그날 바로 혼자 보고했습니다."
  },
  {
    "label": "MIN JIHYE / 자기소개",
    "title": "만드는 즐거움에서, 목적에 맞는 표현으로",
    "body": "올리브영 스킨스캔에서는 홈 광고가 넘어가도 기능을 발견하도록 띠배너를 제안했습니다. 아이띵소 리브랜딩에서 맡은 건 목업과 SNS 카드입니다. 다독은 지금 진행 중이고, UI/UX 담당 팀원을 도와 화면과 문구를 고치고 있습니다. 시안은 AI의 도움을 받아 만들었고, 나온 결과는 하나씩 확인해서 고칠 곳을 짚었습니다."
  }
];
function aboutPage(){
  const multiline=value=>escapeHTML(value).replace(/\n/g,'<br>');
  const entry=(item,extra='')=>`<article class="about-entry ${extra}"><p class="about-label">${escapeHTML(item.label)}</p><h3>${multiline(item.title)}</h3><p class="about-entry-body">${multiline(item.body)}</p></article>`;
  const heading=(label,title)=>`<div class="about-section-heading"><p class="about-label">${label}</p><h2>${title}</h2></div>`;
  return `<article class="about-page" aria-label="민지혜 소개">
    <section class="about-profile" aria-labelledby="profile-title">
      <div class="about-profile-grid">
        <div class="about-profile-copy"><p class="about-label">ABOUT / MIN JIHYE</p>
          <h1 id="profile-title">현장의 경험을,<br>시각적인 표현으로.</h1>
          <p class="about-profile-description">상품을 직접 촬영하고 콘텐츠를 만들었던 경험,<br>매장 운영의 기준을 정리하고 전달했던 경험을 바탕으로 디자인을 배우고 있습니다.</p>
          <div class="about-identity"><h2>민지혜</h2><p class="about-english">MIN JIHYE</p><p class="about-job">브랜드·디지털 콘텐츠 디자인</p><a class="about-english" href="mailto:minjjjhhh@gmail.com">minjjjhhh@gmail.com</a></div>
        </div>
        <picture class="about-profile-picture"><source media="(max-width:700px)" srcset="assets/about-profile-mobile-20261209.png"><img class="about-profile-photo" src="assets/about-profile-20261209.png" width="376" height="483" alt="디자이너 민지혜 프로필 사진" fetchpriority="high"></picture>
      </div>
      <button type="button" class="about-pdf" disabled>이력서 · 자기소개서 PDF 준비 중</button>
    </section>
    <section class="about-resume" aria-label="경력과 교육">
      <div class="about-experience">${heading('EXPERIENCE','현장에서 쌓은 경험')}${ABOUT_ENTRIES.slice(0,3).map(item=>entry(item)).join('')}</div>
      <div class="about-learning"><div>${heading('EDUCATION','디자인 교육')}${entry(ABOUT_ENTRIES[3])}</div>
        <div class="about-tools">${heading('TOOLS &amp; PRACTICE','활용 도구')}<p>Figma · ChatGPT · Midjourney</p><p>Codex를 활용한 시안·웹사이트 제작</p></div>
      </div>
    </section>
    <section class="about-selected" aria-labelledby="about-selected-title"><div class="about-section-heading"><p class="about-label">SELECTED WORK</p><h2 id="about-selected-title">프로젝트에서 이어간 경험</h2></div>
      <div class="about-work-list">${ABOUT_ENTRIES.slice(4,7).map((item,i)=>i<2?`<a class="about-work-link" href="#/work/${i===0?'oliveyoung':'ithinkso'}" aria-label="${item.title} 케이스스터디 보기">${entry(item)}</a>`:entry(item,'about-work-pending')).join('')}</div>
    </section>
    <section class="about-statement-page" aria-labelledby="statement-title">${heading('PERSONAL STATEMENT','자기소개서')}
      <h2 id="statement-title" class="about-statement-headline">경험을 정리하고, 끝까지 다듬는 사람입니다.</h2>
      <p class="about-statement-intro">익숙한 업무를 더 쉽게 수행하도록 정리해 온 경험을 바탕으로,<br>이제는 목적에 맞는 시각 표현을 배우고 있습니다.</p>
      <div class="about-essays">${ABOUT_ENTRIES.slice(7).map(item=>entry(item)).join('')}</div>
    </section>
  </article>${contact()}${footer()}`;
}
