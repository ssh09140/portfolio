# Song Sang Hyuk · Portfolio

송상혁의 소개, 이력서, 프로젝트별 개발 경험을 담은 정적 웹사이트입니다. React, TypeScript, Vite, React Router, CSS Modules, Motion, Lucide React를 사용합니다. 콘텐츠와 폰트는 프로젝트에 포함되어 있습니다.

## 로컬에서 열기

Node.js 22.12 이상과 npm이 필요합니다. 압축을 풀고 `package.json`이 있는 폴더에서 실행합니다.

```bash
npm ci
npm run dev
```

터미널에 출력되는 Local 주소를 엽니다. 의존성을 변경할 때는 `npm install`을 사용합니다. 프로덕션 결과를 점검할 때는 다음 명령을 실행합니다.

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

`dist/`에 배포할 파일이 생성됩니다. 미리보기 서버에서는 상세 페이지 주소를 직접 열면 홈의 해당 프로젝트로 이동합니다.

## 파일 안내

| 경로 | 내용 |
| --- | --- |
| src/pages/ | 원페이지 홈, 이력서, 404 |
| src/components/ | 공통 레이아웃, 모바일 메뉴, 프로젝트 카드, 링크, 이미지 갤러리 |
| src/data/profile.ts | 이름, 연락처, 소개, 기술, 교육, 경력, 자격증, PDF 경로 |
| src/data/projects.ts | 프로젝트 유형 정의와 전체 프로젝트 데이터 |
| src/styles/base.css | 테마 변수, 자체 호스팅 폰트, 공통 글꼴, 기본 스타일 |
| src/styles/Site.module.css | 페이지 구성, 반응형 스타일, 인터랙션, 인쇄 |
| public/ | 공개 이미지, 파비콘, 공유 이미지, robots.txt |
| index.html, vite.config.ts | 초기 테마, 공유 메타데이터, 빌드 및 사이트맵 |

## 내 정보 편집

- **이름·소개·연락처**는 `profile`에서 변경합니다. `contacts`의 GitHub, Email, Blog 항목에 `url`을 채우면 관련 링크가 표시됩니다. 이메일에는 `mailto:` 주소를 사용합니다. 등록한 연락처는 Contact 푸터에 표시됩니다.
- **기술**은 `skills`에서 분류별로 추가합니다. 예를 들어 `{ name: 'React', status: '사용', usage: 'DeskPick 제품 탐색 화면' }`으로 기록합니다. `status`는 사용 또는 학습이고, 설명과 상태는 선택 사항입니다.
- **학력·교육·경력·활동**은 `education`, `experience`, `activities`에 제목, 기간, 설명을 추가합니다. **자격증**은 `certifications`에 이름, 발급기관, 취득일을 입력합니다. 비어 있는 목록은 표시하지 않습니다.
- **PDF**는 `public/resume.pdf`에 넣고 `profile.resumePdf`를 `'/resume.pdf'`로 설정합니다. 열람·다운로드가 활성화됩니다. 등록 전에도 Resume 페이지의 인쇄 버튼으로 브라우저의 PDF 저장을 사용할 수 있습니다.

## 프로젝트와 이미지

1. `projects.ts`의 `Project` 타입에 맞춰 항목을 추가합니다. 영문 소문자와 하이픈으로 고유한 `slug`를 지정합니다.
2. `visible`을 켜면 목록, 필터, 프로젝트 앵커, 이력서에 반영됩니다. 홈의 Portfolio에는 공개 프로젝트가 모두 표시되고, `contribution`이 있으면 본문에 담당 내용도 표시됩니다. 표시 설정은 화면 노출을 제어합니다. 비공개 정보나 자격 증명은 프론트엔드 데이터에 넣지 않습니다.
3. 스크린샷은 `public/images/projects/<slug>/`에 넣고 `images`에 `src`, `alt`, `caption`을 등록합니다. 첫 이미지는 대표 이미지로 쓰이고 나머지는 갤러리에 추가됩니다. 이미지를 누르면 확대되며 좌우 방향키로 이동하고 Esc로 닫을 수 있습니다.
4. `links.github`, `links.demo`, `links.api`, `links.docs`는 확인한 HTTP(S) 주소만 입력합니다. 등록 전에는 해당 링크를 숨깁니다.
5. 기능은 `features`에서 구현·기획·진행 중·확인 전, 본인·팀을 구분합니다. 프로젝트 배경, 담당 역할, 기술 선택 이유, 시스템 구성, 회고는 관련 자료가 있을 때 추가합니다. 문제 해결 기록은 `issues`의 문제, 원인, 해결, 결과, 배운 점 항목을 사용합니다.

