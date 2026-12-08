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
  introduction: [
    "어릴 때부터 컴퓨터에서 마음에 드는 기능을 발견하면 어떻게 만들었는지 궁금했습니다. 그 궁금증으로 컴퓨터공학을 전공했고, 지금은 React와 Spring Boot로 웹 서비스를 만들고 있습니다.",
    "모르는 개념을 만나면 그 부분으로 돌아가 제 말로 설명할 수 있을 때까지 공부합니다. 팀 프로젝트에서 접속 상태가 잘못 표시됐을 때도 화면에 필요한 데이터와 연결 시점을 차례로 확인했습니다.",
  ],
  value: "오류가 생기면 데이터가 처음 예상과 달라진 지점부터 찾습니다.",
  resumePdf: "" as string,
  contacts: [
    { label: "GitHub" },
    { label: "Email" },
    { label: "Blog" },
  ] as Contact[],
};
export const education: Entry[] = [
  { title: "컴퓨터공학 전공" },
  { title: "국비지원 풀스택 개발자 교육 과정", date: "2026.12.23 종료 예정" },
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
