export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  info?: string;
}

export const navLinks = [
  { label: "About", targetId: "about" },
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
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=jirawatdamung@gmail.com",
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
    title: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "C#",
      "Python",
      "REST APIs",
      "PostgreSQL",
      "Database Management",
    ],
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "AWS", "Git", "CI/CD", "Linux"],
  },
  {
    title: "Other",
    skills: [
      "Unity",
      "System Design",
      "AI Integration",
      "UI/UX",
      "WebSockets",
      "Network Security Basics",
    ],
  },
];

export const projects: Project[] = [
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
  {
    title: "School of Survival",
    description:
      'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. I utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
    image: "/images/project-school-of-survival.png",
    tags: ["Lua", "Roblox"],
    info: "https://yoorodwittaya.com/",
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
    title: "IEEE ChatGPT4PCG Competition",
    description:
      "Awarded for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content demonstrating the ability to guide AI behavior for specific design goals.",
    image: "/images/project-chatgpt4pcg.png",
    tags: ["Python", "Large Language Models"],
    info: "https://chatgpt4pcg.github.io/",
  },
  {
    title: "Center of Specialty Innovation",
    description:
      'Conducted technical research and collaborated with cross functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
    image: "/images/project-cosi-innovation.png",
    info: "https://cosi.bu.ac.th/",
    tags: [],
  },
];

export const contactInfo = [
  {
    icon: "email",
    label: "Email",
    value: "jirawatdamung@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=jirawatdamung@gmail.com",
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
