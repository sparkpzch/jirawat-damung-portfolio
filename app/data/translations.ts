export type Locale = "en" | "th";

type TranslationMap = Record<string, string>;

const en: TranslationMap = {
  // ── Nav ──
  "nav.title": "Jirawat Damang",
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.projects": "Projects",
  "nav.contact": "Contact",

  // ── Hero ──
  "hero.greeting": "Hi, I'm",
  "hero.name": "Jirawat Damang",
  "hero.subtitle": "Software Engineer and AI Researcher",
  "hero.bio1": "Software Engineer and Global 3rd Place IEEE AI winner.",
  "hero.bio2":
    "I build web apps, AI tools, and games, with a growing focus on security.",
  "hero.viewWork": "View My Work",
  "hero.contact": "Contact",
  "hero.resume": "Download Resume",

  // ── About ──
  "about.heading": "About Me",
  "about.bio1":
    'I\'m a Software Engineer who builds software across <strong class="text-foreground">AI, cybersecurity, and full-stack web</strong>. Most of my work comes from research at <strong class="text-foreground">Bangkok University\'s CoSI</strong> and a research internship at <strong class="text-foreground">Kanagawa Institute of Technology (KAIT)</strong> in Japan.',
  "about.bio2":
    'At CoSI, I built a VR drone simulator for the <strong class="text-foreground">Defence Technology Institute (DTI)</strong> and a safety game with <strong class="text-foreground">Dentsu</strong> that reached 256,000+ players. For my senior thesis project with <strong class="text-foreground">Novartis</strong>, I built <strong class="text-foreground">NovarQuiz</strong>, an interactive branching quiz platform for healthcare professionals. Through client work, I also built medical training apps for <strong class="text-foreground">Chulalongkorn Hospital</strong>. At KAIT, I built <strong class="text-foreground">Aunda</strong>, a local AI security agent that turns plain-English tasks into gated, verifiable commands.',
  "about.university": "Bangkok University",
  "about.degree": "Bachelor of Science in Game and Interactive Media",
  "about.school": "School of Information Technology and Innovation",
  "about.relevantCoursework": "Relevant Coursework",
  "about.languages": "Languages",
  "about.english": "English (CEFR B1)",
  "about.thai": "Thai (Native)",
  "about.certificates": "Certificates",
  "about.verifyCredential": "Verify Credential",
  "cert-1.issued": "Apr 2025",
  "cert-2.issued": "Dec 2024",

  // ── Experience ──
  "experience.heading": "Experience",
  "expgroup-thesis.label": "Thesis Project",
  "expgroup-thesis.org": "Novartis · Bangkok University",
  "expgroup-thesis.duration": "Apr 2026 - Dec 2026",
  "expgroup-internship.label": "Research Internship",
  "expgroup-internship.org": "Kanagawa Institute of Technology, Japan",
  "expgroup-internship.duration": "Jun 2026 - Jul 2026",
  "expgroup-cosi.label": "Center of Specialty Innovation (CoSI)",
  "expgroup-cosi.org": "Bangkok University",
  "expgroup-cosi.duration": "Nov 2023 - Apr 2025",
  "expgroup-outsource.label": "Client Projects",
  "expgroup-outsource.org": "Chulalongkorn Hospital Thai Red Cross Society",
  "expgroup-outsource.duration": "Apr 2024 - Nov 2024",
  "expgroup-competitions.label": "Competitions & Recognition",
  "expgroup-competitions.org": "Independent research and contests",
  "expgroup-competitions.duration": "Apr 2024 - Aug 2024",
  "exp-8.title": "Research Intern — Aunda AI Penetration Testing Agent",
  "exp-8.org": "Kanagawa Institute of Technology",
  "exp-8.period": "Jun 2026 - Jul 2026",
  "exp-8.description":
    "Completed a research internship at Kanagawa Institute of Technology building Aunda, a local AI agent for automated penetration testing. Fine-tuned Qwen3.5-9B via QLoRA on 13,708 citation-traceable security records and built a Kali Linux CLI harness with human approval gates and anti-hallucination checks.",
  "exp-1.title": "IEEE ChatGPT4PCG Competition — Global 3rd Place",
  "exp-1.org": "IEEE Conference on Games (CoG)",
  "exp-1.period": "Apr 2024 - Aug 2024",
  "exp-1.description":
    "Ranked 3rd worldwide among international researchers in the IEEE ChatGPT4PCG Competition. Demonstrated advanced prompt engineering skills to control Large Language Models for precise procedural content generation.",
  "exp-1.award": "🥉 Global 3rd Place — Among International Researchers",
  "exp-2.title": "Research Assistant — School of Survival (Dentsu)",
  "exp-2.org": "CoSI, Bangkok University",
  "exp-2.period": "Nov 2023 - Apr 2025",
  "exp-2.description":
    "Engineered an immersive Roblox (Lua) simulation for active shooter response education in collaboration with Dentsu. Won 9 awards and engaged 256,000+ participants.",
  "exp-2.award": "🏆 Most Played Project — 256K+ Participants",
  "exp-3.title": "Research Assistant — Center of Specialty Innovation (CoSI)",
  "exp-3.org": "CoSI, Bangkok University",
  "exp-3.period": "Nov 2023 - Apr 2025",
  "exp-3.description":
    'Conducted technical research and collaborated with cross-functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
  "exp-4.title": "Research Assistant — CoSI Drone Pilot (DTI)",
  "exp-4.org": "CoSI, Bangkok University",
  "exp-4.period": "Mar 2024 - Jan 2025",
  "exp-4.description":
    "Developed a VR drone flight simulator in Unity/C# in collaboration with the Defence Technology Institute (DTI). Programmed circular flight trajectories using Polar Coordinate systems.",
  "exp-9.title": "Full-Stack Developer — NovarQuiz",
  "exp-9.org": "Novartis (Thesis Project, Bangkok University)",
  "exp-9.period": "Apr 2026 - Dec 2026",
  "exp-9.description":
    "Built NovarQuiz as a senior thesis project with Novartis, a branching-logic quiz platform for healthcare-professional engagement on Next.js 16 and React 19 with PostgreSQL for persistent content and Firebase Realtime Database for live host-led sessions. Implemented a node-based quiz editor, real-time leaderboards, Gemini AI summaries, an admin analytics dashboard, and rate-limited API routes secured with Firebase Auth and signed session cookies.",
  "exp-6.title": "Full-Stack Developer — Stin-Counseling",
  "exp-6.org": "Chulalongkorn Hospital Thai Red Cross Society",
  "exp-6.period": "Jun 2024 - Nov 2024",
  "exp-6.description":
    "Designed and developed a mental health counseling platform using Next.js, Node.js, and AWS (RDS, S3, Amplify) with CI/CD via GitHub Actions.",
  "exp-7.title": "Game Developer — Good Nurse",
  "exp-7.org": "Chulalongkorn Hospital Thai Red Cross Society",
  "exp-7.period": "Apr 2024 - Oct 2024",
  "exp-7.description":
    "Created a medical simulation game in Unity for nursing training. Designed interactive scenarios and performance evaluation systems.",
  "exp-5.title": "GRCC Racer GP Autonomous AI Car Race — Best Safety Award",
  "exp-5.org": "Bangkok University x Kanagawa Institute of Technology",
  "exp-5.period": "Jun 2024 - Aug 2024",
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
  "proj-10.title": "NovarQuiz — Interactive Branching Quiz Platform",
  "proj-10.period": "Apr 2026 - Dec 2026",
  "proj-10.description":
    "Senior thesis project built with Novartis for healthcare-professional engagement. Architected on Next.js 16 (App Router) and React 19 with PostgreSQL for persistent content and Firebase Realtime Database for live host-led sessions. Features a node-based branching quiz editor, live lobbies with QR/invite join flows, real-time leaderboards, adaptive MP4/HLS video questions, Gemini AI post-quiz summaries with admin review, an analytics dashboard, and Zod-validated, rate-limited APIs secured with Firebase Auth and signed session cookies.",
  "proj-9.title": "Aunda — AI Penetration Testing Agent",
  "proj-9.period": "Jun 2026 - Jul 2026",
  "proj-9.description":
    "An autonomous, privacy-first penetration testing agent built during a research internship at Kanagawa Institute of Technology. Fine-tuned Qwen3.5-9B (QLoRA) on 13,708 citation-traceable security records from ExploitDB, Nuclei, MITRE ATT&CK, and PayloadsAllTheThings, then paired it with a Kali Linux CLI harness that gates every command behind explicit human approval, blocks destructive commands, and cross-checks claimed findings against real output to catch hallucinations. Runs fully locally with no data sent to any cloud LLM, and is benchmarked against base and frontier models using a self-hosted 9-flag CTF range.",
  "proj-1.title": "Center of Specialty Innovation",
  "proj-1.period": "Nov 2023 - Apr 2025",
  "proj-1.description":
    'Conducted technical research and collaborated with cross functional teams to deliver functional prototypes including a VR drone flight simulator for the DTI (Unity/C#) and a "Run Hide Fight" safety game for Dentsu (Roblox/Lua).',
  "proj-2.title": "CoSI Drone Pilot",
  "proj-2.period": "Mar 2024 - Jan 2025",
  "proj-2.description":
    "Developed a Virtual Reality (VR) drone flight simulator to train pilots in a risk-free environment. I implemented realistic flight physics and controller input systems to ensure an immersive training experience.",
  "proj-3.title": "School of Survival",
  "proj-3.period": "Nov 2023 - Apr 2025",
  "proj-3.description":
    'Programmed a Roblox simulation to educate users on the "Run Hide Fight" active shooter response strategy. Won 9 awards, 8 from adPeople 2024 and 1 from AdFest 2025 and engaged 256,000+ participants. I utilized Lua scripting to gamify complex safety protocols making them accessible and engaging for a wide audience.',
  "proj-4.title": "IEEE ChatGPT4PCG Competition",
  "proj-4.period": "Apr 2024 - Aug 2024",
  "proj-4.description":
    "Achieved Global 3rd Place for advanced Prompt Engineering skills in controlling Large Language Models (LLMs). Successfully utilized AI to generate precise procedural content, demonstrating the ability to guide AI behavior for specific design goals.",
  "proj-5.title": "GRCC Racer GP Autonomous AI Car Race",
  "proj-5.period": "Jun 2024 - Aug 2024",
  "proj-5.description":
    "Developed an autonomous racing car using the DonkeyCar AI framework. Won Best Safety Award for obstacle avoidance and vehicle stability in an autonomous AI car race competition.",
  "proj-6.title": "Stin-Counseling",
  "proj-6.period": "Jun 2024 - Nov 2024",
  "proj-6.description":
    "A web-based training platform designed for psychiatric medical students to practice counseling skills. I architected the Full-Stack solution using Next.js and Node.js, managed data with AWS (RDS/S3) and established CI/CD pipelines for automated deployment.",
  "proj-7.title": "Good Nurse",
  "proj-7.period": "Apr 2024 - Oct 2024",
  "proj-7.description":
    "Developed a simulation game designed to train nurses in critical medication selection and decision-making processes. I implemented core gameplay mechanics and UX/UI using Unity (C#) to ensure an interactive and effective learning experience.",
  "proj-8.title": "3D Isometric Room",
  "proj-8.period": "Mar 2026",
  "proj-8.description":
    "Designed and modeled a detailed 3D isometric room scene in Blender with MCP, exported it as GLB, and built an interactive web viewer with Three.js featuring orbit controls.",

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
  "hero.bio1": "วิศวกรซอฟต์แวร์และเจ้าของรางวัลอันดับ 3 การแข่งขัน AI ระดับโลกจาก IEEE",
  "hero.bio2":
    "พัฒนาเว็บแอป ระบบ AI และเกม พร้อมต่อยอดด้านความปลอดภัยไซเบอร์",
  "hero.viewWork": "ดูผลงาน",
  "hero.contact": "ติดต่อ",
  "hero.resume": "ดาวน์โหลด Resume",

  // ── About ──
  "about.heading": "เกี่ยวกับผม",
  "about.bio1":
    'ผมเป็น Software Engineer ที่พัฒนาซอฟต์แวร์ด้าน <strong class="text-foreground">AI, Cybersecurity และ Full-Stack Web</strong> ผลงานส่วนใหญ่มาจากการเป็นผู้ช่วยวิจัยที่ <strong class="text-foreground">CoSI มหาวิทยาลัยกรุงเทพ</strong> และฝึกงานวิจัยที่ <strong class="text-foreground">Kanagawa Institute of Technology (KAIT)</strong> ประเทศญี่ปุ่น',
  "about.bio2":
    'ที่ CoSI ผมพัฒนาเครื่องจำลองการบินโดรน VR ให้ <strong class="text-foreground">สถาบันเทคโนโลยีป้องกันประเทศ (DTI)</strong> และเกมฝึกความปลอดภัยร่วมกับ <strong class="text-foreground">Dentsu</strong> ที่มีผู้เล่นกว่า 256,000 คน ในส่วนโปรเจกต์จบการศึกษา (Thesis Project) ร่วมกับ <strong class="text-foreground">Novartis</strong> ผมพัฒนา <strong class="text-foreground">NovarQuiz</strong> แพลตฟอร์มควิซแบบแตกกิ่งสำหรับบุคลากรทางการแพทย์ และมีผลงานพัฒนาแอปฝึกอบรมทางการแพทย์ให้ <strong class="text-foreground">โรงพยาบาลจุฬาลงกรณ์</strong> ส่วนตอนฝึกงานที่ KAIT ผมสร้าง <strong class="text-foreground">Aunda</strong> ตัวช่วย AI ด้านความปลอดภัยที่แปลงคำสั่งภาษาคนให้รันได้จริงพร้อมระบบอนุมัติและตรวจสอบผล',
  "about.university": "มหาวิทยาลัยกรุงเทพ",
  "about.degree": "วิทยาศาสตรบัณฑิต สาขาเกมและสื่อเชิงโต้ตอบ",
  "about.school": "คณะเทคโนโลยีสารสนเทศและนวัตกรรม",
  "about.relevantCoursework": "วิชาที่เกี่ยวข้อง (Relevant Coursework)",
  "about.languages": "ภาษา",
  "about.english": "อังกฤษ (CEFR B1)",
  "about.thai": "ไทย (ภาษาแม่)",
  "about.certificates": "ใบรับรอง (Certificates)",
  "about.verifyCredential": "ตรวจสอบใบรับรอง",
  "cert-1.issued": "เม.ย. 2568",
  "cert-2.issued": "ธ.ค. 2567",

  // ── Experience ──
  "experience.heading": "ประสบการณ์",
  "expgroup-thesis.label": "โปรเจกต์จบการศึกษา (Thesis Project)",
  "expgroup-thesis.org": "Novartis · มหาวิทยาลัยกรุงเทพ",
  "expgroup-thesis.duration": "เม.ย. 2569 - ธ.ค. 2569",
  "expgroup-internship.label": "นักศึกษาฝึกงานวิจัย",
  "expgroup-internship.org": "สถาบันเทคโนโลยีคานากาวะ ประเทศญี่ปุ่น",
  "expgroup-internship.duration": "มิ.ย. 2569 - ก.ค. 2569",
  "expgroup-cosi.label": "ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "expgroup-cosi.org": "มหาวิทยาลัยกรุงเทพ",
  "expgroup-cosi.duration": "พ.ย. 2566 - เม.ย. 2568",
  "expgroup-outsource.label": "โปรเจกต์ให้องค์กรภายนอก",
  "expgroup-outsource.org": "โรงพยาบาลจุฬาลงกรณ์สภากาชาดไทย",
  "expgroup-outsource.duration": "เม.ย. 2567 - พ.ย. 2567",
  "expgroup-competitions.label": "การแข่งขันและรางวัล",
  "expgroup-competitions.org": "งานวิจัยและการแข่งขันส่วนตัว",
  "expgroup-competitions.duration": "เม.ย. 2567 - ส.ค. 2567",
  "exp-8.title": "นักศึกษาฝึกงานวิจัย — โปรเจกต์ Aunda (AI Penetration Testing Agent)",
  "exp-8.org": "สถาบันเทคโนโลยีคานากาวะ",
  "exp-8.period": "มิ.ย. 2569 - ก.ค. 2569",
  "exp-8.description":
    "ฝึกงานวิจัยที่สถาบันเทคโนโลยีคานากาวะ พัฒนา Aunda ตัวช่วย AI สำหรับทดสอบเจาะระบบ (Penetration Testing) แบบรันในเครื่อง โดย Fine-tune โมเดล Qwen3.5-9B ด้วยเทคนิค QLoRA บนชุดข้อมูลความปลอดภัยที่ตรวจสอบแหล่งที่มาได้กว่า 13,708 รายการ พร้อมสร้าง CLI harness บน Kali Linux ที่มีระบบอนุมัติคำสั่งจากมนุษย์และตรวจจับการหลอน (hallucination)",
  "exp-1.title":
    "IEEE ChatGPT4PCG Competition — อันดับที่ 3 ในการแข่งขันระดับโลก",
  "exp-1.org": "IEEE Conference on Games (CoG)",
  "exp-1.period": "เม.ย. 2567 - ส.ค. 2567",
  "exp-1.description":
    "ได้อันดับที่ 3 ของโลกในการแข่งขัน IEEE ChatGPT4PCG ท่ามกลางนักวิจัยนานาชาติในการแสดงทักษะ Prompt Engineering ขั้นสูงเพื่อควบคุม Large Language Models ในการทำงาน",
  "exp-1.award":
    "🥉 อันดับที่ 3 ในการแข่งขันระดับโลก — ท่ามกลางนักวิจัยนานาชาติ",
  "exp-2.title": "ผู้ช่วยนักวิจัย — School of Survival (Dentsu)",
  "exp-2.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-2.period": "พ.ย. 2566 - เม.ย. 2568",
  "exp-2.description":
    "พัฒนาเกมจำลองสถานการณ์บน Roblox ด้วย Lua เพื่อให้ความรู้เรื่องการรับมือเหตุกราดยิงที่โรงเรียนร่วมกับ Dentsu และได้รับ 9 รางวัลและมีผู้เข้าร่วมมากกว่า 256,000 คน",
  "exp-2.award": "🏆 โปรเจกต์ยอดนิยม — ผู้เข้าร่วม 256K+",
  "exp-3.title": "ผู้ช่วยนักวิจัย — ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "exp-3.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-3.period": "พ.ย. 2566 - เม.ย. 2568",
  "exp-3.description":
    'ทำวิจัยเชิงเทคนิคและทำงานร่วมกับทีม ได้แก่ เครื่องจำลองการบินโดรน VR สำหรับ DTI พัฒนาโดย Unity และเกมเสริมทักษะ "School of Survival" สำหรับ Dentsu ที่พัฒนาโดย Roblox',
  "exp-4.title": "ผู้ช่วยนักวิจัย — CoSI Drone Pilot (DTI)",
  "exp-4.org": "CoSI, มหาวิทยาลัยกรุงเทพ",
  "exp-4.period": "มี.ค. 2567 - ม.ค. 2568",
  "exp-4.description":
    "พัฒนาเครื่องจำลองการบินโดรน VR ด้วย Unity ร่วมกับสถาบันเทคโนโลยีป้องกันประเทศ (DTI) โดยหน้าที่ของผมคือเขียนโปรแกรมเส้นทางบินวงกลมโดยใช้ Polar Coordinate",
  "exp-9.title": "Full-Stack Developer — NovarQuiz",
  "exp-9.org": "Novartis (โปรเจกต์จบการศึกษา, มหาวิทยาลัยกรุงเทพ)",
  "exp-9.period": "เม.ย. 2569 - ธ.ค. 2569",
  "exp-9.description":
    "พัฒนา NovarQuiz เป็นโปรเจกต์จบการศึกษาร่วมกับ Novartis แพลตฟอร์มควิซแบบแตกกิ่งเนื้อหา (branching logic) สำหรับสร้าง engagement กับบุคลากรทางการแพทย์ ด้วย Next.js 16 และ React 19 โดยใช้ PostgreSQL เก็บข้อมูลถาวรและ Firebase Realtime Database สำหรับเซสชันสดที่มีผู้ดำเนินรายการ พร้อมตัวแก้ไขคำถามแบบกราฟ กระดานผู้นำแบบเรียลไทม์ สรุปผลด้วย Gemini AI แดชบอร์ดวิเคราะห์ข้อมูล และ API ที่มี rate limit และยืนยันตัวตนด้วย Firebase Auth ร่วมกับ session cookie แบบเซ็นชื่อ",
  "exp-5.title": "GRCC Racer GP Autonomous AI Car Race — รางวัล Best Safety",
  "exp-5.org": "มหาวิทยาลัยกรุงเทพ x สถาบันเทคโนโลยีคานากาวะ",
  "exp-5.period": "มิ.ย. 2567 - ส.ค. 2567",
  "exp-5.description":
    "พัฒนารถแข่งอัตโนมัติโดยใช้ DonkeyCar AI framework ได้รับรางวัล Best Safety Award สำหรับการหลบหลีกสิ่งกีดขวางและความเสถียรของรถ",
  "exp-6.title": "Full-Stack Developer — Stin-Counseling",
  "exp-6.org": "โรงพยาบาลจุฬาลงกรณ์สภากาชาดไทย",
  "exp-6.period": "มิ.ย. 2567 - พ.ย. 2567",
  "exp-6.description":
    "ออกแบบและพัฒนาแพลตฟอร์มให้คำปรึกษาสุขภาพจิตโดยใช้ Next.js, Node.js และ AWS (RDS, S3, Amplify) พร้อม CI/CD ผ่าน GitHub Actions",
  "exp-7.title": "Game Developer — Good Nurse",
  "exp-7.org": "โรงพยาบาลจุฬาลงกรณ์สภากาชาดไทย",
  "exp-7.period": "เม.ย. 2567 - ต.ค. 2567",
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
  "proj-10.title": "NovarQuiz — แพลตฟอร์มควิซแบบแตกกิ่งเนื้อหา",
  "proj-10.period": "เม.ย. 2569 - ธ.ค. 2569",
  "proj-10.description":
    "โปรเจกต์จบการศึกษาร่วมกับ Novartis สำหรับสร้าง engagement กับบุคลากรทางการแพทย์ พัฒนาด้วย Next.js 16 (App Router) และ React 19 ใช้ PostgreSQL เก็บข้อมูลถาวรและ Firebase Realtime Database สำหรับเซสชันสด มาพร้อมตัวแก้ไขคำถามแบบกราฟแตกกิ่ง (node-based editor) ห้องรอแบบสดพร้อม QR/ลิงก์เชิญ กระดานผู้นำแบบเรียลไทม์ คำถามวิดีโอแบบ MP4/HLS สรุปผลด้วย Gemini AI พร้อมระบบตรวจสอบจากแอดมิน แดชบอร์ดวิเคราะห์ข้อมูล และ API ที่ตรวจสอบด้วย Zod จำกัด rate limit และยืนยันตัวตนผ่าน Firebase Auth ร่วมกับ session cookie แบบเซ็นชื่อ",
  "proj-9.title": "Aunda — ตัวช่วยทดสอบเจาะระบบด้วย AI",
  "proj-9.period": "มิ.ย. 2569 - ก.ค. 2569",
  "proj-9.description":
    "ตัวช่วยทดสอบเจาะระบบ (Penetration Testing) ที่ทำงานได้ด้วยตัวเองและเน้นความเป็นส่วนตัว พัฒนาขึ้นระหว่างฝึกงานวิจัยที่สถาบันเทคโนโลยีคานากาวะ โดย Fine-tune โมเดล Qwen3.5-9B ด้วยเทคนิค QLoRA บนข้อมูลความปลอดภัยที่ตรวจสอบแหล่งที่มาได้กว่า 13,708 รายการ จาก ExploitDB, Nuclei, MITRE ATT&CK และ PayloadsAllTheThings จับคู่กับ CLI harness บน Kali Linux ที่ต้องได้รับการอนุมัติจากมนุษย์ก่อนรันคำสั่งทุกครั้ง บล็อกคำสั่งอันตราย และตรวจสอบผลลัพธ์จริงก่อนยืนยันว่าเจอช่องโหว่จริงเพื่อลดการหลอน (hallucination) ทำงานแบบรันในเครื่องทั้งหมดโดยไม่ส่งข้อมูลออกไป cloud และมีสนามทดสอบ CTF ของตัวเอง 9 ข้อ ไว้เทียบผลกับโมเดล base และ frontier model",
  "proj-1.title": "ศูนย์นวัตกรรมเฉพาะทาง (CoSI)",
  "proj-1.period": "พ.ย. 2566 - เม.ย. 2568",
  "proj-1.description":
    'ทำวิจัยเชิงเทคนิคและทำงานร่วมกับทีม ได้แก่ เครื่องจำลองการบินโดรน VR สำหรับ DTI Unity และเกมเสริมทักษะ "School of Survival" สำหรับ Dentsu ด้วย Roblox',
  "proj-2.title": "CoSI Drone Pilot",
  "proj-2.period": "มี.ค. 2567 - ม.ค. 2568",
  "proj-2.description":
    "พัฒนาเครื่องจำลองการบินโดรน VR เพื่อฝึกนักบินในสภาพแวดล้อมที่ปลอดภัย และได้พัฒนาระบบฟิสิกส์การบินและระบบควบคุมคอนโทรลเลอร์เพื่อประสบการณ์การฝึกที่สมจริง",
  "proj-3.title": "School of Survival",
  "proj-3.period": "พ.ย. 2566 - เม.ย. 2568",
  "proj-3.description":
    'พัฒนาเกมจำลองสถานการณ์บน Roblox เพื่อให้ความรู้เรื่อง "Run Hide Fight" การรับมือเหตุกราดยิง ซึ่งได้รับทั้งหมด 9 รางวัล, 8 รางวัลจาก adPeople 2024 และ 1 รางวัลจาก AdFest 2025 และมีผู้เข้าร่วมมากกว่า 256,000 คน โดยใช้ Roblox Lua ในการทำให้โปรโตคอลความปลอดภัยเข้าถึงง่ายและน่าสนใจ',
  "proj-4.title": "IEEE ChatGPT4PCG Competition",
  "proj-4.period": "เม.ย. 2567 - ส.ค. 2567",
  "proj-4.description":
    "ได้อันดับที่ 3 ของโลกในการแข่งขันทักษะ Prompt Engineering ขั้นสูงในการควบคุม Large Language Models (LLMs) ใช้ AI ได้อย่างแม่นยำ แสดงความสามารถในการควบคุมพฤติกรรม AI เพื่อเป้าหมายแบบเฉพาะ",
  "proj-5.title": "GRCC Racer GP Autonomous AI Car Race",
  "proj-5.period": "มิ.ย. 2567 - ส.ค. 2567",
  "proj-5.description":
    "พัฒนารถแข่งอัตโนมัติโดยใช้ DonkeyCar AI framework ได้รับรางวัล Best Safety Award สำหรับการหลบหลีกสิ่งกีดขวางและความเสถียรของรถในการแข่งขัน",
  "proj-6.title": "Stin-Counseling",
  "proj-6.period": "มิ.ย. 2567 - พ.ย. 2567",
  "proj-6.description":
    "แพลตฟอร์มฝึกอบรมบนเว็บสำหรับนักศึกษาแพทย์จิตเวชเพื่อฝึกทักษะการให้คำปรึกษา ผมออกแบบระบบ Full-Stack โดยใช้ Next.js และ Node.js จัดการข้อมูลด้วย AWS (RDS/S3) และสร้าง CI/CD สำหรับการ Deploy อัตโนมัติ",
  "proj-7.title": "Good Nurse",
  "proj-7.period": "เม.ย. 2567 - ต.ค. 2567",
  "proj-7.description":
    "พัฒนาเกมจำลองสำหรับฝึกอบรมพยาบาลในการเลือกยาและการตัดสินใจ ผมพัฒนาระบบเกมเพลย์และ UX/UI ด้วย Unity เพื่อประสบการณ์การเรียนรู้ที่มีประสิทธิภาพ",
  "proj-8.title": "3D Isometric Room",
  "proj-8.period": "มี.ค. 2569",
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
