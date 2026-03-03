export type Locale = "en" | "th";

type TranslationMap = Record<string, string>;

const en: TranslationMap = {
  // ── Nav ──
  "nav.title": "Jirawat Damung",
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.projects": "Projects",
  "nav.contact": "Contact",

  // ── Hero ──
  "hero.greeting": "Hi, I'm",
  "hero.name": "Jirawat Damung",
  "hero.subtitle": "Full-Stack Developer & Gamification Specialist",
  "hero.bio1": "3rd-year student and Global AI Competition winner",
  "hero.bio2": "I specialize in Full-Stack, DevSecOps and Unity development",
  "hero.viewWork": "View My Work",
  "hero.contact": "Contact",
  "hero.resume": "Download Resume",

  // ── About ──
  "about.heading": "About Me",
  "about.bio1":
    'As a former Research Assistant at <strong class="text-foreground">Bangkok University\'s Center of Specialty Innovation (CoSI)</strong>, I have worked on a range of impactful projects — from building <strong class="text-foreground">Stin-Counseling</strong>, a medical training platform for <strong class="text-foreground">Chulalongkorn Hospital Thai Red Cross Society</strong>. Developing <strong class="text-foreground">CoSI-Drone Pilot</strong>, a VR flight simulator in collaboration with <strong class="text-foreground">the Defence Technology Institute (DTI)</strong>. And the <strong class="text-foreground">School of Survival</strong> game with <strong class="text-foreground">Dentsu</strong> focusing on Run Hide Fight safety education.',
  "about.bio2":
    "I am passionate about AI technology and Network Security and I am always eager to learn new things that help me build better software.",
  "about.university": "Bangkok University",
  "about.degree": "Bachelor of Science in Game and Interactive Media",
  "about.school": "School of Information Technology and Innovation",
  "about.year": "3rd Year",
  "about.languages": "Languages",
  "about.english": "🇺🇸 English",
  "about.thai": "🇹🇭 Thai",

  // ── Experience ──
  "experience.heading": "Experience",
  "exp-1.title": "IEEE ChatGPT4PCG Competition — Global 3rd Place",
  "exp-1.org": "IEEE Conference on Games (CoG)",
  "exp-1.period": "Apr 2024 – Aug 2024",
  "exp-1.description":
    "Ranked 3rd worldwide among international researchers in the IEEE ChatGPT4PCG Competition. Demonstrated advanced prompt engineering skills to control Large Language Models for precise procedural content generation.",
  "exp-1.award": "🥉 Global 3rd Place — Among International Researchers",
  "exp-2.title": "Research Assistant — School of Survival (Dentsu)",
  "exp-2.org": "CoSI, Bangkok University",
  "exp-2.period": "Nov 2023 – Apr 2025",
  "exp-2.description":
    "Engineered an immersive Roblox (Lua) simulation for active shooter response education in collaboration with Dentsu. Won 9 awards and engaged 256,000+ participants.",
  "exp-2.award": "🏆 Most Played Project — 256K+ Participants",
  "exp-3.title": "Research Assistant — Center of Specialty Innovation (CoSI)",
  "exp-3.org": "CoSI, Bangkok University",
  "exp-3.period": "Nov 2023 – Apr 2025",
  "exp-3.description":
    'Conducted technical research and collaborated with cross-functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
  "exp-4.title": "Research Assistant — CoSI Drone Pilot (DTI)",
  "exp-4.org": "CoSI, Bangkok University",
  "exp-4.period": "Mar 2024 – Jan 2025",
  "exp-4.description":
    "Developed a VR drone flight simulator in Unity/C# in collaboration with the Defence Technology Institute (DTI). Programmed circular flight trajectories using Polar Coordinate systems.",
  "exp-5.title": "GRCC Racer GP Autonomous AI Car Race — รางวัล Best Safety",
  "exp-5.org": "มหาวิทยาลัยกรุงเทพ x สถาบันเทคโนโลยีคานากาวะ",
  "exp-5.period": "มิ.ย. 2567 – ส.ค. 2567",
  "exp-5.description":
    "พัฒนารถแข่งอัตโนมัติโดยใช้ DonkeyCar AI framework ได้รับรางวัล Best Safety Award สำหรับการหลบหลีกสิ่งกีดขวางและความเสถียรของรถ",
  "exp-6.title": "Full-Stack Developer — Stin-Counseling",
  "exp-6.org": "โรงพยาบาลจุฬาลงกรณ์สภากาชาดไทย",
  "exp-6.period": "มิ.ย. 2567 – พ.ย. 2567",
  "exp-6.description":
    "ออกแบบและพัฒนาแพลตฟอร์มให้คำปรึกษาสุขภาพจิตโดยใช้ Next.js, Node.js และ AWS (RDS, S3, Amplify) พร้อม CI/CD ผ่าน GitHub Actions",
  "exp-7.title": "Game Developer — Good Nurse",
  "exp-7.org": "โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย",
  "exp-7.period": "เม.ย. 2567 – ต.ค. 2567",
  "exp-7.description":
    "สร้างเกมจำลองทางการแพทย์ใน Unity สำหรับฝึกอบรมพยาบาล ออกแบบสถานการณ์เชิงโต้ตอบและระบบประเมินผล",

  // ── Skills ──
  "skills.heading": "Skills & Technologies",
  "skills.languages": "Languages",
  "skills.frameworks": "Frameworks & Databases",
  "skills.devops": "DevOps & Tools",
  "skills.interactive": "Interactive/Game",
  "skills.ai": "AI/ML",
  "skills.security": "Security & Networking",

  // ── Projects ──
  "projects.heading": "Projects",
  "projects.github": "GitHub",
  "projects.moreInfo": "More Info",
  "projects.moreInformation": "More Information",
  "projects.visit": "Visit",
  "proj-1.title": "Center of Specialty Innovation",
  "proj-1.description":
    'Conducted technical research and collaborated with cross functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
  "proj-2.title": "CoSI Drone Pilot",
  "proj-2.description":
    "Developed a Virtual Reality (VR) drone flight simulator to train pilots in a risk-free environment. I implemented realistic flight physics and controller input systems to ensure an immersive training experience.",
  "proj-3.title": "School of Survival",
  "proj-3.description":
    'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. Won 9 awards, 8 from adPeople 2024 and 1 from AdFest 2025 and engaged 256,000+ participants. I utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
  "proj-4.title": "IEEE ChatGPT4PCG Competition",
  "proj-4.description":
    "Achieved Global 3rd Place for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content, demonstrating the ability to guide AI behavior for specific design goals.",
  "proj-5.title": "GRCC Racer GP Autonomous AI Car Race",
  "proj-5.description":
    "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability in an autonomous AI car race competition.",
  "proj-6.title": "Stin-Counseling",
  "proj-6.description":
    "A web-based training platform designed for psychiatric medical students to practice counseling skills. I architected the Full-Stack solution using Next.js and Node.js, managed data with AWS (RDS/S3) and established CI/CD pipelines for automated deployment.",
  "proj-7.title": "Good Nurse",
  "proj-7.description":
    "Developed a simulation game designed to train nurses in critical medication selection and decision-making processes. I implemented core gameplay mechanics and UX/UI using Unity (C#) to ensure an interactive and effective learning experience.",
  "proj-8.title": "3D Isometric Room",
  "proj-8.description":
    "Designed and modeled a detailed 3D isometric room scene using Blender and using MCP to help me design and model the room. Exported as GLB and built an interactive web viewer with Three.js featuring orbit controls for full 360° exploration.",

  // ── Contact ──
  "contact.heading": "Contact",
  "contact.info": "Contact Information",
  "contact.email": "Email",
  "contact.phone": "Phone",
  "contact.linkedin": "LinkedIn",
  "contact.location": "Location",
  "contact.locationValue": "Bangkok, Thailand",

  // ── GitHub ──
  "github.heading": "GitHub Activity",
  "github.totalRepos": "Total Repos",
  "github.followers": "Followers",
  "github.following": "Following",
  "github.memberSince": "Member Since",
  "github.contributions": "contributions in the last year",
  "github.less": "Less",
  "github.more": "More",
  "github.loading": "Loading GitHub data...",
  "github.error": "Unable to load GitHub data",
};

