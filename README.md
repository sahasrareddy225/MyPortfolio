# Singireddy Sahasra Reddy — Personal Developer Portfolio

A clean, modern, light-themed personal portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** for Software Engineer Intern, SDE Intern, and software development applications.

## Features

- **Modern Blue Identity** built on deep navy (`#102D59`), royal blue (`#2563EB`), primary blue (`#4776E6`), sky blue (`#93C5FD`), pale blue (`#DBEAFE`), ice blue (`#EFF6FF`), crisp white cards (`#FFFFFF`), and `#F8FAFC` surfaces.
- **Responsive Navigation** with sticky header, active section highlighting, smooth scrolling, and accessible mobile hamburger menu.
- **Hero Section** with intro, role headline, CTAs (`View My Projects`, `Download Resume`), social links, and an editorial profile portrait container with an automatic placeholder fallback.
- **About & Education** highlighting academic excellence (9.93/10 CGPA at KL University, Class XII 89%, Class X 97% at Mount Carmel Global School).
- **Technical Skills** organized into 7 clear categories without fake progress bars.
- **Internship Experience** showcasing StepUp Intern (Remote, June 2026 – August 2026).
- **Projects Showcase** with category filters (`All Projects`, `Full-Stack`, `Microservices`, `AI & ML`) and custom architectural/UI previews for ProjectPulse, CulinaryConnect, PaySim Fraud Detection, and BriefReady.
- **Achievements, Volunteering & Certifications** in clean, consistent card layouts.
- **Contact Section** with clickable `mailto:` and `tel:` links, copy-to-clipboard buttons, and developer profile links.
- **Safe Resume Handling** that checks for `public/resume.pdf` before downloading and shows a helpful inline notice if not yet uploaded.

## Project Structure

```text
sahasra-portfolio/
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   └── profile.jpg        # Add your photograph here
│   └── resume.pdf             # Add your resume PDF here
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProfilePortrait.jsx
│   │   ├── ProjectVisual.jsx
│   │   ├── ResumeButton.jsx
│   │   ├── Reveal.jsx
│   │   ├── SectionHeader.jsx
│   │   └── SocialLinks.jsx
│   ├── data/
│   │   └── portfolioData.js   # Centralized content & configurable URLs
│   ├── sections/
│   │   ├── AboutSection.jsx
│   │   ├── AchievementsSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── SkillsSection.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customization Checklist

1. **Profile Photograph**: Place your photo at `public/images/profile.jpg` (recommended 4:5 portrait, e.g., `800×1000px`). The portfolio automatically displays it and falls back cleanly if missing.
2. **Resume PDF**: Place your resume at `public/resume.pdf`. Clicking **Download Resume** will download it directly.
3. **Configurable Links**: Open `src/data/portfolioData.js` to add:
   - `githubUrl` (and optional `liveUrl` / `screenshot`) for your projects
   - `url` for **CodeChef** and **Codeforces** in `SOCIAL_PROFILES`
   - `credentialUrl` / `certificateImage` for your certifications

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploying to GitHub & Vercel

1. Initialize Git and push to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
3. Vercel will auto-detect **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. Any future `git push` to `main` automatically triggers a fresh deployment.
