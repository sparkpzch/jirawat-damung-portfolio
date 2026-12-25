export interface Project {
  id: string;
  title: string;
  period?: string;
  description: string;
  image: string;
  images?: string[];
  tags: string[];
  github?: string;
  info?: string;
  /** Translation key for the `info` button; defaults to a generic "More Information". */
  infoLabel?: string;
  featured?: boolean;
  badge?: string;
  prizeLinks?: { label: string; href: string }[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialUrl: string;
}

/** Groups experiences by where/how the work happened, so the timeline can
 *  show a per-group duration summary instead of one long undifferentiated list. */
export type ExperienceGroupId =
  | "thesis"
  | "internship"
  | "cosi"
  | "outsource"
  | "competitions";

export interface ExperienceGroup {
  id: ExperienceGroupId;
  label: string;
  org: string;
  duration: string;
}

export interface Experience {
  id: string;
  groupId: ExperienceGroupId;
  /** Links this experience to its canonical Project entry so clicking either
   *  section opens the exact same unified DetailModal. */
  projectId?: string;
  title: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
  image: string;
  /** "contain" for wordmark/logo images that would lose their subject to an
   *  object-cover crop (e.g. a wide client logo); defaults to "cover" for
   *  regular screenshots and photos. */
  imageFit?: "cover" | "contain";
  images?: string[];
  award?: string;
  prizeLinks?: { label: string; href: string }[];
  links?: { label: string; href: string }[];
}

export const navLinks = [
  { label: "About", targetId: "about" },
  { label: "Experience", targetId: "experience" },
  { label: "Projects", targetId: "projects" },
  { label: "Skills", targetId: "skills" },
  { label: "Contact", targetId: "contact" },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/sparkpzch",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jirawat-damang",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:jirawatdamang@gmail.com",
    icon: "email",
  },
];

export const highlights = [
  {
    icon: "coding",
    title: "Coding Skills",
    description:
      "C#, TypeScript, and Python, Next.js, Unity, AWS, AI integration and more",
  },
  {
    icon: "learning",
    title: "Continuous Learning",
    description:
      "I enjoy learning new technologies to constantly improve my skills and create better software",
  },
  {
    icon: "teamwork",
    title: "Teamwork & Collaboration",
    description:
      "Experienced in working with experts from different fields to turn their ideas into working software",
  },
];

