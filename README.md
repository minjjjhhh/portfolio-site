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

Home·Work·About의 프로젝트 링크는 개인 작업을 먼저 엽니다. 개인·팀 자료는 상세 상단과 하단 버튼으로 오갈 수 있습니다. 장표는 기존 이미지 확대 보기에서 이전·다음 이동, 확대 및 드래그를 지원합니다. 다독은 준비 중 카드로 유지합니다.

## 실행과 검증

```sh
python3 -m http.server 4173 --directory dist
node --test tests/*.test.cjs
```

`dist/app.js`가 페이지 구성과 이동을, `portfolio-pages.js`가 개인·팀 장표 목록을, `portfolio-viewer.js`가 이미지 확대를 담당합니다. 기존 CSS와 모바일 레이아웃을 유지하며 개인·팀 자료 전환에 필요한 스타일은 `portfolio.css`에 한정했습니다.

## 문의

모든 페이지가 같은 채용용 Contact 함수를 사용합니다. 문의 유형은 채용 및 면접 제안·프로젝트 협업·기타 문의입니다. Formspree로 제출하며 Cloudflare Turnstile의 유효한 인증 토큰이 있어야 전송됩니다. 비밀 키는 웹사이트에 저장하지 않습니다. 실제 메일 전송은 배포 도메인에서 확인해야 합니다.

## Figma 정리 · 2026-12-14

기존 Home·Work·올리브영·아이띵소 중복 프레임을 새 채용용·개인 작업 프레임으로 교체했습니다. 기존 Contact 인스턴스는 데스크톱·모바일 모두 채용용 컴포넌트로 교체하고 이전 컴포넌트는 작업대에서 제거했습니다. 원본 프로젝트 자료와 기존 반응형 메모는 유지했습니다.

## MOVA·MOVERA 개편 · 2026-12-15

MOVA는 브랜드 콘셉트·아이덴티티·적용 목업·웹·모바일 디자인 순서로 정리했습니다. 추가된 디자인 화면 7개는 `assets/mova-recruit/`에서 불러오며 기존 이미지 확대 보기를 사용합니다. 6장 가로 갤러리는 유지합니다.

MOVERA는 새 문구와 디자인 방향 설정 섹션을 반영했습니다. VOC 수치와 차트는 유지하고, 상품 상세의 핏·사이즈 안내와 첫 화면의 상황별 코디 제안을 구분해 설명합니다. 두 상세 전용 스타일은 `case-recruit.css`에 있으며 기존 공통 반응형 규칙과 문의 기능을 사용합니다.

Figma의 이전 MOVA·MOVERA 프레임은 새 채용용 프레임으로 교체하고 Home·Work의 연결도 새 프레임으로 변경했습니다. 공개 경로는 동일합니다.
