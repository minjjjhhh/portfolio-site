# Jihye Min Portfolio

Figma 작업대의 Home, Work, About와 프로젝트 상세를 구현한 정적 웹사이트입니다. `dist/`를 Cloudflare Pages에 배포합니다.

## 페이지

- Home: `#home`
- Work: `#/work`
- About: `#/about`
- MOVA: `#/work/mova`
- MOVERA: `#/work/movera`
- 올리브영 개인 작업 9장: `#/work/oliveyoung`
- 올리브영 팀 발표 29장: `#/work/oliveyoung/team`
- 아이띵소 개인 작업 22장: `#/work/ithinkso`
- 아이띵소 팀 발표 23장: `#/work/ithinkso/team`

Home·Work·About의 프로젝트 링크는 개인 작업을 먼저 엽니다. 개인·팀 자료는 상세 상단과 하단 버튼으로 오갈 수 있습니다. 장표는 기존 이미지 확대 보기에서 이전·다음 이동, 확대 및 드래그를 지원합니다. 다독도 개인 작업 상세로 연결됩니다.

## 실행과 검증

```sh
python3 -m http.server 4173 --directory dist
node --test tests/*.test.cjs
```

`dist/app.js`가 페이지 구성과 이동을, `portfolio-pages.js`가 개인·팀 장표 목록을, `portfolio-viewer.js`가 이미지 확대를 담당합니다. 기존 CSS와 모바일 레이아웃을 유지하며 개인·팀 자료 전환에 필요한 스타일은 `portfolio.css`에 한정했습니다.

## 문의

모든 페이지가 같은 채용용 Contact 함수를 사용합니다. 문의 유형은 채용 및 면접 제안·프로젝트 협업·기타 문의입니다. Formspree로 제출하며 Cloudflare Turnstile의 유효한 인증 토큰이 있어야 전송됩니다. 비밀 키는 웹사이트에 저장하지 않습니다. 실제 메일 전송은 배포 도메인에서 확인해야 합니다.

## DADOK 개인·팀 포트폴리오 · 공개

2026-12-16 사용자의 공개 요청에 따라 다독·About·Home 변경과 방문 위치 복원을 함께 배포합니다.

- 개인 상세: `http://127.0.0.1:4173/#/work/dadok` — Figma `8296:8483`의 개인 작업 21장.
- 팀 상세: `http://127.0.0.1:4173/#/work/dadok/team` — C안 섹션 `8218:225`의 23장. A·B안과 외부 메모는 제외합니다.
- 개인 장표는 `dist/assets/dadok-personal/page-01.png`~`page-21.png`에 원본 프레임 크기 1264×711로, 팀 장표는 `dist/assets/dadok-team-c/`에 1920×1080으로 관리합니다. 양쪽 모두 16:9이며 기존 확대 보기를 지원합니다.
- 순서·설명·원본 노드 ID는 `dist/portfolio-pages.js`의 `dadok` / `dadok-team` 목록에서 관리합니다.
- Home·Work·About → 개인 상세 → 팀 상세 순서로 연결됩니다. 팀 상세에서 개인 상세 및 Work로 돌아갈 수 있습니다.
- Home 표지는 배송 가방과 로고 이미지, Work 표지는 지하철 광고입니다. 도구 표기는 Figma · 생성형 AI입니다.
- 공개 호스트에서도 다독 개인·팀 경로를 열 수 있으며 COMING SOON 제한을 해제했습니다.
- 피그마 팀 상세 `8227:6462`에는 편집 가능한 C안 23장과 공통 Contact 컴포넌트를 사용했습니다.
- Home 순서는 **Hero → Featured Projects → About Me 띠배너 → What I Do → Contact → Footer**입니다.
- About 자기소개서의 프로젝트 경험 문구는 2026-12-16 피그마 수정본을 반영했습니다.

## 브라우저 뒤로가기 위치 복원

`dist/navigation-state.js`가 방문 기록별로 스크롤 위치를 저장합니다. 홈이나 Work에서 상세를 읽다가 브라우저 뒤로가기를 누르면 출발한 위치로 돌아오고, 앞으로가기를 누르면 상세에서 보던 위치를 복원합니다. Work 카테고리와 필터 막대 위치도 함께 복원합니다. 새 메뉴 클릭은 기존처럼 해당 페이지의 시작점으로 이동합니다.

데스크톱 홈과 모바일 Work에서 실제 클릭·뒤로가기를 검사했습니다. 홈 스크롤 2631px, 모바일 Work 1477px에서 출발해 같은 위치로 복원되었으며 UI/UX 필터도 유지되었습니다. 단위 검증은 반복된 같은 경로 방문, 뒤로·앞으로, 새로고침, 저장 공간 사용 불가를 포함합니다.

## Figma 정리 · 2026-12-14

기존 Home·Work·올리브영·아이띵소 중복 프레임을 새 채용용·개인 작업 프레임으로 교체했습니다. 기존 Contact 인스턴스는 데스크톱·모바일 모두 채용용 컴포넌트로 교체하고 이전 컴포넌트는 작업대에서 제거했습니다. 원본 프로젝트 자료와 기존 반응형 메모는 유지했습니다.

## MOVA·MOVERA 개편 · 2026-12-15

MOVA는 브랜드 콘셉트·아이덴티티·적용 목업·웹·모바일 디자인 순서로 정리했습니다. 추가된 디자인 화면 7개는 `assets/mova-recruit/`에서 불러오며 기존 이미지 확대 보기를 사용합니다. 6장 가로 갤러리는 유지합니다.

MOVERA는 새 문구와 디자인 방향 설정 섹션을 반영했습니다. VOC 수치와 차트는 유지하고, 상품 상세의 핏·사이즈 안내와 첫 화면의 상황별 코디 제안을 구분해 설명합니다. 두 상세 전용 스타일은 `case-recruit.css`에 있으며 기존 공통 반응형 규칙과 문의 기능을 사용합니다.

Figma의 이전 MOVA·MOVERA 프레임은 새 채용용 프레임으로 교체하고 Home·Work의 연결도 새 프레임으로 변경했습니다. 공개 경로는 동일합니다.
