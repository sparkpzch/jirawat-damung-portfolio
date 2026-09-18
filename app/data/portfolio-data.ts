export interface Project {
  id: string;
  title: string;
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

/** Groups experiences by where/how the work happened, so the timeline can
 *  show a per-group duration summary instead of one long undifferentiated list. */
export type ExperienceGroupId =
  | "cosi"
  | "internship"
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
  /** Takes precedence over links inferred from a matching project entry. */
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
    href: "https://www.linkedin.com/in/jirawat-damung-023791343/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:jirawatdamung@gmail.com",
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
    skills: ["Python", "PyTorch", "TensorFlow", "Ollama", "LMStudio"],
  },
  {
    title: "Cybersecurity & Networking",
    skills: ["Network Security", "Penetration Testing", "Kali Linux", "Linux"],
  },
];

export const projects: Project[] = [
  {
    id: "proj-9",
    title: "Aunda — AI Penetration Testing Agent",
    description:
      "An autonomous, privacy-first penetration testing agent built during a research internship at Kanagawa Institute of Technology. Fine-tuned Qwen3.5-9B (QLoRA) on 13,708 citation-traceable security records from ExploitDB, Nuclei, MITRE ATT&CK, and PayloadsAllTheThings, then paired it with a Kali Linux CLI harness that gates every command behind explicit human approval, blocks destructive commands, and cross-checks claimed findings against real output to catch hallucinations. Runs fully locally with no data sent to any cloud LLM, and is benchmarked against base and frontier models using a self-hosted 9-flag CTF range.",
    image: "/images/AundaLOGO.png",
    tags: ["Python", "LLM Fine-Tuning", "Kali Linux", "Penetration Testing"],
    info: "https://github.com/sparkpzch/Aunda-Pentester",
    infoLabel: "projects.visitGithub",
    featured: true,
    badge: "🔐 AI Security Research",
  },
  {
    id: "proj-8",
    title: "3D Isometric Room",
    description:
      "Designed and modeled a detailed 3D isometric room scene using Blender and using MCP to help me design and model the room. Exported as GLB and built an interactive web viewer with Three.js featuring orbit controls",
    image: "/images/project-3d-isometric.png",
    tags: ["Blender", "Three.js"],
    info: "/3disometric",
    infoLabel: "projects.view3d",
    featured: true,
    badge: "✨ Interactive 3D — Experimental",
  },
  {
    id: "proj-1",
    title: "Center of Specialty Innovation",
    description:
      'Conducted technical research and collaborated with teams to deliver functional prototypes including a VR drone flight simulator for the DTI via Unity and a "School of Survival" educational game for Dentsu using Roblox.',
    image: "/images/project-cosi-innovation.png",
    info: "https://cosi.bu.ac.th/",
    tags: [],
    github: "",
  },
  {
    id: "proj-2",
    title: "CoSI Drone Pilot",
    description:
      "Developed a Virtual Reality (VR) drone flight simulator to train pilots in a risk-free environment. Implemented realistic flight physics and controller input systems to ensure an immersive training experience.",
    image: "/images/project-cosi-drone.png",
    tags: ["Unity", "C#", "MySQL"],
    info: "https://cosi.bu.ac.th/projects/cosi-pilot",
  },
  {
    id: "proj-3",
    title: "School of Survival",
    description:
      'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. Won 9 awards, 8 awards from adPeople 2024 and 1 from AdFest 2025 and engaged 256,000+ participants. Utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
    image: "/images/project-school-of-survival.png",
    images: ["/images/project-school-of-survival.png", "/images/Prize.png"],
    tags: ["Lua", "Roblox"],
    info: "https://yoorodwittaya.com/",
    github: "",
    prizeLinks: [
      {
        label: "AdPeople2024",
        href: "https://bu.ac.th/en/featured-stories/1645",
      },
      {
        label: "AdFest2025",
        href: "https://www.facebook.com/share/p/1CMkdwJfr7/",
      },
    ],
  },
  {
    id: "proj-4",
    title: "IEEE ChatGPT4PCG Competition",
    description:
      "Achieved Global 3rd Place for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content, demonstrating the ability to guide AI behavior for specific design goals.",
    image: "/images/project-chatgpt4pcg.png",
    images: ["/images/project-chatgpt4pcg.png", "/images/IEEE2.png"],
    tags: ["Python", "Large Language Models"],
    info: "https://chatgpt4pcg.github.io/",
    github: "",
  },
  {
    id: "proj-5",
    title: "GRCC Racer GP Autonomous AI Car Race",
    description:
      "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability in an autonomous AI car race competition.",
    image: "/images/AICar.jpg",
    tags: ["Python", "DonkeyCar"],
  },
  {
    id: "proj-6",
    title: "Stin-Counseling",
    description:
      "A web-based training platform designed for psychiatric medical students to practice counseling skills. I architected the Full-Stack solution using Next.js and Node.js, managed data with AWS (RDS/S3) and established CI/CD pipelines for automated deployment.",
    image: "/images/project-stin-counseling.png",
    tags: ["React", "Node.js", "MySQL", "NextJS", "AWS", "RESTful APIs"],
    info: "https://www.stin-counseling.site/",
  },
  {
    id: "proj-7",
    title: "Good Nurse",
    description:
      "Developed a simulation game designed to train nurses in critical medication selection and decision-making processes. I implemented core gameplay mechanics and UX/UI using Unity to ensure an interactive and effective learning experience.",
    image: "/images/project-good-nurse.png",
    tags: ["Unity", "C#", "HTML5"],
    info: "https://good-nurse.itch.io/good-nurse",
    github: "",
  },
];