### 프로젝트별 이미지 출처

- DealBridge는 로컬에서 홈, 거래처 검색, 회원가입 화면을 캡처했습니다.
- DeskPick 대표 이미지와 회원가입 화면은 해당 프로젝트의 `docs/screenshots` 자료입니다. 배포 및 가이드 주소와 구현 내용은 해당 프로젝트 README를 기준으로 작성했습니다.
- Teampl은 `Teampl-captures`의 실시간 채팅, 공유 자료실, 통합 검색 화면을 사용합니다. 기존 링크를 유지하기 위해 `teample` 슬러그를 그대로 씁니다.
- Kiosk는 `captures/screens`에서 메뉴별 판매 가능 수량, 결제 후 재고 현황, 날씨 기반 발주 추천 화면을 가져왔습니다. 테스트 데이터를 사용한 관리자 화면으로, 결제와 발주는 모의 상황입니다.

## 디자인 수정

색상은 `base.css`의 `:root`와 `:root[data-theme=dark]`에서 변경합니다. 다크 모드의 배경은 #222222, 강조색은 #DDDDDD입니다. 첫 방문 시 시스템 테마를 적용하며 선택한 테마는 브라우저에 저장됩니다. 모션 감소 설정을 지원합니다.

## Cloudflare Pages 배포

1. 프로젝트 파일을 본인의 GitHub 저장소에 올립니다. 소스 배포 기준 루트는 `package.json`이 있는 폴더입니다.
2. Cloudflare에서 Pages 프로젝트를 만들고 해당 Git 저장소를 연결합니다.
3. 프로젝트 이름은 `song-sang-hyuk`을 후보로 사용하고 사용 가능 여부를 확인합니다. 프로덕션 브랜치는 `main`, 프레임워크는 React (Vite), 빌드 명령은 `npm run build`, 출력 폴더는 `dist`로 설정합니다. 저장소 최상단에 프로젝트가 있으면 루트 디렉터리는 기본값을 씁니다. 상위 폴더 전체를 저장소로 올렸다면 상대 경로 `portfolio`를 지정합니다.
4. 빌드 환경의 Node 버전은 로컬과 맞춥니다. 첫 배포 후 프로덕션 브랜치에 푸시하면 Pages에서 다시 빌드합니다.
5. 배포 주소에서 `/projects/deskpick`을 직접 열고 새로고침으로 확인합니다. Cloudflare Pages의 기본 SPA fallback을 사용합니다. 최상위 `404.html`을 추가하면 이 동작이 달라집니다. 정의되지 않은 URL은 React의 Not Found 화면을 표시합니다.

### 도메인과 검색

Pages 프로젝트의 Custom domains에서 사용할 도메인을 연결하고 안내된 DNS 레코드를 설정합니다. 최종 프로덕션 주소가 확정되면 환경 변수 `VITE_SITE_ORIGIN`에 프로토콜을 포함한 사이트 주소를 넣고 다시 빌드합니다. 공개 경로로 구성한 `sitemap.xml`과 절대 주소의 Open Graph 이미지가 생성됩니다. 해당 사이트맵을 검색엔진에 제출할 수 있습니다. 공유 이미지에는 `public/share.png`를 사용합니다.

페이지 이동 시 제목과 설명은 바뀝니다. JavaScript를 실행하지 않는 SNS 크롤러에는 공통 미리보기가 표시됩니다. 프로젝트별 공유 카드가 필요해지면 빌드 시 공개 경로를 프리렌더링할 수 있습니다.

[Cloudflare Pages 정적 파일 및 SPA 동작](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [사용자 도메인 연결](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## 공개 전 입력할 자료

- 본인 이메일, GitHub 프로필과 저장소, 기술 블로그 URL
- 실제 이력서 PDF, 공개할 학교·교육기관·경력·자격증
- Teampl·Kiosk의 배포 링크, 정확한 개인 담당 범위
