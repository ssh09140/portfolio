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
    "컴퓨터공학을 전공하고 개인·팀 프로젝트로 웹 서비스를 만들었습니다. 화면에서 보이는 결과가 어떤 요청과 데이터를 거쳐 만들어지는지 살펴보는 걸 좋아합니다.",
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
  { title: "국비지원 풀스택 개발자 교육 과정", date: "2026.12.23 수료 예정" },
];
export const experience: Entry[] = [];
export const activities: Entry[] = [];
export const certifications: { name: string; issuer: string; date: string }[] =
  [];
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
    items: ["Docker", "Cloudflare Pages", "KT Cloud"].map((name) => ({ name })),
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
