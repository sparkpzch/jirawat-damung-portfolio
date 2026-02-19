export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  info?: string;
}

export interface Experience {
  title: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
  image: string;
  award?: string;
}

export const navLinks = [
  { label: "About", targetId: "about" },
  { label: "Experience", targetId: "experience" },
  { label: "Skills", targetId: "skills" },
  { label: "Projects", targetId: "projects" },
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
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "C#", "Python"],
  },
  {
    title: "Frameworks & Databases",
    skills: ["Next.js", "React", "Node.js", "PostgreSQL", "MySQL"],
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Docker",
      "AWS",
      "Google Cloud",
      "Firebase",
      "Git",
      "CI/CD",
      "Linux",
    ],
  },
  {
    title: "Interactive/Game",
    skills: ["Unity", "Unreal Engine", "Lua"],
  },
  {
    title: "AI/ML",
    skills: ["PyTorch", "TensorFlow", "Ollama", "LMStudio"],
  },
  {
    title: "Security & Networking",
    skills: ["Network Security", "Penetration Testing"],
  },
];

export const projects: Project[] = [
  {
    title: "Center of Specialty Innovation",
    description:
      'Conducted technical research and collaborated with cross functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
    image: "/images/project-cosi-innovation.png",
    info: "https://cosi.bu.ac.th/",
    tags: [],
  },
  {
    title: "CoSI Drone Pilot",
    description:
      "Developed a Virtual Reality (VR) drone flight simulator to train pilots in a risk-free environment. I implemented realistic flight physics and controller input systems to ensure an immersive training experience.",
    image: "/images/project-cosi-drone.png",
    tags: ["Unity", "C#", "MySQL"],
    info: "https://cosi.bu.ac.th/projects/cosi-pilot",
  },
  {
    title: "School of Survival",
    description:
      'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. Won 9 industry awards (8× adPeople 2024, 1× AdFest 2025) and engaged 256,000+ participants. I utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
    image: "/images/project-school-of-survival.png",
    tags: ["Lua", "Roblox"],
    info: "https://yoorodwittaya.com/",
  },
  {
    title: "IEEE ChatGPT4PCG Competition",
    description:
      "Achieved Global 3rd Place for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content, demonstrating the ability to guide AI behavior for specific design goals.",
    image: "/images/project-chatgpt4pcg.png",
    tags: ["Python", "Large Language Models"],
    info: "https://chatgpt4pcg.github.io/",
  },
  {
    title: "GRCC Racer GP Autonomous AI Car Race",
    description:
      "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability in an autonomous AI car race competition.",
    image: "/images/AICar.jpg",
    tags: ["Python", "TensorFlow", "DonkeyCar"],
  },
  {
    title: "Stin-Counseling",
    description:
      "A web-based training platform designed for psychiatric medical students to practice counseling skills. I architected the Full-Stack solution using Next.js and Node.js, managed data with AWS (RDS/S3) and established CI/CD pipelines for automated deployment.",
    image: "/images/project-stin-counseling.png",
    tags: ["React", "Node.js", "MySQL", "NextJS", "AWS", "RESTful APIs"],
    info: "https://www.stin-counseling.site/",
  },
  {
    title: "Good Nurse",
    description:
      "Developed a simulation game designed to train nurses in critical medication selection and decision-making processes. I implemented core gameplay mechanics and UX/UI using Unity (C#) to ensure an interactive and effective learning experience.",
    image: "/images/project-good-nurse.png",
    tags: ["Unity", "C#", "HTML5"],
    info: "https://good-nurse.itch.io/good-nurse",
  },
];

export const experiences: Experience[] = [
  {
    title: "IEEE ChatGPT4PCG Competition — Global 3rd Place",
    org: "IEEE Conference on Games (CoG)",
    period: "Apr 2024 – Aug 2024",
    description:
      "Ranked 3rd worldwide among international researchers in the IEEE ChatGPT4PCG Competition. Demonstrated advanced prompt engineering skills to control Large Language Models for precise procedural content generation.",
    tags: ["Python", "Large Language Models"],
    image: "/images/project-chatgpt4pcg.png",
    award: "🥉 Global 3rd Place — Among International Researchers",
  },
  {
    title: "Research Assistant — School of Survival (Dentsu)",
    org: "CoSI, Bangkok University",
    period: "Nov 2023 – Apr 2025",
    description:
      "Engineered an immersive Roblox (Lua) simulation for active shooter response education in collaboration with Dentsu. Won 9 industry awards and engaged 256,000+ participants.",
    tags: ["Lua", "Roblox"],
    image: "/images/project-school-of-survival.png",
    award: "🏆 Most Played Project — 256K+ Participants",
  },
  {
    title: "Research Assistant — Center of Specialty Innovation (CoSI)",
    org: "CoSI, Bangkok University",
    period: "Nov 2023 – Apr 2025",
    description:
      'Conducted technical research and collaborated with cross-functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
    tags: [],
    image: "/images/project-cosi-innovation.png",
  },
  {
    title: "Research Assistant — CoSI Drone Pilot (DTI)",
    org: "CoSI, Bangkok University",
    period: "Mar 2024 – Jan 2025",
    description:
      "Developed a VR drone flight simulator in Unity/C# in collaboration with the Defence Technology Institute (DTI). Programmed circular flight trajectories using Polar Coordinate systems.",
    tags: ["Unity", "C#"],
    image: "/images/project-cosi-drone.png",
  },
  {
    title: "GRCC Racer GP Autonomous AI Car Race — Best Safety Award",
    org: "Autonomous AI Car Race",
    period: "Jun 2024 – Aug 2024",
    description:
      "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability.",
    tags: ["Python", "TensorFlow"],
    image: "/images/AICar.jpg",
  },
  {
    title: "Full-Stack Developer — Stin-Counseling",
    org: "Chulalongkorn Hospital",
    period: "Jun 2024 – Nov 2024",
    description:
      "Designed and developed a mental health counseling platform using Next.js, Node.js, and AWS (RDS, S3, Amplify) with CI/CD via GitHub Actions.",
    tags: ["Next.js", "Node.js", "AWS"],
    image: "/images/project-stin-counseling.png",
  },
  {
    title: "Game Developer — Good Nurse",
    org: "Chulalongkorn Hospital",
    period: "Apr 2024 – Oct 2024",
    description:
      "Created a medical simulation game in Unity (C#) for nursing training. Designed interactive scenarios and performance evaluation systems.",
    tags: ["Unity", "C#"],
    image: "/images/project-good-nurse.png",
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
