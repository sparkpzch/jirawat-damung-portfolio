## Jirawat Damung – Portfolio Website

This repository contains the source code for **Jirawat Damung’s personal portfolio website**.  
It showcases experience as a **Full-Stack Developer**, **Unity Developer**, and **former Research Assistant** at Bangkok University’s **Center of Specialty Innovation (CoSI)**.

The site is built with **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS 4**, featuring smooth animations and a modern, responsive UI.

---

### Main Sections

- **Hero**: Brief introduction, profile image, and quick links to projects and contact.
- **About Me**: Background as a 3rd-year student, Global AI Competition winner, and past work with:
  - Chulalongkorn Hospital Thai Red Cross Society (Stin-Counseling medical training platform)
  - Dentsu (School of Survival “Run Hide Fight” safety game)
  - Defence Technology Institute (DTI) (CoSI Drone Pilot VR simulator)
- **Skills & Technologies**:
  - Frontend: React, TypeScript, Next.js, Tailwind CSS
  - Backend: Node.js, C#, Python, REST APIs, PostgreSQL, database management
  - DevOps & Tools: Docker, AWS, Git, CI/CD, Linux
  - Other: Unity, System Design, AI Integration, UI/UX, WebSockets, Network Security basics
- **Projects**: Highlighted work, including:
  - **Stin-Counseling** – web-based medical training platform (Next.js, Node.js, AWS, MySQL)
  - **Good Nurse** – medication training simulation (Unity, C#)
  - **School of Survival** – Roblox safety simulation (Lua)
  - **CoSI Drone Pilot** – VR drone simulator (Unity, C#, MySQL)
  - **IEEE ChatGPT4PCG Competition** – LLM-based procedural content generation
  - **Center of Specialty Innovation projects** – cross-functional R&D prototypes
- **Contact**: Email, phone, LinkedIn, location, and GitHub contributions overview.

---

### Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript, React 19
- **Styling**: Tailwind CSS 4, custom design system
- **Animations**: `motion`
- **Icons**: `react-icons` and custom icon components

---

### Getting Started

#### 1. Install dependencies

```bash
npm install
```

#### 2. Run the development server

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

#### 3. Build for production

```bash
npm run build
npm start
```

---

### Project Structure (High Level)

- `app/page.tsx` – main layout that composes all sections
- `app/components/hero-section.tsx` – hero section with intro and social links
- `app/components/about-section.tsx` – background and highlight cards
- `app/components/skills-section.tsx` – categorized skills & technologies
- `app/components/projects-section.tsx` – project cards and external links
- `app/components/contact-section.tsx` – contact info and GitHub contributions
- `app/data/portfolio-data.ts` – centralized data for navigation, skills, projects, and contact info

---

### Deployment

This is a standard Next.js application and can be deployed on platforms such as:

- **Vercel**
- **AWS**, **Dockerized environments**, or other Node-compatible hosting

Build the app with:

```bash
npm run build
```

Then follow your hosting provider’s instructions for deploying a Next.js app.

---

### Contact

- **Email**: `jirawatdamung@gmail.com`
- **LinkedIn**: `Jirawat Damung`
- **Location**: Bangkok, Thailand

For questions about this portfolio or collaboration opportunities, feel free to reach out.
