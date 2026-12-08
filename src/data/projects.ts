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
  featured: boolean;
  tech: string[];
  images: Shot[];
  background?: string;
  features: Feature[];
  role?: string;
  architecture?: string;
  decisions?: string;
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
    summary: "기업 인증과 상품 탐색, 채팅을 지원하는 B2B 거래 플랫폼.",
    category: "B2B 거래",
    type: "Team",
    dates: "2026.11 — 진행 중",
    status: "in-progress",
    visible: false,
    featured: false,
    tech: ["React", "Java", "Spring Boot", "Spring Security", "JPA", "MySQL"],
    images: [],
    role: "회원가입, 로그인, 세션 인증, 사용자 정보 조회, 사업자 검증, 공통 예외 처리 및 신고·차단 영역을 담당합니다.",
    features: [
      { title: "로그인 및 사용자 정보 조회", status: "구현", owner: "본인" },
      {
        title: "국세청 API 사업자 검증과 신고·차단",
        status: "진행 중",
        owner: "본인",
      },
      { title: "상품·업체 정보 관리 및 채팅", status: "진행 중", owner: "팀" },
    ],
    architecture:
      "React에서 Spring Boot REST API를 호출합니다. 인증 정보는 세션으로 관리하고 JPA로 MySQL에 접근합니다.",
  },
];
export const published = projects.filter((project) => project.visible);
