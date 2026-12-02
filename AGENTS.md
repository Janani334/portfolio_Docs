# AGENTS.md

## What this is
Janani Murugan's single-page portfolio, rebuilt from the original v0/Next.js site that was live at v0-jananimurugan34.vercel.app. **The owner wants the design kept exactly as it is.** Only make content changes they explicitly ask for. Don't restyle, reorder sections or add decoration.

## Architecture
- `app/layout.jsx`: html shell, metadata, font preloads. The `<html>` classes `_1mfHHa_variable _7Ns5vW_variable` are required: they set `--font-inter` / `--font-mono`, which are defined in `globals.css`.
- `app/globals.css`: the original compiled stylesheet, copied verbatim (minified, one line). Font URLs point to `/fonts/*.woff2`. **Do not reformat or edit it.** Put new styles in a separate scoped file, as `app/case-study.css` does.
- `app/page.jsx`: server component. It holds the About and Education markup inline and composes the section components in their original order.
- `components/`: client components ported 1:1 from the original bundle (SpaceBackground, SiteNav, Hero, Skills, Projects + Gallery + TiltCard, Certifications, Activities, Journey, Contact, SiteFooter, RevealObserver, Resume button/viewer, Modal, Lightbox, Icons).
- `components/CaseStudy.jsx`: in-site case-study dialog. It's used only by projects that define `caseStudy` in data (currently the SLA Breach Prediction project).
- `lib/data.js`: all content (profile, nav sections, skills, projects, certifications, activities, journey).

## Conventions
- The resume lives at `/files/Janani_Murugan_Resume.pdf` and is referenced only via `profile.resume`. Its download name is `Janani_Murugan_Resume.pdf`.
- The Resume buttons fire a `resume:open` window event that `ResumeViewer` listens for.
- Lightbox state is `{ id, shots, index, sync }`. `sync` keeps a gallery's index in step with the lightbox.
- The contact form opens the visitor's mail app (`mailto:`). It has no backend, by design.
- The SLA project assets come from github.com/Janani334/ITHelpDesk_SLA-Breach_Prediction. The demo video was re-encoded (15 fps H.264) from the repo's 61 MB recording to about 6.6 MB. Project metrics are copied from the notebook outputs. Never invent metrics or screenshots.
