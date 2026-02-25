import portfolioJson from "./portfolio-data.json";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  info?: string;
}

export interface Experience {
  id: string;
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

export const projects: Project[] = portfolioJson.projects as Project[];

export const experiences: Experience[] =
  portfolioJson.experiences as Experience[];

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
