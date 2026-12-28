export type ProjectType = "Personal" | "Team";
export type Shot = { src: string; alt: string; caption: string };
export type Feature = {
  title: string;
  status: "구현" | "기획" | "진행 중" | "확인 전";
  owner?: "본인" | "팀";
};

function implementedFeatures(titles: string[]): Feature[] {
  return titles.map((title) => ({ title, status: "구현", owner: "본인" }));
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: string;
  type: ProjectType;
  dates: string;
  teamSize?: number;
  status: "completed" | "in-progress" | "unknown";
  visible: boolean;
  contribution?: string;
  tech: string[];
  images: Shot[];
  background?: string;
  features: Feature[];
  role?: string;
  architecture?: string;
  decisions?: string;
  aiUsage?: string;
  retrospective?: string;
  issues?: {
    title: string;
    problem: string;
    cause?: string;
    solution: string;
    result?: string;
    learning?: string;
  }[];
  links?: { github?: string; demo?: string; api?: string; docs?: string };
}
export const projects: Project[] = [
  {
    slug: "dealbridge",
    title: "DealBridge",
    summary: "업종·품목·지역으로 거래처를 찾고 업체끼리 1:1로 대화하는 B2B 서비스.",
    category: "B2B 거래처 탐색",
    type: "Team",
    teamSize: 4,
    dates: "2026.12.01 — 2026.12.20",
    status: "completed",
    visible: true,
    contribution:
      "국세청 API를 연동한 회원가입과 Spring Security 기반 세션 인증을 구현하고, 채팅 연결과 업체 신고·차단 기능을 맡았습니다. Docker Compose로 React 프론트엔드와 Spring Boot API, MySQL을 AWS EC2 인스턴스 한 대에 배포했습니다.",
    tech: [
      "React", "Java", "Spring Boot", "Spring Security", "JPA", "MySQL",
      "WebSocket", "STOMP", "Docker Compose", "AWS EC2",
    ],
    images: [
      {
        src: "/images/projects/dealbridge/home.jpg",
        alt: "DealBridge의 품목 검색창과 거래처 연결 안내가 있는 홈 화면",
        caption: "DealBridge 홈",
      },
      {
        src: "/images/projects/dealbridge/search.jpg",
        alt: "산업 분야, 품목, 지역, 거래 유형과 납품 방식으로 거래처를 찾는 화면",
        caption: "거래처 검색 필터",
      },
      {
        src: "/images/projects/dealbridge/signup.jpg",
        alt: "사업자등록번호, 대표자명과 개업일자를 입력하는 회원가입 2단계 화면",
        caption: "회원가입 · 업체 정보",
      },
    ],
    role: "4인 팀에서 인증, React 공통 기반, 채팅 소켓 연결과 보안을 맡았습니다. 회원가입·로그인 화면과 API를 연결했고, 메인 페이지의 신규 업체 목록과 업체 상세의 신고·차단 기능을 프론트엔드부터 서버까지 구현했습니다.",
    features: implementedFeatures([
      "영업 상태를 조회하고 사업자등록번호·대표자명·개업일자가 일치하면 계정과 업체 정보를 한 트랜잭션으로 저장",
      "API별 접근 권한과 CSRF 검증을 설정하고 공통 예외 처리기로 입력 오류 응답 형식 통일",
      "로그인한 사용자 정보로 채팅 송신자를 식별하고 STOMP에서 사용자별 메시지 큐 설정",
      "React 신고 폼과 차단·해제 버튼을 API에 연결하고 처리 결과를 업체 상세 화면에 반영",
    ]),
    architecture: "React의 AuthContext와 공통 API 클라이언트에서 인증 상태를 관리합니다. 채팅 전송 모듈은 STOMP 연결 전에 CSRF 토큰을 받아 연결 헤더에 넣고 사용자 전용 메시지 큐를 구독합니다. Spring Security에서 연결·전송·구독에 로그인 권한을 적용했습니다.",
    decisions:
      "메인에는 최근 가입한 업체 4곳을 보여줍니다. 가입 시각이 같을 때는 업체 ID가 큰 순서로 정렬해 조회할 때마다 순서가 바뀌지 않도록 했습니다.",
    links: { demo: "http://13.210.135.51" },
  },
  {
    slug: "deskpick",
    title: "DeskPick",
    summary:
      "구매 전에 모니터와 주변기기가 내 책상에 들어갈지 실제 치수로 확인하는 시뮬레이터.",
    category: "데스크테리어",
    type: "Personal",
    dates: "2026.10.25 — 2026.11.09",
    status: "completed",
    visible: true,
    contribution:
      "2D 배치 편집기와 계정별 저장 기능을 구현하고, 배포 후 사용자 피드백을 받아 개선했습니다.",
    tech: ["TypeScript", "React", "Supabase", "PostgreSQL", "Vitest", "Cloudflare Pages"],
    images: [
      {
        src: "/images/projects/deskpick/home.png",
        alt: "DeskPick 홈 화면",
        caption: "제품 탐색과 책상 꾸미기로 진입하는 홈 화면",
      },
      {
        src: "/images/projects/deskpick/signup.png",
        alt: "DeskPick 회원가입 화면 상단",
        caption: "회원가입 화면 상단",
      },
    ],
    background:
      "제품 사진만 보고 모니터와 주변기기가 책상 위에 함께 들어갈지 판단하기 어려웠습니다. 책상과 제품을 같은 축척으로 놓아 구매 전에 크기와 총예산을 확인할 수 있게 했습니다.",
    role: "개인 프로젝트로 서비스 기획과 구현을 담당했습니다.",
    features: implementedFeatures([
      "제품의 크기와 위치를 mm로 저장하고 화면 크기에 맞춰 픽셀로 변환",
      "편집 중인 배치를 sessionStorage에 보관해 새로고침 후 복원하고, 저장 실패 시 재시도 지원",
      "회전 후 경계 판정, 편집 이력, 계정별 저장, 3D 미리보기 등을 확인하는 테스트 97개를 Vitest로 작성",
    ]),
    architecture:
      "React 화면에서 배치를 편집하고 Supabase Auth와 PostgreSQL로 회원별 구성을 관리합니다.",
    issues: [
      {
        title: "드래그 전 위치로 한 번에 되돌리기",
        problem: "제품을 옮기기 전 위치로 한 번에 돌아가기 어려웠습니다.",
        cause: "제품을 한 번 옮겨도 드래그 중에는 좌표가 계속 바뀝니다.",
        solution:
          "드래그 시작부터 종료까지를 한 작업으로 묶어 최근 50개 작업을 취소하거나 다시 실행할 수 있게 했습니다.",
      },
    ],
    aiUsage:
      "ChatGPT와 기획서를 다듬으며 제품을 배치한 뒤 판매처로 이동하는 흐름을 데스크톱·모바일 시안으로 구체화했습니다. 첫 접속 지연과 운영비를 고려해 Cloudflare Pages와 Supabase를 선택했습니다. 코드 작성과 리팩터링에도 AI를 활용했고, 제품이 책상 끝에 딱 맞는 경우와 일부가 벗어나는 경우를 나눠 테스트했습니다.",
    links: {
      demo: "https://deskpick.pages.dev",
      docs: "https://deskpick.pages.dev/guide",
    },
  },
  {
    slug: "teample",
    title: "Teampl",
    summary:
      "대학 팀 프로젝트의 과제와 일정, 채팅, 공유 자료를 한곳에서 관리하는 협업 서비스.",
    category: "팀 협업",
    type: "Team",
    dates: "2026.03.01 — 2026.06.01",
    status: "completed",
    visible: true,
    contribution:
      "실시간 채팅과 공유 자료실을 만들고, 메시지·과제·파일을 한 번에 검색할 수 있도록 구현했습니다.",
    tech: ["React", "Express", "Socket.IO", "Prisma", "PostgreSQL", "KT Cloud", "Docker", "Nginx"],
    images: [
      {
        src: "/images/projects/teample/chat.png",
        alt: "메시지별 미열람 인원과 팀원의 접속 상태, 입력 중 표시가 보이는 Teampl 채팅방",
        caption: "실시간 팀 채팅",
      },
      {
        src: "/images/projects/teample/drive.png",
        alt: "폴더와 파일별로 업로드한 팀원을 확인하고 파일을 일괄 다운로드할 수 있는 자료실",
        caption: "공유 자료실",
      },
      {
        src: "/images/projects/teample/search.png",
        alt: "‘최종 발표’ 검색 결과를 할 일, 메시지, 자료로 나눠 보여주는 화면",
        caption: "통합 검색",
      },
    ],
    features: implementedFeatures([
      "채팅방에서 각 팀원이 마지막으로 읽은 메시지 ID를 기록해 메시지별 미열람 인원 계산",
      "Multer로 받은 파일은 KT Cloud Object Storage에 저장하고 원본 파일명, 업로더, 저장 경로는 PostgreSQL에서 관리",
      "검색 요청 시 서버에서 팀원 여부를 확인하고 해당 프로젝트의 자료만 조회",
    ]),
    architecture:
      "React와 Express가 Socket.IO로 메시지를 주고받습니다. 파일을 조회할 때는 Prisma로 저장 경로를 찾고 KT Cloud Object Storage에서 원본을 가져옵니다.",
    issues: [
      {
        title: "접속 중인 팀원이 표시되지 않던 문제",
        problem: "팀 목록에 실제 접속 상태가 제대로 표시되지 않았습니다.",
        cause:
          "사용자 정보와 팀원 목록을 받기 전에 채팅에 연결하면서 접속 상태가 누락됐습니다.",
        solution:
          "두 정보를 모두 받은 뒤 Socket.IO에 연결하도록 순서를 바꿔 해결했습니다.",
        learning:
          "연결과 화면 초기화가 의존하는 데이터를 먼저 확인하는 습관을 갖게 됐습니다.",
      },
    ],
  },
  {
    slug: "kiosk",
    title: "Kiosk",
    summary: "고객의 주문과 결제를 매장의 재고·발주 관리에 연결한 키오스크.",
    category: "키오스크 시스템",
    type: "Team",
    dates: "2025.09.01 — 2025.12.01",
    status: "completed",
    visible: true,
    contribution:
      "관리자 웹과 Express API를 연동하고, 레시피에 따른 재고 차감과 발주 추천, 매출 조회 기능을 구현했습니다.",
    tech: ["React Native", "Expo", "React", "Express", "Prisma", "PostgreSQL", "Jest"],
    images: [
      {
        src: "/images/projects/kiosk/availability.png",
        alt: "아메리카노 40잔, 초코 라떼 8잔 등 메뉴별 가격과 판매 가능 수량이 표시된 상품 관리 화면",
        caption: "메뉴별 판매 가능 수량",
      },
      {
        src: "/images/projects/kiosk/inventory.png",
        alt: "결제 후 남은 원두 0.76kg, 우유 3.6L 등 재료별 재고와 부족·주의·충분 상태를 보여주는 화면",
        caption: "결제 후 재고 현황",
      },
      {
        src: "/images/projects/kiosk/restock.png",
        alt: "눈 예보와 현재 재고를 반영해 원두 3팩과 우유 2팩을 추천하고 예상 배송일을 보여주는 화면",
        caption: "날씨 기반 발주 추천",
      },
    ],
    features: implementedFeatures([
      "메뉴별로 가장 먼저 소진되는 재료를 기준으로 판매 가능 수량을 계산하고 Jest로 검증",
      "결제 후 주문번호와 함께 재고 변동 이력을 저장해 어떤 주문에서 재료를 얼마나 썼는지 추적",
      "날씨 예보와 매장 재고로 발주할 재료를 추천하고 공급업체의 포장 단위에 맞춰 발주 수량 계산",
    ]),
    issues: [
      {
        title: "레시피와 재고의 단위가 다를 때",
        problem: "주문 수량에 맞춰 재료를 정확하게 차감해야 했습니다.",
        cause: "같은 재료도 레시피에 적힌 단위와 매장에서 재고를 관리하는 단위가 달랐습니다.",
        solution:
          "결제가 완료되면 메뉴 하나에 들어가는 재료의 양을 재고 단위로 환산한 뒤 주문 수량을 곱해 차감했습니다.",
      },
    ],
    architecture:
      "React Native·Expo 앱과 관리자 웹, Express 서버, PostgreSQL로 구성했습니다.",
  },
];
export const published = projects.filter((project) => project.visible);