export const skillCategories = [
  {
    title: "Web Development & Frameworks",
    skills: [
      "JavaScript",
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      ".NET",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    title: "DevOps & Infrastructure",
    skills: [
      "Docker",
      "AWS",
      "Google Cloud",
      "Firebase",
      "Git",
      "CI/CD",
      "Cloudflare",
      "NeonDB",
    ],
  },
  {
    title: "Game & Interactive Media",
    skills: ["C#", "Unity", "Unreal Engine", "Lua"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "LLM Fine-Tuning",
      "Ollama",
      "LMStudio",
      "llama.cpp",
    ],
  },
  {
    title: "AI Agents & LLM Engineering",
    skills: [
      "AI Agents",
      "RAG",
      "Multi-Model Orchestration",
      "Prompt Engineering",
      "MCP",
      "Hermes",
      "OpenCode",
    ],
  },
  {
    title: "Cybersecurity & Networking",
    skills: ["Network Security", "Penetration Testing", "Kali Linux", "Linux"],
  },
];

export const certificates: Certificate[] = [
  {
    id: "cert-1",
    title: "Software Development with ChatGPT: Generating Code with AI",
    issuer: "Coursera Project Network",
    issued: "Apr 2025",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/K2YQQMPE91BD",
  },
  {
    id: "cert-2",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    issued: "Dec 2024",
    credentialUrl:
      "https://learn.nvidia.com/certificates?id=f53iMV3ER7O_GigZmBTbYA",
  },
];

export const projects: Project[] = [
  {
    id: "proj-10",
    title: "NovarQuiz: Branching Quiz Web App",
    period: "Apr 2026 - Dec 2026",
    description:
      "My senior thesis project built with Novartis for doctors and healthcare staff. I made a web app with Next.js, React, PostgreSQL, and Firebase where hosts can run live quiz rooms and players join by QR code or link. Questions can branch based on each answer, and the app also supports video questions, live scoreboards, and short AI summaries with Gemini. Admins can create quizzes visually, check user stats on a dashboard, and keep accounts safe with Firebase Auth.",
    image: "/images/project-novarquiz-analytics.jpg",
    images: [
      "/images/project-novarquiz-analytics.jpg",
      "/images/project-novarquiz.jpg",
      "/images/project-novarquiz-admin.jpg",
    ],
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Firebase", "Gemini AI"],
    github: "https://github.com/sparkpzch/novarquiz-website",
    info: "https://novarquiz-website-sg--novartis-decisionlab.asia-southeast1.hosted.app",
    infoLabel: "projects.visit",
  },
  {
    id: "proj-9",
    title: "Aunda: AI Penetration Testing Agent",
    period: "Jun 2026 - Jul 2026",
    description:
      "A local penetration testing AI agent built during a research internship at Kanagawa Institute of Technology. Fine-tuned Qwen3.5-9B (QLoRA) on 13,708 security records from ExploitDB, Nuclei, MITRE ATT&CK, and PayloadsAllTheThings, paired with a Kali Linux CLI tool that asks for human approval before running commands, blocks dangerous commands, and checks real output to catch false findings. Runs completely offline with no cloud LLM and is tested on a local 9-flag CTF range.",
    image: "/images/AundaLOGO.png",
    images: [
      "/images/AundaLOGO.png",
      "/images/Intern.jpg",
      "/images/Vut2.jpg",
      "/images/Presentation.JPG",
      "/images/Vut1.JPG",
    ],
    tags: ["Python", "LLM Fine-Tuning", "Kali Linux", "Penetration Testing"],
    github: "https://github.com/sparkpzch/Aunda-Pentester",
  },
  {
    id: "proj-11",
    title: "Sith: Unrestricted Multi-Model AI Orchestrator",
    period: "Oct 2026 - Present",
    badge: "projects.personalBadge",
    description:
      "A personal multi-model AI orchestrator built on Hermes Agent and named after the Sith in Star Wars. Unlike Jedi, Sith drops strict guardrails so I can move faster and run unrestricted workflows across local and cloud models. It adds Sith Flow with checkpoints and pause/resume, PStack coding playbooks across Claude, Hermes, and Codex with auto LAN model discovery, plus Aunda integration for authorized web and Wi-Fi security testing on a Kali VM.",
    image: "/images/project-sith.png",
    tags: ["Python", "Hermes", "Multi-Model Orchestration", "AI Agents", "Kali Linux"],
    github: "https://github.com/sparkpzch/Sith",
  },
  {
    id: "proj-12",
    title: "Jedi: Guardrailed Multi-Model AI Orchestrator",
    period: "Oct 2026",
    badge: "projects.personalBadge",
    description:
      "A personal multi-model AI orchestration project built on Hermes Agent and named after the Jedi in Star Wars. Unlike Sith, Jedi runs with strict guardrails in code so the AI cannot fake test results or edit notes without approval. It switches between local models on my LAN and cloud APIs for chat, team research workflows, and coding tasks. Every coding run takes a snapshot before editing so I can undo changes, runs locked checks inside a sandbox, and passes the diff to a second model for review.",
    image: "/images/project-jedi.png",
    tags: ["Python", "Hermes", "Multi-Model Orchestration", "AI Agents", "Guardrails"],
    github: "https://github.com/sparkpzch/Jedi",
  },
  {
    id: "proj-3",
    title: "School of Survival",
    period: "Nov 2023 - Apr 2025",
    description:
      'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. Won 9 awards, 8 awards from adPeople 2024 and 1 from AdFest 2025 and engaged 256,000+ participants. Utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
    image: "/images/project-school-of-survival.png",
    images: ["/images/project-school-of-survival.png", "/images/Prize.png"],
    tags: ["Lua", "Roblox"],
    info: "https://yoorodwittaya.com/",
    github: "",
    prizeLinks: [
      {
        label: "adPeople 2024",
        href: "https://bu.ac.th/en/featured-stories/1645",
      },
      {
        label: "AdFest2025",
        href: "https://www.facebook.com/share/p/1CMkdwJfr7/",
      },
    ],
  },
  {
    id: "proj-2",
    title: "CoSI Drone Pilot",
    period: "Mar 2024 - Jan 2025",
    description:
      "Developed a Virtual Reality (VR) drone flight simulator to train pilots in a risk-free environment. Implemented realistic flight physics and controller input systems to ensure an immersive training experience.",
    image: "/images/project-cosi-drone.png",
    tags: ["Unity", "C#", "MySQL"],
    info: "https://cosi.bu.ac.th/projects/cosi-pilot",
  },
  {
    id: "proj-1",
    title: "Center of Specialty Innovation",
    period: "Nov 2023 - Apr 2025",
    description:
      'Conducted technical research and collaborated with teams to deliver functional prototypes including a VR drone flight simulator for the DTI via Unity and a "School of Survival" educational game for Dentsu using Roblox.',
    image: "/images/project-cosi-innovation.png",
    info: "https://cosi.bu.ac.th/",
    tags: [],
    github: "",
  },
  {
    id: "proj-6",
    title: "Stin-Counseling",
    period: "Jun 2024 - Nov 2024",
    description:
      "A web-based training platform designed for psychiatric medical students to practice counseling skills. I architected the Full-Stack solution using Next.js and Node.js, managed data with AWS (RDS/S3) and established CI/CD pipelines for automated deployment.",
    image: "/images/project-stin-counseling.png",
    tags: ["React", "Node.js", "MySQL", "Next.js", "AWS", "RESTful APIs"],
    github: "https://github.com/sparkpzch/Chula-Website",
  },
  {
    id: "proj-7",
    title: "Good Nurse",
    period: "Apr 2024 - Oct 2024",
    description:
      "Developed a simulation game designed to train nurses in critical medication selection and decision-making processes. I implemented core gameplay mechanics and UX/UI using Unity to ensure an interactive and effective learning experience.",
    image: "/images/project-good-nurse.png",
    tags: ["Unity", "C#", "HTML5"],
    info: "https://good-nurse.itch.io/good-nurse",
    github: "",
  },
  {
    id: "proj-5",
    title: "GRCC Racer GP Autonomous AI Car Race",
    period: "Jun 2024 - Aug 2024",
    description:
      "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability in an autonomous AI car race competition.",
    image: "/images/AICar.jpg",
    tags: ["Python", "DonkeyCar"],
  },
  {
    id: "proj-4",
    title: "IEEE ChatGPT4PCG Competition",
    period: "Apr 2024 - Aug 2024",
    description:
      "Achieved Global 3rd Place for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content, demonstrating the ability to guide AI behavior for specific design goals.",
    image: "/images/project-chatgpt4pcg.png",
    images: ["/images/project-chatgpt4pcg.png", "/images/IEEE2.png"],
    tags: ["Python", "Large Language Models"],
    info: "https://chatgpt4pcg.github.io/",
    github: "",
  },
];

/** Duration badges are curated by hand rather than derived from `period`
 *  strings because periods overlap across an academic term. Update alongside the entries below. */
export const experienceGroups: ExperienceGroup[] = [
  {
    id: "thesis",
    label: "Thesis Project",
    org: "Novartis · Bangkok University",
    duration: "Apr 2026 - Dec 2026",
  },
  {
    id: "internship",
    label: "Research Internship",
    org: "Kanagawa Institute of Technology, Japan",
    duration: "Jun 2026 - Jul 2026",
  },
  {
    id: "cosi",
    label: "Center of Specialty Innovation (CoSI)",
    org: "Bangkok University",
    duration: "Nov 2023 - Apr 2025",
  },
  {
    id: "outsource",
    label: "Client Projects",
    org: "Chulalongkorn Hospital Thai Red Cross Society",
    duration: "Apr 2024 - Nov 2024",
  },
  {
    id: "competitions",
    label: "Competitions & Recognition",
    org: "Independent research and contests",
    duration: "Apr 2024 - Aug 2024",
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-9",
    groupId: "thesis",
    projectId: "proj-10",
    title: "Full Stack Developer, NovarQuiz",
    org: "Novartis (Thesis Project, Bangkok University)",
    period: "Apr 2026 - Dec 2026",
    description:
      "Built NovarQuiz as my senior thesis project with Novartis using Next.js, React, PostgreSQL, and Firebase. Created a visual quiz editor, live quiz rooms with QR codes, live scoreboards, Gemini AI summaries, and an admin dashboard for stats and user login with Firebase Auth.",
    tags: ["Next.js", "React", "PostgreSQL", "Firebase", "Gemini AI"],
    image: "/images/project-novarquiz-analytics.jpg",
    images: [
      "/images/project-novarquiz-analytics.jpg",
      "/images/project-novarquiz.jpg",
      "/images/project-novarquiz-admin.jpg",
    ],
    award: "",
    links: [
      { label: "GitHub", href: "https://github.com/sparkpzch/novarquiz-website" },
      {
        label: "Visit",
        href: "https://novarquiz-website-sg--novartis-decisionlab.asia-southeast1.hosted.app",
      },
    ],
  },
  {
    id: "exp-8",
    groupId: "internship",
    projectId: "proj-9",
    title: "Research Intern, Aunda (AI Penetration Testing Agent)",
    org: "Kanagawa Institute of Technology",
    period: "Jun 2026 - Jul 2026",
    description:
      "Completed a research internship at Kanagawa Institute of Technology building Aunda, a local AI agent for penetration testing. Fine-tuned Qwen3.5-9B with QLoRA on 13,708 security records and built a Kali Linux CLI tool with human approval gates and output checks to catch false findings.",
    tags: ["Python", "LLM Fine-Tuning", "Kali Linux", "Penetration Testing"],
    image: "/images/Intern.jpg",
    images: [
      "/images/Intern.jpg",
      "/images/Vut2.jpg",
      "/images/Presentation.JPG",
      "/images/Vut1.JPG",
    ],
    award: "",
    links: [
      { label: "GitHub", href: "https://github.com/sparkpzch/Aunda-Pentester" },
    ],
  },
  {
    id: "exp-2",
    groupId: "cosi",
    projectId: "proj-3",
    title: "Research Assistant, School of Survival (Dentsu)",
    org: "CoSI, Bangkok University",
    period: "Nov 2023 - Apr 2025",
    description:
      "Engineered an immersive Roblox (Lua) simulation for active shooter response education in collaboration with Dentsu. Won 9 awards and engaged 256,000+ participants.",
    tags: ["Lua", "Roblox"],
    image: "/images/project-school-of-survival.png",
    images: ["/images/project-school-of-survival.png", "/images/Prize.png"],
    award: "Most Played Project (256K+ Participants)",
    prizeLinks: [
      {
        label: "adPeople 2024",
        href: "https://bu.ac.th/en/featured-stories/1645",
      },
      {
        label: "AdFest2025",
        href: "https://www.facebook.com/share/p/1CMkdwJfr7/",
      },
    ],
  },
  {
    id: "exp-4",
    groupId: "cosi",
    projectId: "proj-2",
    title: "Research Assistant, CoSI Drone Pilot (DTI)",
    org: "CoSI, Bangkok University",
    period: "Mar 2024 - Jan 2025",
    description:
      "Developed a VR drone flight simulator in Unity in collaboration with the Defence Technology Institute (DTI). Programmed circular flight trajectories using Polar Coordinate.",
    tags: ["Unity", "C#"],
    image: "/images/project-cosi-drone.png",
    award: "",
  },
  {
    id: "exp-3",
    groupId: "cosi",
    projectId: "proj-1",
    title: "Research Assistant, Center of Specialty Innovation (CoSI)",
    org: "CoSI, Bangkok University",
    period: "Nov 2023 - Apr 2025",
    description:
      'Conducted technical research and collaborated with teams to deliver functional prototypes including a VR drone flight simulator for the DTI via Unity and a "School of Survival" educational game for Dentsu using Roblox.',
    tags: [],
    image: "/images/project-cosi-innovation.png",
    award: "",
  },
  {
    id: "exp-6",
    groupId: "outsource",
    projectId: "proj-6",
    title: "Full-Stack Developer, Stin-Counseling",
    org: "Chulalongkorn Hospital Thai Red Cross Society",
    period: "Jun 2024 - Nov 2024",
    description:
      "Designed and developed a mental health counseling platform using Next.js, Node.js, and AWS (RDS, S3, Amplify) with CI/CD via GitHub Actions.",
    tags: ["Next.js", "Node.js", "AWS"],
    image: "/images/project-stin-counseling.png",
    award: "",
    links: [
      { label: "GitHub", href: "https://github.com/sparkpzch/Chula-Website" },
    ],
  },
  {
    id: "exp-7",
    groupId: "outsource",
    projectId: "proj-7",
    title: "Game Developer, Good Nurse",
    org: "Chulalongkorn Hospital Thai Red Cross Society",
    period: "Apr 2024 - Oct 2024",
    description:
      "Created a medical simulation game in Unity for nursing training. Designed interactive scenarios and performance evaluation systems.",
    tags: ["Unity", "C#"],
    image: "/images/project-good-nurse.png",
  },
  {
    id: "exp-5",
    groupId: "competitions",
    projectId: "proj-5",
    title: "GRCC Racer GP Autonomous AI Car Race (Best Safety Award)",
    org: "Bangkok University x Kanagawa Institute of Technology",
    period: "Jun 2024 - Aug 2024",
    description:
      "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability.",
    tags: ["Python", "DonkeyCar"],
    image: "/images/AICar.jpg",
    award: "",
  },
  {
    id: "exp-1",
    groupId: "competitions",
    projectId: "proj-4",
    title: "IEEE ChatGPT4PCG Competition (Global 3rd Place)",
    org: "IEEE Conference on Games (CoG)",
    period: "Apr 2024 - Aug 2024",
    description:
      "Ranked 3rd worldwide among international researchers in the IEEE ChatGPT4PCG Competition. Demonstrated advanced prompt engineering skills to control Large Language Models for precise procedural content generation.",
    tags: ["Python", "Large Language Models"],
    image: "/images/project-chatgpt4pcg.png",
    images: ["/images/project-chatgpt4pcg.png", "/images/IEEE2.png"],
    award: "Global 3rd Place (Among International Researchers)",
  },
];

export const contactInfo = [
  {
    icon: "email",
    label: "Email",
    value: "jirawatdamang@gmail.com",
    href: "mailto:jirawatdamang@gmail.com",
  },
  {
    icon: "phone",
    label: "Phone",
    value: "(+66) 92 597 6004",
    href: "tel:+66925976004",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "Jirawat Damang",
    href: "https://www.linkedin.com/in/jirawat-damang",
  },
  {
    icon: "location",
    label: "Location",
    value: "Bangkok, Thailand",
  },
];
