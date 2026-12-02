# Janani Murugan · Portfolio

Personal portfolio of Janani Murugan: M.Sc. Computer Science (6th University Rank, Bharathiar University) and Data Analytics Trainee. It's a single page with a "space" theme (animated starfield, nebula, moon, cursor glow and zoomable universe). The page has these sections: Home, About, Skills, Projects, Education, Certifications, Activities, Journey and Contact.

## Tech

- **Next.js 15 (App Router) + React 19**, plain JavaScript (JSX)
- One global stylesheet (`app/globals.css`) carried over unchanged from the original site, plus a small scoped stylesheet for the project case-study dialog (`app/case-study.css`)
- Self-hosted Inter and JetBrains Mono fonts (`public/fonts`)
- Deployed on **Netlify**

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Editing content

All text, projects, skills, certifications, activities and journey stops are in `lib/data.js`. The About and Education sections are in `app/page.jsx`.

- **Resume:** replace `public/files/Janani_Murugan_Resume.pdf` (every Resume button uses this file).
- **Projects:** add an entry to `projects` in `lib/data.js`. Screenshots go in `public/img/projects/`, demo videos in `public/videos/`. A project with a `caseStudy` object opens an in-site case study. Without one, the Case Study button links to the `readme` URL.