const th: TranslationMap = {
  // ── Nav ──
  "nav.title": "จิรวัฒน์ ดามัง",
  "nav.about": "เกี่ยวกับ",
  "nav.experience": "ประสบการณ์",
  "nav.skills": "ทักษะ",
  "nav.projects": "โปรเจกต์",
  "nav.contact": "ติดต่อ",

  // ── Hero ──
  "hero.greeting": "สวัสดี, ผม",
  "hero.name": "จิรวัฒน์ ดามัง",
  "hero.subtitle": "Full-Stack Developer & Gamification Specialist",
  "hero.bio1": "นักศึกษาชั้นปีที่ 3 และผู้ชนะการแข่งขัน AI ระดับโลก",
  "hero.bio2": "ผมเชี่ยวชาญด้าน Full-Stack, DevSecOps และ Unity development",
  "hero.viewWork": "ดูผลงาน",
  "hero.contact": "ติดต่อ",
  "hero.resume": "ดาวน์โหลด Resume",

  // ── About ──
  "about.heading": "เกี่ยวกับผม",
  "about.bio1":
    'ในฐานะอดีตผู้ช่วยนักวิจัยที่ <strong class="text-foreground">ศูนย์นวัตกรรมเฉพาะทาง (CoSI) มหาวิทยาลัยกรุงเทพ</strong> ผมได้ทำงานในโปรเจกต์ที่หลากหลาย ตั้งแต่การสร้าง <strong class="text-foreground">Stin-Counseling</strong> แพลตฟอร์มฝึกอบรมทางการแพทย์สำหรับ <strong class="text-foreground">โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย</strong> ไปจนถึงการพัฒนา <strong class="text-foreground">CoSI-Drone Pilot</strong> เครื่องจำลองการบินโดรนแบบ VR ร่วมกับ <strong class="text-foreground">สถาบันเทคโนโลยีป้องกันประเทศ (DTI)</strong> และเกม <strong class="text-foreground">School of Survival</strong> ร่วมกับ <strong class="text-foreground">Dentsu</strong> ที่เน้นเรื่องการศึกษาด้านความปลอดภัยโดยใช้หลักการ Run Hide Fight',
  "about.bio2":
    "ผมมีความหลงใหลใน AI และ Network Security และพร้อมเรียนรู้สิ่งใหม่ๆ เพื่อพัฒนาซอฟต์แวร์ให้ดียิ่งขึ้น",
  "about.university": "มหาวิทยาลัยกรุงเทพ",
  "about.degree": "วิทยาศาสตรบัณฑิต สาขาเกมและสื่อเชิงโต้ตอบ",
  "about.school": "คณะเทคโนโลยีสารสนเทศและนวัตกรรม",
  "about.year": "ชั้นปีที่ 3",
  "about.languages": "ภาษา",
  "about.english": "🇺🇸 อังกฤษ",
  "about.thai": "🇹🇭 ไทย",

  // ── Experience ──
  "experience.heading": "ประสบการณ์",
  "exp-1.title": "IEEE ChatGPT4PCG Competition — อันดับ 3 ระดับโลก",
  "exp-1.org": "IEEE Conference on Games (CoG)",
  "exp-1.period": "เม.ย. 2567 – ส.ค. 2567",
  "exp-1.description":
    "ได้อันดับที่ 3 ของโลกในการแข่งขัน IEEE ChatGPT4PCG ท่ามกลางนักวิจัยนานาชาติในการแสดงทักษะ Prompt Engineering ขั้นสูงเพื่อควบคุม Large Language Models ในการทำงาน",
  "exp-1.award": "🥉 อันดับ 3 ระดับโลก — ท่ามกลางนักวิจัยนานาชาติ",
  "exp-2.title": "ผู้ช่วยนักวิจัย — School of Survival (Dentsu)",
  "exp-2.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-2.period": "พ.ย. 2566 – เม.ย. 2568",
  "exp-2.description":
    "พัฒนาเกมจำลองสถานการณ์บน Roblox ด้วย Lua เพื่อให้ความรู้เรื่องการรับมือเหตุกราดยิงที่โรงเรียนร่วมกับ Dentsu และได้รับ 9 รางวัลและมีผู้เข้าร่วมมากกว่า 256,000 คน",
  "exp-2.award": "🏆 โปรเจกต์ยอดนิยม — ผู้เข้าร่วม 256K+",
  "exp-3.title": "ผู้ช่วยนักวิจัย — ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "exp-3.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-3.period": "พ.ย. 2566 – เม.ย. 2568",
  "exp-3.description":
    'ทำวิจัยเชิงเทคนิคและทำงานร่วมกับทีมเพื่อสร้างต้นแบบ ได้แก่ เครื่องจำลองการบินโดรน VR สำหรับ DTI พัฒนาโดย Unity และเกมเสริมทักษะ "School of Survival" สำหรับ Dentsu ที่พัฒนาโดย Roblox',
  "exp-4.title": "ผู้ช่วยนักวิจัย — CoSI Drone Pilot (DTI)",
  "exp-4.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-4.period": "มี.ค. 2567 – ม.ค. 2568",
  "exp-4.description":
    "พัฒนาเครื่องจำลองการบินโดรน VR ด้วย Unity ร่วมกับสถาบันเทคโนโลยีป้องกันประเทศ (DTI) โดยหน้าที่ของผมคือเขียนโปรแกรมเส้นทางบินวงกลมโดยใช้ Polar Coordinate",
  "exp-5.title": "GRCC Racer GP Autonomous AI Car Race — รางวัล Best Safety",
  "exp-5.org": "มหาวิทยาลัยกรุงเทพ x สถาบันเทคโนโลยีคานากาวะ",
  "exp-5.period": "มิ.ย. 2567 – ส.ค. 2567",
  "exp-5.description":
    "พัฒนารถแข่งอัตโนมัติโดยใช้ DonkeyCar AI framework ได้รับรางวัล Best Safety Award สำหรับการหลบหลีกสิ่งกีดขวางและความเสถียรของรถ",
  "exp-6.title": "Full-Stack Developer — Stin-Counseling",
  "exp-6.org": "โรงพยาบาลจุฬาลงกรณ์สภากาชาดไทย",
  "exp-6.period": "มิ.ย. 2567 – พ.ย. 2567",
  "exp-6.description":
    "ออกแบบและพัฒนาแพลตฟอร์มให้คำปรึกษาสุขภาพจิตโดยใช้ Next.js, Node.js และ AWS (RDS, S3, Amplify) พร้อม CI/CD ผ่าน GitHub Actions",
  "exp-7.title": "Game Developer — Good Nurse",
  "exp-7.org": "โรงพยาบาลจุฬาลงกรณ์สภากาชาดไทย",
  "exp-7.period": "เม.ย. 2567 – ต.ค. 2567",
  "exp-7.description":
    "สร้างเกมจำลองทางการแพทย์ใน Unity สำหรับฝึกอบรมพยาบาล ออกแบบสถานการณ์เชิงโต้ตอบและระบบประเมินผล",

  // ── Skills ──
  "skills.heading": "ทักษะ",
  "skills.languages": "ภาษาโปรแกรม",
  "skills.frameworks": "เฟรมเวิร์กและฐานข้อมูล",
  "skills.devops": "DevOps และเครื่องมือ",
  "skills.interactive": "เกม/สื่อโต้ตอบ",
  "skills.ai": "AI/ML",
  "skills.security": "ความปลอดภัยและเครือข่าย",

  // ── Projects ──
  "projects.heading": "โปรเจกต์",
  "projects.github": "GitHub",
  "projects.moreInfo": "ข้อมูลเพิ่มเติม",
  "projects.moreInformation": "ข้อมูลเพิ่มเติม",
  "projects.visit": "เข้าชม",
  "proj-1.title": "ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "proj-1.description":
    'ทำวิจัยเชิงเทคนิคและทำงานร่วมกับทีมเพื่อสร้างต้นแบบ ได้แก่ เครื่องจำลองการบินโดรน VR สำหรับ DTI Unity และเกมเสริมทักษะ "School of Survival" สำหรับ Dentsu ด้วย Roblox',
  "proj-2.title": "CoSI Drone Pilot",
  "proj-2.description":
    "พัฒนาเครื่องจำลองการบินโดรน VR เพื่อฝึกนักบินในสภาพแวดล้อมที่ปลอดภัย โดยผมได้พัฒนาระบบฟิสิกส์การบินและระบบควบคุมคอนโทรลเลอร์เพื่อประสบการณ์การฝึกที่สมจริง",
  "proj-3.title": "School of Survival",
  "proj-3.description":
    'พัฒนาเกมจำลองสถานการณ์บน Roblox เพื่อให้ความรู้เรื่อง "Run Hide Fight" การรับมือเหตุกราดยิง ซึ่งได้รับทั้งหมด 9 รางวัล, 8 รางวัลจาก adPeople 2024 และ 1 รางวัลจาก AdFest 2025 และมีผู้เข้าร่วมมากกว่า 256,000 คน โดยใช้ Roblox Lua ในการทำให้โปรโตคอลความปลอดภัยเข้าถึงง่ายและน่าสนใจ',
  "proj-4.title": "IEEE ChatGPT4PCG Competition",
  "proj-4.description":
    "ได้อันดับที่ 3 ของโลกในการแข่งขันทักษะ Prompt Engineering ขั้นสูงในการควบคุม Large Language Models (LLMs) ใช้ AI ได้อย่างแม่นยำ แสดงความสามารถในการควบคุมพฤติกรรม AI เพื่อเป้าหมายการออกแบบเฉพาะ",
  "proj-5.title": "GRCC Racer GP Autonomous AI Car Race",
  "proj-5.description":
    "พัฒนารถแข่งอัตโนมัติโดยใช้ DonkeyCar AI framework ได้รับรางวัล Best Safety Award สำหรับการหลบหลีกสิ่งกีดขวางและความเสถียรของรถในการแข่งขัน",
  "proj-6.title": "Stin-Counseling",
  "proj-6.description":
    "แพลตฟอร์มฝึกอบรมบนเว็บสำหรับนักศึกษาแพทย์จิตเวชเพื่อฝึกทักษะการให้คำปรึกษา ผมออกแบบระบบ Full-Stack โดยใช้ Next.js และ Node.js จัดการข้อมูลด้วย AWS (RDS/S3) และสร้าง CI/CD สำหรับการ Deploy อัตโนมัติ",
  "proj-7.title": "Good Nurse",
  "proj-7.description":
    "พัฒนาเกมจำลองสำหรับฝึกอบรมพยาบาลในการเลือกยาและการตัดสินใจ ผมพัฒนาระบบเกมเพลย์และ UX/UI ด้วย Unity เพื่อประสบการณ์การเรียนรู้ที่มีประสิทธิภาพ",
  "proj-8.title": "3D Isometric Room",
  "proj-8.description":
    "ออกแบบและสร้าง 3D Isometric Room ด้วย Blender โดยใช้ MCP ช่วยในการออกแบบและสร้างโมเดล แล้ว Export เป็น GLB และสร้าง Web Viewer ด้วย Three.js พร้อมระบบ Orbit Controls สำหรับการดูแบบ 360°",

  // ── Contact ──
  "contact.heading": "ติดต่อ",
  "contact.info": "ข้อมูลการติดต่อ",
  "contact.email": "อีเมล",
  "contact.phone": "โทรศัพท์",
  "contact.linkedin": "LinkedIn",
  "contact.location": "ที่ตั้ง",
  "contact.locationValue": "กรุงเทพมหานคร, ประเทศไทย",

  // ── GitHub ──
  "github.heading": "กิจกรรม GitHub",
  "github.totalRepos": "Repos ทั้งหมด",
  "github.followers": "ผู้ติดตาม",
  "github.following": "กำลังติดตาม",
  "github.memberSince": "สมาชิกตั้งแต่",
  "github.contributions": "contributions ในปีที่ผ่านมา",
  "github.less": "น้อย",
  "github.more": "มาก",
  "github.loading": "กำลังโหลดข้อมูล GitHub...",
  "github.error": "ไม่สามารถโหลดข้อมูล GitHub ได้",
};

const translations: Record<Locale, TranslationMap> = { en, th };

export function getTranslation(locale: Locale, key: string): string {
  return translations[locale]?.[key] ?? translations.en[key] ?? key;
}

// Mapping for skill category titles → translation keys
export const skillCategoryKeyMap: Record<string, string> = {
  Languages: "skills.languages",
  "Frameworks & Databases": "skills.frameworks",
  "DevOps & Tools": "skills.devops",
  "Interactive/Game": "skills.interactive",
  "AI/ML": "skills.ai",
  "Security & Networking": "skills.security",
};

// Mapping for contact labels → translation keys
export const contactLabelKeyMap: Record<string, string> = {
  Email: "contact.email",
  Phone: "contact.phone",
  LinkedIn: "contact.linkedin",
  Location: "contact.location",
};

// Mapping for nav labels → translation keys
export const navLabelKeyMap: Record<string, string> = {
  About: "nav.about",
  Experience: "nav.experience",
  Skills: "nav.skills",
  Projects: "nav.projects",
  Contact: "nav.contact",
};
