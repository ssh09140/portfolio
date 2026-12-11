export type ProjectType = "Personal" | "Team";
export type Shot = { src: string; alt: string; caption: string };
export type Feature = {
  title: string;
  status: "구현" | "기획" | "진행 중" | "확인 전";
  owner?: "본인" | "팀";
};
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
    slug: "deskpick",
    title: "DeskPick",
    summary:
      "내 책상에 맞는 제품을 실제 치수로 배치해 보는 데스크 셋업 플래너.",
    category: "데스크테리어",
    type: "Personal",
    dates: "2026.10.25 — 2026.11.09",
    status: "completed",
    visible: true,
    contribution: "서비스 기획부터 실제 치수 기반 2D 배치와 구성 저장까지 구현했습니다.",
    tech: ["React", "Supabase"],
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
    features: [
      "제품 탐색과 판매처 연결",
      "실제 치수 기반 2D 배치·회전",
      "예상 가격 합계와 책상 구성 저장",
    ].map((title) => ({ title, status: "구현", owner: "본인" })),
    architecture:
      "React 화면에서 배치를 편집하고 Supabase Auth와 PostgreSQL로 회원별 구성을 관리합니다.",
    decisions:
      "제품 위치는 mm 단위로 저장하고 화면 크기에 따라 축척을 계산합니다. 같은 배치를 다른 화면에서도 실제 치수 기준으로 비교할 수 있습니다.",
    aiUsage:
      "첫 버전에서는 사용자가 제품을 골라 자기 책상에 놓아 보고, 구매는 판매처에서 하도록 범위를 정했습니다. 이 기준을 담은 기획서를 ChatGPT와 다듬고, 제품 목록과 책상 배치 화면의 데스크톱·모바일 시안을 요청했습니다. 배포 방식도 함께 비교했습니다. 이전 프로젝트에서 서버가 깨어나길 기다렸던 경험과 혼자 부담할 운영비를 고려해 Cloudflare Pages와 Supabase를 선택했습니다.",
    links: {
      demo: "https://deskpick.pages.dev",
      docs: "https://deskpick.pages.dev/guide",
    },
  },
  {
    slug: "teample",
    title: "Teample",
    summary:
      "팀원의 접속 상태와 실시간 대화를 한곳에서 확인하는 팀 협업 서비스.",
    category: "팀 협업",
    type: "Team",
    dates: "2026.03.01 — 2026.06.01",
    status: "completed",
    visible: true,
    tech: ["React", "Express", "Socket.IO", "KT Cloud"],
    images: [],
    features: [
      {
        title: "실시간 통신 및 팀원 접속 상태 관리",
        status: "구현",
        owner: "팀",
      },
    ],
    architecture:
      "React 클라이언트와 Express 서버가 Socket.IO로 실시간 이벤트를 교환합니다. KT Cloud를 활용했습니다.",
    issues: [
      {
        title: "접속 중인 팀원이 화면에 표시되지 않는 문제",
        problem: "팀 목록에 실제 접속 상태가 제대로 표시되지 않았습니다.",
        cause:
          "상태를 표시하는 데 필요한 사용자 정보와 팀원 목록의 수신 시점이 채팅 연결 초기화와 어긋났습니다.",
        solution:
          "사용자 정보와 팀원 목록을 모두 받은 뒤 실시간 채팅 연결을 초기화하도록 순서를 변경했습니다.",
        learning:
          "연결과 화면 초기화가 의존하는 데이터를 먼저 확인하는 습관을 갖게 됐습니다.",
      },
    ],
  },
  {
    slug: "kiosk",
    title: "Kiosk",
    summary: "키오스크 앱과 관리자 웹을 함께 구성한 팀 프로젝트.",
    category: "키오스크 시스템",
    type: "Team",
    dates: "2025.09.01 — 2025.12.01",
    status: "completed",
    visible: true,
    tech: ["React Native", "Expo", "Express", "PostgreSQL"],
    images: [],
    features: [
      {
        title: "키오스크 애플리케이션과 관리자 웹",
        status: "확인 전",
        owner: "팀",
      },
    ],
    architecture:
      "React Native·Expo 앱과 관리자 웹, Express 서버, PostgreSQL로 구성했습니다.",
  },
  {
    slug: "dealbridge",
    title: "DealBridge",
    summary: "업종·품목·지역으로 거래처를 찾고 업체 간 1:1 대화를 시작하는 B2B 서비스.",
    category: "B2B 거래처 탐색",
    type: "Team",
    teamSize: 4,
    dates: "2026.11 — 진행 중",
    status: "in-progress",
    visible: true,
    contribution: "국세청 API로 사업자 정보를 검증하고, 검증을 통과하면 계정과 업체 정보를 함께 저장하도록 구현했습니다. 세션 로그인과 채팅 소켓의 인증 처리를 맡았고, 메인에는 신규 업체 4곳을, 업체 상세에는 신고·차단 기능을 추가했습니다.",
    tech: ["React", "Java", "Spring Boot", "Spring Security", "JPA", "MySQL", "WebSocket", "STOMP"],
    images: [],
    role: "4인 팀에서 인증, React 공통 기반, 채팅 소켓 연결과 보안을 맡았습니다. 회원가입·로그인 화면과 API를 연결했고, 메인 페이지의 신규 업체 목록과 업체 상세의 신고·차단 기능을 프론트엔드부터 서버까지 구현했습니다.",
    features: [
      { title: "사업자 가입 — 국세청에서 사업자번호·대표자명·개업일자와 영업 상태를 확인한 뒤 계정과 업체를 한 트랜잭션으로 저장", status: "구현", owner: "본인" },
      { title: "세션 인증 — 로그인 후 인증 정보를 세션에 저장하고 React에서 내 정보 API로 로그인 상태 복원", status: "구현", owner: "본인" },
      { title: "신규 업체 — 등록 시각 기준 최근 4곳을 조회해 메인에 표시하고, 목록이 비거나 조회에 실패한 경우를 구분", status: "구현", owner: "본인" },
      { title: "업체 신고 — 상세 화면에서 신고 사유와 설명을 접수하고, 서버에서 자기 업체에 대한 신고를 거부", status: "구현", owner: "본인" },
      { title: "업체 차단 — 상대 업체의 차단 상태 조회·차단·해제를 연결하고 이미 차단한 업체에 대한 중복 요청 처리", status: "구현", owner: "본인" },
    ],
    architecture: "React의 AuthContext와 공통 API 클라이언트에서 인증 상태를 관리합니다. 채팅 전송 모듈은 STOMP 연결 전에 CSRF 토큰을 받아 연결 헤더에 넣고 사용자 전용 메시지 큐를 구독합니다. Spring Security에서 연결·전송·구독에 로그인 권한을 적용했습니다.",
    decisions: "신규 업체 목록은 등록 시각을 내림차순으로 정렬하고, 등록 시각이 같으면 업체 ID가 큰 순서로 최대 4곳을 조회합니다. 같은 시각에 여러 업체가 가입해도 메인 화면의 노출 순서가 일정합니다.",
  },
];
export const published = projects.filter((project) => project.visible);
