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
  "hero.subtitle": "Software Engineer and AI Researcher",
  "hero.bio1": "4th-year student and Global AI Competition winner",
  "hero.bio2":
    "I specialize in Full-Stack Development, AI Engineering, and Unity Development, with a touch of Cybersecurity.",
  "hero.viewWork": "View My Work",
  "hero.contact": "Contact",
  "hero.resume": "Download Resume",

  // ── About ──
  "about.heading": "About Me",
  "about.bio1":
    'As a fresh graduate with research and internship experience at <strong class="text-foreground">Bangkok University\'s Center of Specialty Innovation (CoSI)</strong> and the <strong class="text-foreground">Kanagawa Institute of Technology (KAIT)</strong>, I have had the opportunity to work on a variety of projects across <strong class="text-foreground">Artificial Intelligence, Cybersecurity, VR, and Software Development</strong>.',
  "about.bio2":
    'During my time at CoSI, I contributed to projects including a medical training platform for <strong class="text-foreground">Chulalongkorn Hospital Thai Red Cross Society</strong>, a VR flight simulator in collaboration with the <strong class="text-foreground">Defence Technology Institute (DTI)</strong>, and <strong class="text-foreground">Run Hide Fight</strong> safety education in collaboration with <strong class="text-foreground">Dentsu</strong>. During my internship at <strong class="text-foreground">KAIT</strong>, I developed <strong class="text-foreground">Aunda, an AI-powered security agent</strong> that uses large language models to translate natural-language security tasks into executable commands, with features such as command approval, scope enforcement, vulnerability assessment, and security reporting.',
  "about.bio3":
    'I am particularly interested in <strong class="text-foreground">Artificial Intelligence, Cybersecurity, Network Security, and Software Engineering</strong>. I enjoy exploring emerging technologies, solving challenging problems, and turning ideas into practical solutions. As I begin my professional career, I am eager to learn from experienced teams, take on new challenges, and continue growing as a software engineer.',
  "about.university": "Bangkok University",
  "about.degree": "Bachelor of Science in Game and Interactive Media",
  "about.school": "School of Information Technology and Innovation",
  "about.year": "4th Year",
  "about.languages": "Languages",
  "about.english": "🇺🇸 English",
  "about.thai": "🇹🇭 Thai",
  "about.japanese": "🇯🇵 Japanese (a little)",

  // ── Experience ──
  "experience.heading": "Experience",
  "expgroup-cosi.label": "Center of Specialty Innovation (CoSI)",
  "expgroup-cosi.org": "Bangkok University",
  "expgroup-cosi.duration": "2 Years of Experience",
  "expgroup-internship.label": "Research Internship",
  "expgroup-internship.org": "Kanagawa Institute of Technology, Japan",
  "expgroup-internship.duration": "2 Months of Experience",
  "expgroup-outsource.label": "Outsourced Client Projects",
  "expgroup-outsource.org": "Chulalongkorn Hospital · Novartis",
  "expgroup-outsource.duration": "2 Years of Experience",
  "expgroup-competitions.label": "Competitions & Recognition",
  "expgroup-competitions.org": "Independent research and contests",
  "expgroup-competitions.duration": "Awards",
  "exp-8.title": "Research Intern — Aunda AI Penetration Testing Agent",
  "exp-8.org": "Kanagawa Institute of Technology",
  "exp-8.period": "Jun 2026 – Jul 2026",
  "exp-8.description":
    "Completed a research internship at Kanagawa Institute of Technology building Aunda, a local AI agent for automated penetration testing. Fine-tuned Qwen3.5-9B via QLoRA on 13,708 citation-traceable security records and built a Kali Linux CLI harness with human approval gates and anti-hallucination checks.",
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
  "exp-9.title": "Full-Stack Developer — NovarQuiz",
  "exp-9.org": "Novartis (via Bangkok University outsourced project)",
  "exp-9.period": "Apr 2026 – Present",
  "exp-9.description":
    "Built NovarQuiz, a branching-logic quiz platform for healthcare-professional engagement, on Next.js and React with PostgreSQL for persistent content and Firebase Realtime Database for live host-led sessions. Implemented real-time leaderboards, an admin analytics dashboard, and rate-limited API routes secured with Firebase Auth and signed session cookies.",
  "exp-6.title": "Full-Stack Developer — Stin-Counseling",
  "exp-6.org": "Chulalongkorn Hospital Thai Red Cross Society",
  "exp-6.period": "Jun 2024 – Nov 2024",
  "exp-6.description":
    "Designed and developed a mental health counseling platform using Next.js, Node.js, and AWS (RDS, S3, Amplify) with CI/CD via GitHub Actions.",
  "exp-7.title": "Game Developer — Good Nurse",
  "exp-7.org": "Chulalongkorn Hospital Thai Red Cross Society",
  "exp-7.period": "Apr 2024 – Oct 2024",
  "exp-7.description":
    "Created a medical simulation game in Unity for nursing training. Designed interactive scenarios and performance evaluation systems.",
  "exp-5.title": "GRCC Racer GP Autonomous AI Car Race — Best Safety Award",
  "exp-5.org": "Bangkok University x Kanagawa Institute of Technology",
  "exp-5.period": "Jun 2024 – Aug 2024",
  "exp-5.description":
    "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability.",

  // ── Skills ──
  "skills.heading": "Skills & Technologies",
  "skills.web": "Web Development & Frameworks",
  "skills.devops": "DevOps & Infrastructure",
  "skills.game": "Game & Interactive Media",
  "skills.ai": "AI & Machine Learning",
  "skills.security": "Cybersecurity & Networking",

  // ── Projects ──
  "projects.heading": "Projects",
  "projects.github": "GitHub",
  "projects.moreInfo": "More Info",
  "projects.moreInformation": "More Information",
  "projects.visit": "Visit",
  "projects.visitGithub": "Visit GitHub",
  "projects.view3d": "Explore in 3D",
  "proj-9.title": "Aunda — AI Penetration Testing Agent",
  "proj-9.description":
    "An autonomous, privacy-first penetration testing agent built during a research internship at Kanagawa Institute of Technology. Fine-tuned Qwen3.5-9B (QLoRA) on 13,708 citation-traceable security records from ExploitDB, Nuclei, MITRE ATT&CK, and PayloadsAllTheThings, then paired it with a Kali Linux CLI harness that gates every command behind explicit human approval, blocks destructive commands, and cross-checks claimed findings against real output to catch hallucinations. Runs fully locally with no data sent to any cloud LLM, and is benchmarked against base and frontier models using a self-hosted 9-flag CTF range.",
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
    "Designed and modeled a detailed 3D isometric room scene using Blender and using MCP to help me design and model the room. Exported as GLB and built an interactive web viewer with Three.js featuring orbit controls",

  // ── Contact ──
  "contact.heading": "Contact",
  "contact.info": "Contact Information",
  "contact.email": "Email",
  "contact.phone": "Phone",
  "contact.linkedin": "LinkedIn",
  "contact.location": "Location",
  "contact.locationValue": "Bangkok, Thailand",

  // ── Footer ──
  "footer.inspired": "Design loosely inspired by",
  "footer.builtWith": "Built with",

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
  "hero.subtitle": "วิศวกรซอฟต์แวร์และนักวิจัยด้าน AI",
  "hero.bio1": "นักศึกษาชั้นปีที่ 4 และผู้ชนะการแข่งขัน AI ระดับโลก",
  "hero.bio2":
    "ผมเชี่ยวชาญด้าน Full-Stack Development, AI Engineering และ Unity Development พร้อมความรู้ด้าน Cybersecurity อยู่บ้าง",
  "hero.viewWork": "ดูผลงาน",
  "hero.contact": "ติดต่อ",
  "hero.resume": "ดาวน์โหลด Resume",

  // ── About ──
  "about.heading": "เกี่ยวกับผม",
  "about.bio1":
    'ในฐานะบัณฑิตจบใหม่ที่มีประสบการณ์ด้านการวิจัยและการฝึกงานจาก <strong class="text-foreground">Bangkok University\'s Center of Specialty Innovation (CoSI)</strong> และ <strong class="text-foreground">Kanagawa Institute of Technology (KAIT)</strong> ผมมีโอกาสได้ทำงานในโครงการที่หลากหลาย ครอบคลุมทั้งด้าน <strong class="text-foreground">Artificial Intelligence, Cybersecurity, VR และ Software Development</strong>',
  "about.bio2":
    'ระหว่างที่ทำงานที่ CoSI ผมมีส่วนร่วมในโครงการต่าง ๆ เช่น แพลตฟอร์มสำหรับฝึกอบรมทางการแพทย์สำหรับ <strong class="text-foreground">Chulalongkorn Hospital Thai Red Cross Society</strong>, เครื่องจำลองการบินแบบ VR ที่พัฒนาร่วมกับ <strong class="text-foreground">Defence Technology Institute (DTI)</strong> และโครงการ <strong class="text-foreground">Run Hide Fight</strong> ด้านการให้ความรู้เกี่ยวกับความปลอดภัย ซึ่งพัฒนาร่วมกับ <strong class="text-foreground">Dentsu</strong> นอกจากนี้ ในระหว่างการฝึกงานที่ <strong class="text-foreground">KAIT</strong> ผมได้พัฒนา <strong class="text-foreground">Aunda ซึ่งเป็น AI-powered Security Agent</strong> ที่ใช้ Large Language Models (LLMs) เพื่อแปลงคำสั่งด้านความปลอดภัยที่ผู้ใช้ระบุด้วยภาษาธรรมชาติให้เป็นคำสั่งที่สามารถนำไปใช้งานได้จริง พร้อมฟีเจอร์ต่าง ๆ เช่น การขออนุมัติก่อนรันคำสั่ง การกำหนดขอบเขตการทดสอบ การประเมินช่องโหว่ และการจัดทำรายงานด้านความปลอดภัย',
  "about.bio3":
    "ผมมีความสนใจเป็นพิเศษในด้าน <strong class=\"text-foreground\">Artificial Intelligence, Cybersecurity, Network Security และ Software Engineering</strong> ผมชอบเรียนรู้เทคโนโลยีใหม่ ๆ ทดลองสิ่งใหม่ แก้ไขปัญหาที่ท้าทาย และนำแนวคิดต่าง ๆ มาพัฒนาให้กลายเป็นซอฟต์แวร์ที่สามารถใช้งานได้จริง ในการเริ่มต้นเส้นทางอาชีพ ผมพร้อมที่จะเรียนรู้จากทีมที่มีประสบการณ์ รับความท้าทายใหม่ ๆ และพัฒนาตัวเองอย่างต่อเนื่องในฐานะ Software Engineer",
  "about.university": "มหาวิทยาลัยกรุงเทพ",
  "about.degree": "วิทยาศาสตรบัณฑิต สาขาเกมและสื่อเชิงโต้ตอบ",
  "about.school": "คณะเทคโนโลยีสารสนเทศและนวัตกรรม",
  "about.year": "ชั้นปีที่ 4",
  "about.languages": "ภาษา",
  "about.english": "🇺🇸 อังกฤษ",
  "about.thai": "🇹🇭 ไทย",
  "about.japanese": "🇯🇵 ญี่ปุ่น (นิดหน่อย)",

  // ── Experience ──
  "experience.heading": "ประสบการณ์",
  "expgroup-cosi.label": "ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "expgroup-cosi.org": "มหาวิทยาลัยกรุงเทพ",
  "expgroup-cosi.duration": "ประสบการณ์ 2 ปี",
  "expgroup-internship.label": "นักศึกษาฝึกงานวิจัย",
  "expgroup-internship.org": "สถาบันเทคโนโลยีคานากาวะ ประเทศญี่ปุ่น",
  "expgroup-internship.duration": "ประสบการณ์ 2 เดือน",
  "expgroup-outsource.label": "โปรเจกต์ Outsource ให้ลูกค้าภายนอก",
  "expgroup-outsource.org": "โรงพยาบาลจุฬาลงกรณ์ · Novartis",
  "expgroup-outsource.duration": "ประสบการณ์ 2 ปี",
  "expgroup-competitions.label": "การแข่งขันและรางวัล",
  "expgroup-competitions.org": "งานวิจัยและการแข่งขันส่วนตัว",
  "expgroup-competitions.duration": "รางวัล",
  "exp-8.title": "นักศึกษาฝึกงานวิจัย — โปรเจกต์ Aunda (AI Penetration Testing Agent)",
  "exp-8.org": "สถาบันเทคโนโลยีคานากาวะ",
  "exp-8.period": "มิ.ย. 2569 – ก.ค. 2569",
  "exp-8.description":
    "ฝึกงานวิจัยที่สถาบันเทคโนโลยีคานากาวะ พัฒนา Aunda ตัวช่วย AI สำหรับทดสอบเจาะระบบ (Penetration Testing) แบบรันในเครื่อง โดย Fine-tune โมเดล Qwen3.5-9B ด้วยเทคนิค QLoRA บนชุดข้อมูลความปลอดภัยที่ตรวจสอบแหล่งที่มาได้กว่า 13,708 รายการ พร้อมสร้าง CLI harness บน Kali Linux ที่มีระบบอนุมัติคำสั่งจากมนุษย์และตรวจจับการหลอน (hallucination)",
  "exp-1.title":
    "IEEE ChatGPT4PCG Competition — อันดับที่ 3 ในการแข่งขันระดับโลก",
  "exp-1.org": "IEEE Conference on Games (CoG)",
  "exp-1.period": "เม.ย. 2567 – ส.ค. 2567",
  "exp-1.description":
    "ได้อันดับที่ 3 ของโลกในการแข่งขัน IEEE ChatGPT4PCG ท่ามกลางนักวิจัยนานาชาติในการแสดงทักษะ Prompt Engineering ขั้นสูงเพื่อควบคุม Large Language Models ในการทำงาน",
  "exp-1.award":
    "🥉 อันดับที่ 3 ในการแข่งขันระดับโลก — ท่ามกลางนักวิจัยนานาชาติ",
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
    'ทำวิจัยเชิงเทคนิคและทำงานร่วมกับทีม ได้แก่ เครื่องจำลองการบินโดรน VR สำหรับ DTI พัฒนาโดย Unity และเกมเสริมทักษะ "School of Survival" สำหรับ Dentsu ที่พัฒนาโดย Roblox',
  "exp-4.title": "ผู้ช่วยนักวิจัย — CoSI Drone Pilot (DTI)",
  "exp-4.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-4.period": "มี.ค. 2567 – ม.ค. 2568",
  "exp-4.description":
    "พัฒนาเครื่องจำลองการบินโดรน VR ด้วย Unity ร่วมกับสถาบันเทคโนโลยีป้องกันประเทศ (DTI) โดยหน้าที่ของผมคือเขียนโปรแกรมเส้นทางบินวงกลมโดยใช้ Polar Coordinate",
  "exp-9.title": "Full-Stack Developer — NovarQuiz",
  "exp-9.org": "Novartis (โปรเจกต์ Outsource ผ่านมหาวิทยาลัยกรุงเทพ)",
  "exp-9.period": "เม.ย. 2569 – ปัจจุบัน",
  "exp-9.description":
    "พัฒนา NovarQuiz แพลตฟอร์มควิซแบบแตกกิ่งเนื้อหา (branching logic) สำหรับสร้าง engagement กับบุคลากรทางการแพทย์ ด้วย Next.js และ React โดยใช้ PostgreSQL เก็บข้อมูลถาวรและ Firebase Realtime Database สำหรับเซสชันสดที่มีผู้ดำเนินรายการ พร้อมระบบกระดานผู้นำแบบเรียลไทม์ แดชบอร์ดวิเคราะห์ข้อมูลสำหรับแอดมิน และ API ที่มี rate limit และยืนยันตัวตนด้วย Firebase Auth ร่วมกับ session cookie แบบเซ็นชื่อ",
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
  "skills.web": "การพัฒนาเว็บและเฟรมเวิร์ก",
  "skills.devops": "DevOps และโครงสร้างพื้นฐาน",
  "skills.game": "เกมและสื่อโต้ตอบ",
  "skills.ai": "AI และแมชชีนเลิร์นนิง",
  "skills.security": "ความปลอดภัยไซเบอร์และเครือข่าย",

  // ── Projects ──
  "projects.heading": "โปรเจกต์",
  "projects.github": "GitHub",
  "projects.moreInfo": "ข้อมูลเพิ่มเติม",
  "projects.moreInformation": "ข้อมูลเพิ่มเติม",
  "projects.visit": "เข้าชม",
  "projects.visitGithub": "เข้าชม GitHub",
  "projects.view3d": "เข้าชมแบบ 3D",
  "proj-9.title": "Aunda — ตัวช่วยทดสอบเจาะระบบด้วย AI",
  "proj-9.description":
    "ตัวช่วยทดสอบเจาะระบบ (Penetration Testing) ที่ทำงานได้ด้วยตัวเองและเน้นความเป็นส่วนตัว พัฒนาขึ้นระหว่างฝึกงานวิจัยที่สถาบันเทคโนโลยีคานากาวะ โดย Fine-tune โมเดล Qwen3.5-9B ด้วยเทคนิค QLoRA บนข้อมูลความปลอดภัยที่ตรวจสอบแหล่งที่มาได้กว่า 13,708 รายการ จาก ExploitDB, Nuclei, MITRE ATT&CK และ PayloadsAllTheThings จับคู่กับ CLI harness บน Kali Linux ที่ต้องได้รับการอนุมัติจากมนุษย์ก่อนรันคำสั่งทุกครั้ง บล็อกคำสั่งอันตราย และตรวจสอบผลลัพธ์จริงก่อนยืนยันว่าเจอช่องโหว่จริงเพื่อลดการหลอน (hallucination) ทำงานแบบรันในเครื่องทั้งหมดโดยไม่ส่งข้อมูลออกไป cloud และมีสนามทดสอบ CTF ของตัวเอง 9 ข้อ ไว้เทียบผลกับโมเดล base และ frontier model",
  "proj-1.title": "ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "proj-1.description":
    'ทำวิจัยเชิงเทคนิคและทำงานร่วมกับทีม ได้แก่ เครื่องจำลองการบินโดรน VR สำหรับ DTI Unity และเกมเสริมทักษะ "School of Survival" สำหรับ Dentsu ด้วย Roblox',
  "proj-2.title": "CoSI Drone Pilot",
  "proj-2.description":
    "พัฒนาเครื่องจำลองการบินโดรน VR เพื่อฝึกนักบินในสภาพแวดล้อมที่ปลอดภัย และได้พัฒนาระบบฟิสิกส์การบินและระบบควบคุมคอนโทรลเลอร์เพื่อประสบการณ์การฝึกที่สมจริง",
  "proj-3.title": "School of Survival",
  "proj-3.description":
    'พัฒนาเกมจำลองสถานการณ์บน Roblox เพื่อให้ความรู้เรื่อง "Run Hide Fight" การรับมือเหตุกราดยิง ซึ่งได้รับทั้งหมด 9 รางวัล, 8 รางวัลจาก adPeople 2024 และ 1 รางวัลจาก AdFest 2025 และมีผู้เข้าร่วมมากกว่า 256,000 คน โดยใช้ Roblox Lua ในการทำให้โปรโตคอลความปลอดภัยเข้าถึงง่ายและน่าสนใจ',
  "proj-4.title": "IEEE ChatGPT4PCG Competition",
  "proj-4.description":
    "ได้อันดับที่ 3 ของโลกในการแข่งขันทักษะ Prompt Engineering ขั้นสูงในการควบคุม Large Language Models (LLMs) ใช้ AI ได้อย่างแม่นยำ แสดงความสามารถในการควบคุมพฤติกรรม AI เพื่อเป้าหมายแบบเฉพาะ",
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
    "ออกแบบและสร้าง 3D Isometric Room ด้วย Blender โดยใช้ MCP ช่วยในการออกแบบและสร้างโมเดล และ Export เป็น GLB เพื่อใช้ร่วมกับ Web Viewer สร้างโดย Three.js พร้อมระบบ Orbit Controls",

  // ── Contact ──
  "contact.heading": "ติดต่อ",
  "contact.info": "ข้อมูลการติดต่อ",
  "contact.email": "อีเมล",
  "contact.phone": "โทรศัพท์",
  "contact.linkedin": "LinkedIn",
  "contact.location": "ที่ตั้ง",
  "contact.locationValue": "กรุงเทพมหานคร, ประเทศไทย",

  // ── Footer ──
  "footer.inspired": "ดีไซน์ได้แรงบันดาลใจจาก",
  "footer.builtWith": "สร้างด้วย",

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
  "Web Development & Frameworks": "skills.web",
  "DevOps & Infrastructure": "skills.devops",
  "Game & Interactive Media": "skills.game",
  "AI & Machine Learning": "skills.ai",
  "Cybersecurity & Networking": "skills.security",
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
