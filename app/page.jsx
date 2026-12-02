import { profile } from "@/lib/data";
import SpaceBackground from "@/components/SpaceBackground";
import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Activities from "@/components/Activities";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import SiteFooter from "@/components/SiteFooter";
import RevealObserver from "@/components/RevealObserver";
import { ResumeButton, ResumeViewer } from "@/components/Resume";

const aboutChips = [
  ["M.Sc. CS", "90.44% · 2026"],
  ["6th Rank", "Bharathiar University"],
  ["Trainee", "Data Analytics, Anudip Foundation"],
  ["6 Projects", "Excel · SQL · Power BI"],
  ["Insights", "KPIs, dashboards & reporting"],
  ["Speaker", "Event hosting & anchoring"],
];

const education = [
  [
    "2026",
    "M.Sc. Computer Science",
    "Pioneer College of Arts and Science, Jothipuram (Bharathiar University)",
    "90.44% · 6th University Rank",
  ],
  ["2024", "B.Sc. Computer Science", "Pioneer College of Arts and Science, Jothipuram", "89.77%"],
  ["2021", "HSC", "Pioneer Mills Higher Secondary School, Jothipuram", "92.04%"],
  [
    "2019",
    "SSLC",
    "Swami Shivananda Higher Secondary School, Periyanaicken Palayam",
    "92.20% · 2nd Rank",
  ],
];

export default function Page() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <SpaceBackground />
      <SiteNav />
      <main>
        <Hero />
        <section id="about">
          <h2 className="title">About Me</h2>
          <div className="about-grid">
            <div className="card glass term">
              <p className="mono tag">about.md</p>
              <p>
                I am an M.Sc. Computer Science postgraduate with 90.44% and a 6th University
                Rank Holder at Bharathiar University through my affiliated college, Pioneer
                College of Arts and Science. I am passionate about technology, data, and
                continuous learning, with a strong interest in data-driven problem-solving and
                business insights.
              </p>
              <p>
                Currently, I am working as a Data Analytics Trainee at Anudip Foundation, where
                I have completed six practical projects across Microsoft Excel, SQL, and Power
                BI, gaining hands-on experience in data cleaning, analysis, visualization,
                dashboard development, KPI analysis, and deriving meaningful business insights.
              </p>
              <p>
                Alongside my analytics skills in Excel, SQL, and Power BI, I have built a strong
                foundation in Artificial Intelligence (AI), Machine Learning (ML), Generative AI
                (GenAI), and Prompt Engineering. I have applied machine learning in my IT
                Helpdesk SLA Breach Prediction project, preparing data, engineering features,
                and comparing classification models to predict tickets at risk of breaching
                their SLA.
              </p>
              <p>
                Along with my technical skills, I bring strong communication, presentation,
                public speaking, problem-solving, teamwork, and time-management skills,
                sharpened through event hosting and anchoring.
              </p>
              <p>
                I am currently seeking opportunities as a Junior Data Analyst or Reporting
                Analyst, where I can apply my skills, contribute to data-driven solutions, and
                grow professionally.
              </p>
              <div className="btns">
                <ResumeButton className="btn primary" />
                <a
                  className="btn"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="about-side">
              <div className="orbit-list">
                {aboutChips.map(([title, detail]) => (
                  <div className="chip glass" key={title}>
                    <b>{title}</b>
                    <small>{detail}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <Skills />
        <Projects />
        <section id="education">
          <h2 className="title">Education</h2>
          <div className="timeline">
            {education.map(([year, degree, school, score]) => (
              <div className="tl-item card glass" key={degree}>
                <p className="mono tag">{year}</p>
                <h3>{degree}</h3>
                <p>{school}</p>
                <p className="gold mono small">{score}</p>
              </div>
            ))}
          </div>
        </section>
        <Certifications />
        <Activities />
        <Journey />
        <Contact />
      </main>
      <SiteFooter />
      <RevealObserver />
      <ResumeViewer />
    </>
  );
}
