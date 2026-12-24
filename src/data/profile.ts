export type Contact = { label: string; url?: string };
export type Entry = { title: string; date?: string; note?: string };
export type Skill = { name: string; usage?: string; status?: "사용" | "학습" };
export const profile = {
  name: "송상혁",
  english: "Song Sang Hyuk",
  initials: "SSH",
  role: "Software Developer",
  target: "Full-Stack Developer",
  major: "컴퓨터공학",
  core: ["React", "Java", "Spring Boot"],
  headline: "문제의 원인을 이해하고, 직접 해결하는 개발자.",
  summary:
    "React와 Spring Boot로 웹 서비스를 개발합니다. 특히 백엔드에서 사용자 권한을 확인하고, 주문과 재고처럼 서로 연결된 데이터를 일관되게 관리하는 데 관심이 있습니다.",
  introduction: "React와 Spring Boot로 웹 서비스를 만드는 송상혁입니다. DealBridge에서는 국세청 사업자 검증부터 회원가입, 세션 로그인까지 화면과 서버를 연결해 구현했습니다.",
  value: "오류가 생기면 데이터가 처음 예상과 달라진 지점부터 찾습니다.",
  resumePdf: "" as string,
  kakaoOpenProfile: "https://open.kakao.com/o/sf7GFfTi",
  contacts: [
    { label: "ssh09140@naver.com", url: "mailto:ssh09140@naver.com" },
    { label: "GitHub", url: "https://github.com/ssh09140" },
    { label: "Blog" },
  ] as Contact[],
};
export const education: Entry[] = [
  {
    title: "KH정보교육원 AX · React & Spring 풀스택 웹 개발자 양성과정",
    date: "2026.07.08 — 2026.12.23 수료",
  },
  {
    title: "KH정보교육원 데이터 분석 모델링 DBA의 첫걸음 SQL 마스터하기",
    date: "2026.06.11 — 2026.07.08 수료",
  },
];
export const experience: Entry[] = [];
export const activities: Entry[] = [];
export const certifications: { name: string; issuer: string; date: string }[] = [
  { name: "정보처리기사", issuer: "한국산업인력공단", date: "2026.12.18 합격" },
];
export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Frontend",
    items: [
      {
        name: "React",
        status: "사용",
        usage: "DeskPick 제품 탐색 및 배치 화면",
      },
      ...[
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React Native",
        "Expo",
      ].map((name) => ({ name })),
    ],
  },
  {
    group: "Backend",
    items: [
      {
        name: "Spring Security",
        status: "사용",
        usage: "DealBridge 로그인과 세션 관리",
      },
      ...[
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "Node.js",
        "Express",
        "Socket.IO",
      ].map((name) => ({ name })),
    ],
  },
  {
    group: "Database",
    items: [
      {
        name: "Supabase",
        status: "사용",
        usage: "DeskPick 회원 인증과 책상 구성 저장",
      },
      ...["MySQL", "PostgreSQL"].map((name) => ({ name })),
    ],
  },
  {
    group: "Infrastructure",
    items: ["Docker", "AWS", "Cloudflare Pages", "KT Cloud"].map((name) => ({ name })),
  },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "IntelliJ IDEA",
      "VS Code",
      "Postman",
      "Notion",
    ].map((name) => ({ name })),
  },
];