/** Duration badges are curated by hand rather than derived from `period`
 *  strings — periods overlap across an academic term, so a parsed sum
 *  would misstate the real time invested. Update alongside the entries below. */
export const experienceGroups: ExperienceGroup[] = [
  {
    id: "cosi",
    label: "Center of Specialty Innovation (CoSI)",
    org: "Bangkok University",
    duration: "2 Years of Experience",
  },
  {
    id: "internship",
    label: "Research Internship",
    org: "Kanagawa Institute of Technology, Japan",
    duration: "2 Months of Experience",
  },
  {
    id: "outsource",
    label: "Outsourced Client Projects",
    org: "Chulalongkorn Hospital · Novartis",
    duration: "2 Years of Experience",
  },
  {
    id: "competitions",
    label: "Competitions & Recognition",
    org: "Independent research and contests",
    duration: "Awards",
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-8",
    groupId: "internship",
    title: "Research Intern — Aunda AI Penetration Testing Agent",
    org: "Kanagawa Institute of Technology",
    period: "Jun 2026 – Jul 2026",
    description:
      "Completed a research internship at Kanagawa Institute of Technology building Aunda, a local AI agent for automated penetration testing. Fine-tuned Qwen3.5-9B via QLoRA on 13,708 citation-traceable security records and built a Kali Linux CLI harness with human approval gates and anti-hallucination checks.",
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
    title: "Research Assistant — School of Survival (Dentsu)",
    org: "CoSI, Bangkok University",
    period: "Nov 2023 – Apr 2025",
    description:
      "Engineered an immersive Roblox (Lua) simulation for active shooter response education in collaboration with Dentsu. Won 9 awards and engaged 256,000+ participants.",
    tags: ["Lua", "Roblox"],
    image: "/images/project-school-of-survival.png",
    images: ["/images/project-school-of-survival.png", "/images/Prize.png"],
    award: "🏆 Most Played Project — 256K+ Participants",
    prizeLinks: [
      {
        label: "AdPeople2024",
        href: "https://bu.ac.th/en/featured-stories/1645",
      },
      {
        label: "AdFest2025",
        href: "https://www.facebook.com/share/p/1CMkdwJfr7/",
      },
    ],
  },
  {
    id: "exp-3",
    groupId: "cosi",
    title: "Research Assistant — Center of Specialty Innovation (CoSI)",
    org: "CoSI, Bangkok University",
    period: "Nov 2023 – Apr 2025",
    description:
      'Conducted technical research and collaborated with teams to deliver functional prototypes including a VR drone flight simulator for the DTI via Unity and a "School of Survival" educational game for Dentsu using Roblox.',
    tags: [],
    image: "/images/project-cosi-innovation.png",
    award: "",
  },
  {
    id: "exp-4",
    groupId: "cosi",
    title: "Research Assistant — CoSI Drone Pilot (DTI)",
    org: "CoSI, Bangkok University",
    period: "Mar 2024 – Jan 2025",
    description:
      "Developed a VR drone flight simulator in Unity in collaboration with the Defence Technology Institute (DTI). Programmed circular flight trajectories using Polar Coordinate.",
    tags: ["Unity", "C#"],
    image: "/images/project-cosi-drone.png",
    award: "",
  },
  {
    id: "exp-9",
    groupId: "outsource",
    title: "Full-Stack Developer — NovarQuiz",
    org: "Novartis (via Bangkok University outsourced project)",
    period: "Apr 2026 – Present",
    description:
      "Built NovarQuiz, a branching-logic quiz platform for healthcare-professional engagement, on Next.js and React with PostgreSQL for persistent content and Firebase Realtime Database for live host-led sessions. Implemented real-time leaderboards, an admin analytics dashboard, and rate-limited API routes secured with Firebase Auth and signed session cookies.",
    tags: ["Next.js", "React", "PostgreSQL", "Firebase"],
    image: "/images/NovartisLOGO.png",
    imageFit: "contain",
    award: "",
    // No public link: the deployment is internal to the client.
    links: [],
  },
  {
    id: "exp-6",
    groupId: "outsource",
    title: "Full-Stack Developer — Stin-Counseling",
    org: "Chulalongkorn Hospital Thai Red Cross Society",
    period: "Jun 2024 – Nov 2024",
    description:
      "Designed and developed a mental health counseling platform using Next.js, Node.js, and AWS (RDS, S3, Amplify) with CI/CD via GitHub Actions.",
    tags: ["Next.js", "Node.js", "AWS"],
    image: "/images/project-stin-counseling.png",
    award: "",
    // Explicitly empty so no link is inferred from the matching project entry.
    links: [],
  },
  {
    id: "exp-7",
    groupId: "outsource",
    title: "Game Developer — Good Nurse",
    org: "Chulalongkorn Hospital Thai Red Cross Society",
    period: "Apr 2024 – Oct 2024",
    description:
      "Created a medical simulation game in Unity for nursing training. Designed interactive scenarios and performance evaluation systems.",
    tags: ["Unity", "C#"],
    image: "/images/project-good-nurse.png",
  },
  {
    id: "exp-5",
    groupId: "competitions",
    title: "GRCC Racer GP Autonomous AI Car Race — Best Safety Award",
    org: "Bangkok University x Kanagawa Institute of Technology",
    period: "Jun 2024 – Aug 2024",
    description:
      "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability.",
    tags: ["Python", "DonkeyCar"],
    image: "/images/AICar.jpg",
    award: "",
  },
  {
    id: "exp-1",
    groupId: "competitions",
    title: "IEEE ChatGPT4PCG Competition — Global 3rd Place",
    org: "IEEE Conference on Games (CoG)",
    period: "Apr 2024 – Aug 2024",
    description:
      "Ranked 3rd worldwide among international researchers in the IEEE ChatGPT4PCG Competition. Demonstrated advanced prompt engineering skills to control Large Language Models for precise procedural content generation.",
    tags: ["Python", "Large Language Models"],
    image: "/images/project-chatgpt4pcg.png",
    images: ["/images/project-chatgpt4pcg.png", "/images/IEEE2.png"],
    award: "🥉 Global 3rd Place — Among International Researchers",
  },
];

export const contactInfo = [
  {
    icon: "email",
    label: "Email",
    value: "jirawatdamung@gmail.com",
    href: "mailto:jirawatdamung@gmail.com",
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
    value: "Jirawat Damung",
    href: "https://www.linkedin.com/in/jirawat-damung-023791343/",
  },
  {
    icon: "location",
    label: "Location",
    value: "Bangkok, Thailand",
  },
];
