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
import { ResumeButton, ResumeViewer } from "@/components/Resume"
import TrainingExperience from "@/components/TrainingExperience";


const aboutChips = [
  ["M.Sc. CS", "90.44% · 2026"],
  ["6th Rank", "Bharathiar University"],
  ["Data Analytics Trainee", "Anudip Foundation · Aug-Nov 2026"],
  ["10 Projects", "Excel · SQL · Power BI · Python · ML · GenAI"],
  ["Technical Skills", "Excel · SQL · Power BI · Python · ML · GenAI"],
  ["AI & ML", "Machine Learning · Generative AI"],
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
        I am an M.Sc. Computer Science postgraduate with 90.44% and a 6th
        University Rank at Bharathiar University through Pioneer College
        of Arts and Science. I am interested in technology, data analytics,
        AI, and problem-solving.
      </p>

      <p>
        I completed my Data Analytics training at Anudip Foundation from
        August to November 2026, gaining hands-on experience in Excel, SQL,
        Power BI, Python, Machine Learning, and Generative AI. My experience
        includes data cleaning, preprocessing, analysis, visualization,
        dashboards, database management, predictive modelling, and AI
        application development.
      </p>

      <h3>Projects</h3>
      <ul>
        <li><b>FreshMart Sales Dashboard – Excel:</b> Analyzed 2,500+ transactions and built a dashboard for sales, returns, and profitability.</li>
        <li><b>TrendKart Sales Analysis – Excel:</b> Explored product and customer trends and presented insights through visualizations.</li>
        <li><b>Health Plus Care – SQL:</b> Designed a database for 18 clinics and 220+ specialists; used joins, subqueries, and conditional logic.</li>
        <li><b>AeroHome Manufacturing – Power BI:</b> Built an interactive dashboard to analyze manufacturing performance and KPIs.</li>
        <li><b>Nova Manufacturing – Power BI:</b> Created a dashboard to monitor manufacturing metrics and support data-driven decisions.</li>
        <li><b>IT Support Ticket Classification & SLA Breach Prediction:</b> Preprocessed ticket data and built Logistic Regression and Random Forest models, achieving 87.91% accuracy.</li>
        <li><b>MysteryBox AI – Digital Detective Agency:</b> Built an AI-powered mystery and brain-game app using Python, Streamlit, Gemini API, LangChain, and Supabase PostgreSQL.</li>
        <li><b>Nova University Student Management System:</b> Developed a menu-driven Python app using OOP, input validation, and exception handling.</li>
      </ul>

      <h3>Technical Skills</h3>
      <p>
        Python, SQL, MySQL, PostgreSQL, Excel, Power BI, Machine Learning
        (Logistic Regression, Random Forest, XGBoost, CatBoost), Deep
        Learning, Neural Networks, Keras, Generative AI, LLMs, Prompt
        Engineering, Google Gemini, LangChain, NumPy, Pandas, EDA,
        Feature Engineering, Data Cleaning, Model Evaluation, Streamlit,
        Supabase, GitHub, MySQL Workbench, Word, and PowerPoint.
      </p>

      <h3>Professional Skills</h3>
      <p>
        Communication, Public Speaking, Presentation, Problem-Solving,
        Analytical Thinking, Logical Reasoning, Teamwork, Adaptability,
        and Time Management. Event hosting and anchoring strengthened
        my communication skills.
      </p>

      <p>
        I enjoy exploring data, identifying patterns, and building practical
        technology solutions. I seek opportunities in Data Analytics,
        Business Intelligence, Reporting, AI, and Machine Learning.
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

        <TrainingExperience />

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
