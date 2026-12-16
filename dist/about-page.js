'use strict';
const ABOUT_ENTRIES=[
  {
    "label": "2022.06 — 2026.06",
    "title": "TOPTEN · 부점장 / 점장",
    "body": "운영·재고·인원 관리, 직원 교육\n본사 매뉴얼을 매장 상황에 맞게 정리"
  },
  {
    "label": "2019.04 — 2021.11",
    "title": "대원유통 · 온라인 판매·경영지원",
    "body": "디지털프라자 율하점 근무\n상품 촬영·콘텐츠 제작·오픈마켓 운영"
  },
  {
    "label": "2012.11 — 2018.02",
    "title": "UNIQLO · 최종 SP",
    "body": "점장 지시 아래 운영 대행·지원\n직원 육성, 재고 보충·레이아웃 작업 지시"
  },
  {
    "label": "2026.08.06 — 2026.12.16 수료",
    "title": "오즈코딩스쿨\nAI BX 프로덕트 디자이너 캠프 1기",
    "body": "대구가톨릭대학교 컴퓨터공학과\n2009.03 — 2014.02 · 졸업"
  },
  {
    "label": "VOC 기반 UX/UI 리디자인",
    "title": "SKINSCAN",
    "body": "홈 배너·띠배너 제안"
  },
  {
    "label": "리브랜딩 · 공식몰 리디자인",
    "title": "ITHINKSO",
    "body": "브랜드 목업·SNS 카드"
  },
  {
    "label": "비즈니스 기반 신규 브랜드 런칭",
    "title": "DADOK 도서 대여 서비스",
    "body": "패키지 · 차량 래핑 ·\n옥외광고 시안 공동 제작"
  },
  {
    "label": "01 / 시작",
    "title": "오래된 관심을, 새로운 일로",
    "body": "중학생 때 Photoshop을 혼자 익혔습니다. 온라인 판매 업무에서 상품을 촬영하고 보정해 상품 이미지와 배너, 구매·배송 안내 이미지를 만들었습니다. \n오즈코딩스쿨 캠프에서는 브랜드 디자인과 Figma 화면 디자인을 배웠습니다."
  },
  {
    "label": "02 / 일하는 방식",
    "title": "설명에서 끝내지 않고, 직접 해볼 수 있게",
    "body": "오픈 인원이 두 명에서 한 명으로 줄었을 때는 본사 매뉴얼을 기준으로 시간대별 업무를 정리해, 혼자 오픈해도 따라가면 되는 루틴을 만들었습니다. \n엑셀 보고가 낯선 직원에게는 먼저 시범을 보여주고 직접 해보게 했습니다. 그날 바로 혼자 보고했습니다."
  },
  {
    "label": "03 / 프로젝트 경험",
    "title": "만드는 즐거움에서, 목적에 맞는 표현으로",
    "body": "세 프로젝트에서 팀원들과 자료를 조사하고 분석해 기획 방향을 정했습니다.\n올리브영 스킨스캔에서는 사용자가 홈 화면에서 서비스를 쉽게 발견할 수 있도록 캐러셀 배너와 띠배너를 제안했습니다.\n아이띵소 리브랜딩에서는 브랜드 목업과 SNS 카드를 제작했습니다.\n다독에서는 팀원과 함께 패키지, 차량 래핑, 옥외광고 시안을 제작하고 웹 화면과 문구를 보완했습니다.\n시안 제작에 AI를 활용했으며, 기획 의도에 맞게 결과물을 선별하고 수정했습니다."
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
          <h1 id="profile-title">매장에서 디자인으로 온<br>민지혜입니다.</h1>
          <p class="about-profile-description">매장에서는 운영과 직원 교육을, 온라인 판매 업무에서는 상품 이미지 제작을 맡았습니다.<br>오즈코딩스쿨 디자인 부트캠프를 수료하고 디자인 직무로 취업을 준비하고 있습니다.</p>
          <div class="about-identity"><h2>민지혜</h2><p class="about-english">MIN JIHYE</p><p class="about-job">브랜드·디지털 콘텐츠 디자인</p><a class="about-english" href="mailto:minjjjhhh@gmail.com">minjjjhhh@gmail.com</a></div>
        </div>
        <picture class="about-profile-picture"><source media="(max-width:700px)" srcset="assets/about-profile-mobile-clean-20261209.png"><img class="about-profile-photo" src="assets/about-profile-clean-20261209.png" width="376" height="483" alt="디자이너 민지혜 프로필 사진" fetchpriority="high"></picture>
      </div>
      <button type="button" class="about-pdf" disabled>이력서 · 자기소개서 PDF 준비 중</button>
    </section>
    <section class="about-resume" aria-label="경력과 교육">
      <div class="about-experience">${heading('EXPERIENCE','경력')}${ABOUT_ENTRIES.slice(0,3).map(item=>entry(item)).join('')}</div>
      <div class="about-learning"><div>${heading('EDUCATION','학력 및 교육')}${entry(ABOUT_ENTRIES[3])}</div>
        <div class="about-tools">${heading('TOOLS','활용 도구')}<p>Figma · 화면·브랜드 콘텐츠 디자인</p><p>ChatGPT · Midjourney · 시각 소스 제작·수정<br>생성형 AI · 시안·웹사이트 제작</p></div>
      </div>
    </section>
    <section class="about-selected" aria-labelledby="about-selected-title"><div class="about-section-heading"><p class="about-label">PROJECTS &amp; MY ROLE</p><h2 id="about-selected-title">프로젝트와 나의 역할</h2></div>
      <div class="about-work-list">${ABOUT_ENTRIES.slice(4,7).map((item,i)=>`<a class="about-work-link" href="#/work/${['oliveyoung','ithinkso','dadok'][i]}" aria-label="${item.title} 케이스스터디 보기">${entry(item)}</a>`).join('')}</div>
    </section>
    <section class="about-statement-page" aria-labelledby="statement-title">${heading('PERSONAL STATEMENT','자기소개서')}
      <h2 id="statement-title" class="about-statement-headline">온라인 판매 업무와 SPA 브랜드 점장을 거쳐, <br>부트캠프에서 디자인을 배웠습니다.</h2>
      <div class="about-essays">${ABOUT_ENTRIES.slice(7).map(item=>entry(item)).join('')}</div>
    </section>
  </article>${contact()}${footer()}`;
}
