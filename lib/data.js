// All portfolio content lives here. Components only render what is defined below.

const repo = "https://github.com/Janani334/JananiMurugan";
const tree = (p) => `${repo}/tree/main/${p}`;
const blob = (p) => `${repo}/blob/main/${p}`;

export const profile = {
  name: "Janani Murugan",
  initials: "JM",
  role: "Excel · SQL · Power BI · AI & ML · Python · Generative AI",
  email: "jananim373@gmail.com",
  phone: "+91 90421 25373",
  location: "Tamil Nadu, India",
  photo: "/img/janani-portrait.jpg",
  resume: "/files/Janani_Murugan_Resume.pdf",
  github: "https://github.com/Janani334",
  repo,
  linkedin: "https://www.linkedin.com/in/m--janani",
  quote: '"Turning raw data into clear stories that drive better decisions."',
};

export const sections = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["training", "Training & Experience"],
  ["certifications", "Certifications"],
  ["activities", "Activities"],
  ["journey", "Journey"],
  ["contact", "Contact"],
];


export const skillGroups = [
  {
    title: "Programming & Python",
    items: [
      ["Python", "Programming, data processing, automation, and application development."],
      ["SQL", "Writing queries, joins, subqueries, aggregations, and database operations."],
      ["NumPy", "Numerical computing and array operations."],
      ["Pandas", "Data manipulation, cleaning, and preprocessing."],
      ["Matplotlib", "Creating charts and visualizing data patterns."],
      ["Seaborn", "Statistical data visualization and graphical analysis."],
      ["Object-Oriented Programming (OOP)", "Working with classes, objects, inheritance, and reusable code."],
      ["Exception Handling", "Managing runtime errors and handling unexpected situations."],
      ["Input Validation", "Validating user inputs and maintaining data accuracy."]
    ],
  },
  {
    title: "Data Analytics",
    items: [
      ["Data Cleaning", "Identifying and handling missing values, duplicates, and inconsistencies."],
      ["Data Preprocessing", "Preparing and transforming raw data for analysis and modeling."],
      ["Data Validation", "Checking data quality, consistency, and accuracy."],
      ["Exploratory Data Analysis (EDA)", "Exploring datasets to identify patterns, trends, and relationships."],
      ["Feature Engineering", "Creating and transforming features to improve model performance."],
      ["Statistical Analysis", "Applying mean, median, mode, standard deviation, and correlation."],
      ["Data Interpretation", "Understanding analytical results and extracting meaningful insights."]
    ],
  },
  {
    title: "Data Visualization",
    items: [
      ["Microsoft Excel", "Data analysis, Pivot Tables, Power Query, and reporting."],
      ["Power BI", "DAX, data modeling, KPI analysis, and interactive dashboard development."],
      ["Dashboard Development", "Designing interactive dashboards for data-driven decision-making."]
    ],
  },
  {
    title: "Machine Learning & Deep Learning",
    items: [
      ["Supervised Learning", "Building predictive models using labeled datasets."],
      ["Unsupervised Learning", "Discovering hidden patterns and structures in unlabeled data."],
      ["Logistic Regression", "Classification and predictive modeling."],
      ["Random Forest", "Ensemble learning for classification and prediction."],
      ["XGBoost", "Gradient boosting for predictive modeling."],
      ["CatBoost", "Gradient boosting for classification and prediction."],
      ["Model Evaluation", "Evaluating models using accuracy, precision, recall, and confusion matrix."],
      ["Neural Networks", "Understanding neural network architectures and learning processes."],
      ["Keras", "Building and working with neural network models."]
    ],
  },
  {
    title: "Generative AI & LLMs",
    items: [
      ["Generative AI", "Developing AI-powered applications using generative models."],
      ["Prompt Engineering", "Designing effective prompts to improve AI-generated responses."],
      ["Google Gemini", "Integrating Gemini models into AI-powered applications."],
      ["LLMs", "Exploring large language models and their applications."],
      ["Natural Language Processing (NLP)", "Processing and understanding human language using AI."],
      ["Transformer Architecture", "Understanding transformer-based language model architecture."],
      ["Retrieval-Augmented Generation (RAG)", "Connecting language models with external knowledge sources."],
      ["Embeddings", "Converting text into numerical representations for semantic search."],
      ["Vector Databases", "Storing and retrieving vector embeddings for similarity search."],
      ["LangChain", "Building LLM-based applications and AI workflows."],
      ["Gemini API", "Integrating Google Gemini API into Python applications."],
      ["OpenAI API", "Connecting OpenAI models with AI-powered applications."],
      ["Chatbot Development", "Building conversational AI applications."]
    ],
  },
  {
    title: "Backend, Database & Tools",
    items: [
      ["Streamlit", "Building interactive Python-based web applications."],
      ["Google Colab", "Developing and experimenting with Python and machine learning models."],
      ["MySQL", "Relational database management and SQL operations."],
      ["MySQL Workbench", "Database development, query execution, and management."],
      ["Supabase", "Cloud database integration and application data management."],
      ["GitHub", "Version control, repository management, and project collaboration."]
    ],
  },
  {
    title: "Soft Skills",
    items: [
      ["Communication", "Written and verbal communication."],
      ["Problem-Solving", "Identifying issues and developing practical solutions."],
      ["Analytical Thinking", "Analyzing information and identifying meaningful insights."],
      ["Logical Reasoning", "Applying logical approaches to solve problems."],
      ["Attention to Detail", "Maintaining accuracy and consistency in work."],
      ["Team Collaboration", "Working effectively with team members."],
      ["Quick Learning & Adaptability", "Learning new technologies and adapting to changes."],
      ["Time Management", "Prioritizing tasks and managing time effectively."]
    ],
  },
];


const slaRepo = "https://github.com/Janani334/ITHelpDesk_SLA-Breach_Prediction";
const sla = (f) => `/img/projects/sla/${f}`;

const mbRepo = "https://github.com/Janani334/MysteryBoxAI";
const mb = (f) => `/img/projects/mysterybox/${f}`;

export const projects = [
  {
    id: "mysterybox-ai",
    tool: "Gen AI",
    title: "MysteryBox AI – The Digital Detective Agency",
    summary:
      "AI-powered detective and brain-game web app built with Python, Streamlit and Google Gemini. Players open AI-generated mystery cases, solve interactive challenges, earn XP and coins, climb 100 levels in every category and compete on a live leaderboard.",
    features: [
      "Fresh mysteries & questions generated by Gemini",
      "18 categories · 12 activity types",
      "100 levels per category with XP, coins, hearts & ranks",
      "AI Detective Chat that guides with clues",
      "Secure login, cloud database & admin panel",
    ],
    tags: ["Python", "Streamlit", "Google Gemini", "LangChain", "Supabase"],
    shots: [
      [mb("dashboard.jpg"), "Home page with level, XP, coins and hearts"],
      [mb("home.jpg"), "Welcome to MysteryBox AI"],
      [mb("game-zone.jpg"), "Game Zone: choose category, topic and activity"],
      [mb("level-map.jpg"), "Animated level map"],
      [mb("reviews.jpg"), "Ratings & reviews"],
      [mb("admin-panel.jpg"), "Admin panel"],
      [mb("signup.jpg"), "Create your detective account"],
    ],
    github: mbRepo,
    live: "https://jm-mysteryboxai.streamlit.app",
    video: "/videos/mysterybox.mp4",
    video2: "/videos/MysteryBox_AI_Demo.mp4",
    caseStudy: {
      labels: {
        dataPreparation: "How the App Works",
        modelDevelopment: "What I Built",
        dashboard: "App Preview",
        insights: "Challenges & Solutions",
        repo: "Source code (app.py, database.py), requirements, README and the full demo video are available on GitHub.",
      },
      overview: [
        "MysteryBox AI turns learning and problem-solving into a detective adventure. Instead of a fixed question bank, every mystery case and every game question is created fresh by Google Gemini based on the category, topic, activity type, age group and difficulty the player chooses.",
        "Most quiz and puzzle apps repeat the same questions after a few rounds. MysteryBox AI gives unlimited fresh content, wraps learning inside detective stories, and keeps players motivated with levels, hearts, coins, ranks and a leaderboard. It is a complete application with user accounts, a cloud database, security, an admin panel and cloud deployment.",
      ],
      technologies: [
        "Python",
        "Streamlit",
        "Google Gemini",
        "LangChain",
        "Supabase (PostgreSQL)",
        "psycopg2",
        "HTML, CSS & JavaScript",
        "Wikimedia Commons & Openverse APIs",
        "Pillow",
        "Pandas",
        "python-dotenv",
        "Git & GitHub",
        "Streamlit Community Cloud",
      ],
      dataPreparation: [
        "Players sign up with a Gmail address, username, password and gender (for a default avatar), then log in with Gmail or username. A secure cookie keeps them logged in.",
        "The player picks a category, topic, activity type and age group (Children, Teenagers, Adults or All Ages).",
        "The app sends a designed prompt to Google Gemini through LangChain, which returns the mystery case or five questions as JSON. The app checks and cleans every question.",
        "Questions appear one at a time with real photos (Wikimedia Commons, Openverse as backup), emoji scenes, options or text boxes. Hints can be bought with coins.",
        "Correct answers give +20 XP and +10 coins; wrong answers cost a heart. Scoring 3 out of 5 unlocks the next level, and progress is saved permanently.",
      ],
      modelDevelopment: [
        "AI integration: wrote prompts for mystery cases, 12 activity types and the Detective Chat, and parsed and validated Gemini's JSON output.",
        "Game design: level, heart, coin, XP and rank systems (Rookie → Investigator → Detective → Master Detective), 100 levels per category with automatic difficulty and an animated level map.",
        "Database: 7 tables in Supabase PostgreSQL for players, logins, sessions, game progress, history, category levels and reviews, with Row Level Security and save-and-resume for unfinished games.",
        "Security: hashed and salted passwords, hashed login tokens that expire, a protected admin login, and secrets kept in .env / Streamlit Secrets.",
        "Dashboards: player dashboard, case history with accuracy chart, live leaderboard that refreshes every 30 seconds, ratings & reviews, and a 7-tab admin panel with CSV export and backup.",
        "Extras: typo-tolerant answer checking, background music (YouTube and Spotify links supported), sound effects and a custom dark purple and pink theme.",
      ],
      insights: [
        "AI sometimes returned badly formatted answers → asked for strict JSON and added code to check and clean every question.",
        "Pictures did not always match or load → Wikimedia Commons first, Openverse as backup, shorter search words and a Retry button.",
        "Player data was lost when the cloud app restarted → moved the database to Supabase PostgreSQL for permanent storage.",
        "Players lost progress after refreshing → saved every game step in the database and restored it on login.",
        "Small spelling mistakes marked answers wrong → added similarity matching for typed answers.",
      ],
    },
  },
  {
    id: "sla-breach-prediction",
    tool: "Machine Learning",
    title: "IT Helpdesk SLA Breach Prediction",
    summary:
      "Excel analytics and a Python machine learning model on 1,515 IT Help Desk tickets to monitor SLA performance and predict which tickets are likely to breach their resolution SLA.",
    features: [
      "Interactive Excel SLA dashboard",
      "Datetime feature engineering",
      "Logistic Regression · Random Forest · XGBoost · CatBoost",
      "Class imbalance & threshold tuning",
      "New-ticket prediction system",
    ],
    tags: ["Python", "Scikit-learn", "Machine Learning", "Excel"],
    shots: [
      [sla("sla-dashboard.png"), "IT Help Desk SLA dashboard"],
      [sla("1-dataload.png"), "Loading the dataset"],
      [sla("2-readdataset.png"), "Reading the cleaned data"],
      [sla("3-missing-values.png"), "Missing value check"],
      [sla("4-duplicates-and-target.png"), "Duplicate check & SLA target"],
      [sla("5-features-and-targets.png"), "Feature and target selection"],
      [sla("6-labelencoder.png"), "Target label encoding"],
      [sla("7-datatime-columns.png"), "Datetime conversion"],
      [sla("8-final-features.png"), "Final engineered features"],
      [sla("9-categorical-columns.png"), "Categorical feature encoding"],
      [sla("10-train-test.png"), "Train / test split"],
      [sla("10-1-output.png"), "Train / test class distribution"],
      [sla("11-overall-output.png"), "Final model comparison"],
      [sla("12-user-input.png"), "New ticket input"],
      [sla("16-user-input.png"), "Single ticket SLA prediction"],
    ],
    github: `${slaRepo}/tree/main`,
    video: "/videos/sla-breach.mp4",
    caseStudy: {
      overview: [
        "IT Help Desk teams commit to Service Level Agreements (SLAs) for how quickly tickets are first answered and resolved. Breached SLAs mean unhappy users, escalations and contractual penalties, and they are usually discovered only after the deadline has passed.",
        "This project analyses IT Help Desk ticket data to understand SLA performance and builds a machine learning model that flags tickets likely to breach their resolution SLA, so teams can prioritise them before it happens. It was delivered in two phases: Excel analysis with an interactive dashboard, and machine learning SLA breach prediction in Python.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "imbalanced-learn",
        "XGBoost",
        "CatBoost",
        "Joblib",
        "Google Colab / Jupyter Notebook",
        "Microsoft Excel",
        "Pivot Tables & Pivot Charts",
        "Git & GitHub",
      ],
      dataPreparation: [
        "Worked with the cleaned Balanced Scenario dataset: 1,515 tickets and 26 columns.",
        "Checked data quality: missing values per column and duplicate records (none found).",
        "Selected 10 input features (priority, source, topic, agent group, product group, support level, country and three datetime fields) with “SLA For Resolution” (Met / Not Met) as the target.",
        "Encoded the target with LabelEncoder (Met = 0, Not Met = 1).",
        "Engineered time-based features from the created time: hour, day of week, month, weekend flag and business-hours flag.",
        "Calculated SLA durations: expected resolution SLA in hours and expected first-response SLA in minutes, then removed the raw datetime columns.",
        "One-hot encoded the 7 categorical columns, giving 40 model features.",
      ],
      modelDevelopment: [
        "Framed the task as binary classification: will a ticket meet or breach its resolution SLA?",
        "Split the data 70/30 with stratification (1,060 training and 455 test tickets), keeping the roughly 15% breach rate in both sets.",
        "Handled class imbalance with balanced class weights, random oversampling of the training data and lower decision thresholds.",
        "Trained and compared eight configurations: Random Forest, Oversampled Random Forest (default and 0.10 threshold), Logistic Regression (default and 0.30 threshold), XGBoost with two class weights, and CatBoost.",
        "Evaluated each model on accuracy and Not Met precision, recall and F1-score, plus breaches detected, breaches missed and false alerts.",
        "Selected Logistic Regression as the final model, saved it with Joblib along with the feature order, and built an input system that predicts the SLA outcome and probability for a new ticket.",
      ],
      insights: [
        "Excel dashboard: 1,515 tickets, 927 in open backlog, 98.48% resolution SLA compliance and 96.30% first-response SLA compliance.",
        "Breach rates of 1.52% for resolution SLA and 3.70% for first-response SLA, with an average resolution time of 140.9 minutes and average response time of 32 minutes.",
        "Logistic Regression gave the best overall balance: 87.9% accuracy, detecting 64 of 68 actual SLA breaches (0.941 recall) with the highest breach F1-score of 0.699.",
        "It raised only 51 false alerts, compared with 102 and 145 for the two XGBoost configurations.",
        "A standard Random Forest caught only 39 of 68 breaches. Handling class imbalance was key to detecting breaches reliably.",
      ],
    },
  },
  {
    id: "freshmart",
    tool: "Excel",
    title: "FreshMart Sales Dashboard",
    summary:
      "Business performance analysis of 2,500+ retail transactions across regions, store types, membership tiers and sales channels.",
    features: [
      "Data profiling & cleaning",
      "SUMIFS · INDEX/MATCH · VLOOKUP",
      "Pivot Tables",
      "Slicer dashboard",
      "Revenue & profit trends",
    ],
    tags: ["Microsoft Excel", "Pivot Tables", "KPI Analysis"],
    shots: [
      ["/img/projects/freshmart-final.png", "FreshMart final dashboard"],
      ["/img/projects/freshmart-dashboard.png", "FreshMart dashboard build"],
    ],
    github: tree("Excel/Projects/FreshMart"),
    readme: blob("Excel/Projects/FreshMart/FM_README_md/README.md"),
    video: "/videos/freshmart.mp4",
  },
  {
    id: "trendkart",
    tool: "Excel",
    title: "TrendKart Fashion Enterprise Analytics",
    summary:
      "Retail analytics on 3,000 sales transactions covering brands, stores vs targets, payment methods, returns and high-value customers.",
    features: [
      "23 data-quality issues logged",
      "Store target tracking",
      "Returns impact",
      "Customer value analysis",
    ],
    tags: ["Microsoft Excel", "Data Cleaning", "Dashboard"],
    shots: [
      ["/img/projects/trendkart-final.png", "TrendKart final dashboard"],
      ["/img/projects/trendkart-dashboard.png", "TrendKart dashboard build"],
    ],
    github: tree("Excel/Projects/TrendKart"),
    readme: blob("Excel/Projects/TrendKart/TK_README.md/README.md"),
    video: "/videos/trendkart.mp4",
  },
  {
    id: "healthplus",
    tool: "SQL",
    title: "HealthPlus Care Database Analytics",
    summary:
      "Relational healthcare database covering 18 clinics and 220+ specialists, analysed to compare provider fees and regional cost distribution.",
    features: [
      "ERD & schema design",
      "PK / FK relationships",
      "Joins & subqueries",
      "Fee-pricing insights",
    ],
    tags: ["SQL", "MySQL", "ERD"],
    shots: [
      ["/img/projects/healthplus-erd.png", "HealthPlus Care ER diagram"],
      ["/img/projects/healthplus-schema.png", "Database schema"],
      ["/img/projects/healthplus-profiling.png", "Data profiling queries"],
      ["/img/projects/healthplus-cleaning.png", "Data cleaning queries"],
      ["/img/projects/healthplus-analysis-1.png", "Data analysis queries (1)"],
      ["/img/projects/healthplus-analysis-2.png", "Data analysis queries (2)"],
    ],
    github: tree("SQL/Projects/Healthplus_care_DB"),
    readme: blob("SQL/Projects/Healthplus_care_DB/HealthcareREADME/README.md"),
  },
  {
    id: "medicare",
    tool: "SQL",
    title: "Medicare Hospital Analytics DB",
    summary:
      "Hospital analytics database linking hospitals, departments, doctors, patients, appointments, billing, lab and pharmacy data.",
    features: [
      "12-table relational model",
      "Capacity & specialisation analysis",
      "Consultation fee comparison",
      "Data-quality checks",
    ],
    tags: ["SQL", "MySQL", "ERD"],
    shots: [
      ["/img/projects/medicare-erd.png", "Medicare ER diagram"],
      ["/img/projects/medicare-schema.png", "Database schema"],
      ["/img/projects/medicare-profiling.png", "Data profiling queries"],
      ["/img/projects/medicare-cleaning.png", "Data cleaning queries"],
      ["/img/projects/medicare-analysis.png", "Data analysis queries"],
    ],
    github: tree("SQL/Projects/Medicare"),
    readme: blob("SQL/Projects/Medicare/MediREADME.md/README.md"),
  },
  {
    id: "aerohome",
    tool: "Power BI",
    title: "AeroHome Manufacturing Dashboard",
    summary:
      "Performance & operations dashboard tracking planned vs actual production, shortfalls, defect rates, downtime reasons and procurement spend.",
    features: [
      "Star-schema data model",
      "Power Query prep",
      "Downtime root causes",
      "Procurement KPIs",
    ],
    tags: ["Power BI", "Power Query", "Data Modelling"],
    shots: [
      ["/img/projects/aerohome-final.png", "AeroHome final dashboard"],
      ["/img/projects/aerohome-dashboard.png", "AeroHome dashboard build"],
    ],
    github: tree("Power%20BI/Projects/AeroHome_Manufacturing"),
    readme: blob(
      "Power%20BI/Projects/AeroHome_Manufacturing/AeroHome_README/README.md",
    ),
    video: "/videos/aerohome.mp4",
  },
  {
    id: "novatech",
    tool: "Power BI",
    title: "NovaTech Manufacturing Performance",
    summary:
      "Manufacturing analysis across plants, products and suppliers covering production, defects, downtime, unit cost and energy consumption.",
    features: [
      "Plant comparison",
      "Supplier PO distribution",
      "Energy consumption",
      "Executive KPI cards",
    ],
    tags: ["Power BI", "Data Modelling", "KPI Analysis"],
    shots: [
      ["/img/projects/novatech-final.png", "NovaTech final dashboard"],
      ["/img/projects/novatech-dashboard.png", "NovaTech dashboard build"],
    ],
    github: tree("Power%20BI/Projects/Nova_Manufacturing"),
    readme: blob("Power%20BI/Projects/Nova_Manufacturing/Nova_README/README.md"),
    video: "/videos/novatech.mp4",
  },
  {
    id: "python-student-management",
    tool: "Python",
    title: "Nova University Student Management System",
    summary:
      "Menu-driven Python application built with OOP principles to manage student and faculty records, calculate academic results and check attendance eligibility.",
    features: [
      "Classes & objects",
      "Inheritance & polymorphism",
      "Attendance eligibility check",
      "Marks, results & grades",
      "Input validation",
    ],
    tags: ["Python", "OOP", "Console Application"],
    shots: [
      ["/img/projects/python-menu.png", "Main menu"],
      ["/img/projects/python-add-student.png", "Add student details"],
      ["/img/projects/python-view-student.png", "View student details"],
      ["/img/projects/python-attendance.png", "Check attendance eligibility"],
      ["/img/projects/python-academic.png", "View academic details"],
      ["/img/projects/python-faculty.png", "Add & view faculty details"],
    ],
    github: "https://github.com/Janani334/oops_mini_project",
    readme:
      "https://github.com/Janani334/oops_mini_project/blob/main/Oops_minprj_Readme/Nova_Std_Management.md",
    video: "/videos/python.mp4",
  },
  
{
  id: "icmr-clinical-kg",
  tool: "Gen AI",
  title: "ICMR Clinical Knowledge Graph Q&A",

  summary:
    "An AI-powered clinical Q&A system built using 161 official ICMR Standard Treatment Workflows. Uses a Neo4j knowledge graph and a LangGraph agent to retrieve the correct clinical guideline and generate evidence-based answers with source citations.",

  features: [
    "22,758 knowledge graph nodes · 56,902 relationships",
    "161 official ICMR Standard Treatment Workflows",
    "Gemini-powered clinical question understanding",
    "Neo4j graph retrieval with Cypher queries",
    "LangGraph agent with guideline re-ranking",
    "Evidence-based answers with PDF page citations",
    "Out-of-scope question detection and refusal",
  ],

  tags: [
    "Python",
    "Generative AI",
    "Knowledge Graph",
    "Neo4j",
    "LangGraph",
    "LangChain",
    "Google Gemini",
    "Streamlit",
  ],

  shots: [
    [
      "/img/projects/icmr-architecture.png",
      "ICMR Clinical Knowledge Graph architecture",
    ],
  ],

  github: "https://github.com/Janani334/ICMR_Clinical_kg_QA",
  live: "https://icmr-clinical-assistant.streamlit.app",
  video: "/videos/icmr-clinical-kg-demo.mp4",

  caseStudy: {
    overview: [
      "I built this project to solve a key problem in clinical question answering: retrieving the correct official ICMR guideline for a question and providing an answer that can be verified from its original source.",

      "The system processes 161 official ICMR Standard Treatment Workflows (STWs) and converts their clinical information into a Neo4j knowledge graph containing 22,758 nodes and 56,902 relationships. A LangGraph-based AI agent understands clinical questions, retrieves relevant guidelines, selects the best match and generates answers with source citations.",
    ],

    technologies: [
      "Python",
      "Google Gemini API",
      "Generative AI",
      "Neo4j AuraDB",
      "Cypher Query Language",
      "LangGraph",
      "LangChain",
      "Pydantic",
      "PyMuPDF",
      "Requests",
      "BeautifulSoup",
      "Streamlit",
      "Git & GitHub",
    ],

    dataPreparation: [
      "Collected 161 official single-disease ICMR Standard Treatment Workflow PDFs from the ICMR website.",

      "Extracted guideline text from PDF documents using PyMuPDF.",

      "Used Google Gemini to extract structured clinical information, including diseases, symptoms, signs, investigations, medications, dosages, treatment steps, referral criteria and red flags.",

      "Validated extracted medical information using Pydantic structured schemas.",

      "Designed a Neo4j knowledge graph connecting diseases with their symptoms, drugs, investigations, treatment steps, complications and other clinical entities.",

      "Added a Statement layer containing 12,718 guideline statements linked to their corresponding medical entities and source documents.",
    ],

    modelDevelopment: [
      "Built a clinical question-answering pipeline using a LangGraph agent.",

      "Used Gemini to understand natural-language clinical questions and identify clinical terms, intent and patient groups.",

      "Implemented Neo4j full-text search using disease names, guideline statements and spelling variations to retrieve the top 5 candidate guidelines.",

      "Applied Gemini-based re-ranking to select the most relevant ICMR guideline.",

      "Used Cypher queries to retrieve relevant clinical facts, treatment steps, medication details, referral criteria and source references.",

      "Generated answers using only the retrieved ICMR guideline information, with citations linking responses to the original PDF and page.",

      "Implemented out-of-scope question detection, follow-up questions and chat history.",
    ],

    insights: [
      "Knowledge graph: 22,758 nodes and 56,902 relationships created from 161 official ICMR Standard Treatment Workflows.",

      "Node distribution: 12,718 Statements, 1,178 DrugRegimen nodes, 1,061 TreatmentStep nodes, 836 Symptoms and 509 Diseases.",

      "Baseline keyword search achieved 76.2% Top-1 accuracy (32/42) and 92.9% Top-3 accuracy (39/42).",

      "The improved system achieved 97.6% Top-1 accuracy (41/42) and 100% Top-3 accuracy (42/42).",

      "Successfully refused all 3 out-of-scope test questions.",

      "Improved retrieval through clinical question understanding, UK/US spelling handling, patient-group weighting and Gemini-based re-ranking.",

      "Identified a remaining retrieval challenge involving similar clinical conditions, highlighting opportunities for further improvement.",
    ],
  },
},
];

const ach = (f) => `/img/achievements/${f}`;
const cert = (f) => `/img/certificates/${f}`;

export const certifications = [
  {
    type: "Achievement",
    title: "6th University Rank Holder",
    detail: "M.Sc. Computer Science · Bharathiar University · 2026",
    images: [[ach("university-rank.jpg"), "University rank holders announcement"]],
  },
  {
    type: "Achievement",
    title: "Proficiency Award",
    detail: "Highest score in M.Sc. Computer Science · 2026",
    images: [
      [
        ach("msc-proficiency-award.jpg"),
        "Receiving the proficiency award at Annual Day 2026",
      ],
      [
        ach("msc-proficiency-certificate.jpg"),
        "Proficiency prize certificate, 2025–2026",
      ],
    ],
  },
  {
    type: "Achievement",
    title: "1st Prize – State-Level Essay Writing",
    detail: "English essay competition on Gurupuja · 2026",
    images: [
      [ach("essay-certificate.jpg"), "English essay competition certificate"],
      [ach("essay-award-guruji.jpg"), "Receiving the essay award from Guruji"],
    ],
  },
  {
    type: "Achievement",
    title: "First Class with Distinction",
    detail: "TME English Typewriting · 2026",
    images: [[ach("tme-typewriting.png"), "TME typewriting result, February 2026"]],
  },
  {
    type: "Achievement",
    title: "Proficiency Award",
    detail: "Highest score in B.Sc. Computer Science · 2023",
    images: [
      [
        ach("bsc-proficiency-2023.jpg"),
        "B.Sc. proficiency certificate of merit, 2023",
      ],
    ],
  },
  {
    type: "Achievement",
    title: "2nd Rank – SSLC",
    detail: "SSLC Public Examination · 2019",
    images: [
      [ach("sslc-rank-2019.jpg"), "SSLC second rank certificate of appreciation"],
    ],
  },
  {
    type: "Certification",
    title: "SQL Certification",
    detail: "Relational databases and querying",
  },
  {
    type: "Certification",
    title: "MS Office Certification",
    detail: "Word, Excel and PowerPoint",
  },
  {
    type: "Certification",
    title: "UI/UX for Beginners",
    detail: "Design fundamentals and usability",
  },
  {
    type: "Certification",
    title: "Online Typewriting Course",
    detail: "Fast and accurate typing",
  },

  {
    type: "Certification",
    title: "SQL (Basic) Certificate",
    detail: "HackerRank · SQL Skills Certification · 2026",
    images: [
      [
        cert("hackerrank_cert_1.png"),
        "HackerRank SQL certificate",
      ],
    ],
  },

  {
    type: "Certification",
    title: "Introduction to SQL",
    detail: "Sololearn · Course certificate · Feb 2026",
    images: [
      [cert("sololearn-sql.jpg"), "Sololearn Introduction to SQL course certificate"],
    ],
  },
  {
    type: "Certification",
    title: "MS Office Objective Test – 85/100",
    detail: "ProProfs · II sem BBA MS Office test · Feb 2026",
    images: [
      [
        cert("proprofs-ms-office.jpg"),
        "ProProfs MS Office objective test certificate, score 85/100",
      ],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft Excel – Beginners Level",
    detail: "Naan Mudhalvan × Microsoft · Apr 18, 2023",
    images: [
      [cert("ms-excel-beginners.jpg"), "Microsoft Excel Beginners Level certificate"],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft Excel – Advance Level",
    detail: "Naan Mudhalvan × Microsoft · Apr 19, 2023",
    images: [
      [cert("ms-excel-advance.jpg"), "Microsoft Excel Advance Level certificate"],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft Word – Advance Level",
    detail: "Naan Mudhalvan × Microsoft · Apr 19, 2023",
    images: [
      [cert("ms-word-advance.jpg"), "Microsoft Word Advance Level certificate"],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft PowerPoint – Beginners Level",
    detail: "Naan Mudhalvan × Microsoft · Apr 19, 2023",
    images: [
      [
        cert("ms-powerpoint-beginners.jpg"),
        "Microsoft PowerPoint Beginners Level certificate",
      ],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft PowerPoint – Advance Level",
    detail: "Naan Mudhalvan × Microsoft · Apr 19, 2023",
    images: [
      [
        cert("ms-powerpoint-advance.jpg"),
        "Microsoft PowerPoint Advance Level certificate",
      ],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft OneDrive",
    detail: "Naan Mudhalvan × Microsoft · Apr 19, 2023",
    images: [
      [cert("ms-onedrive.jpg"), "Microsoft OneDrive digital training certificate"],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft Teams",
    detail: "Naan Mudhalvan × Microsoft · Apr 19, 2023",
    images: [[cert("ms-teams.jpg"), "Microsoft Teams digital training certificate"]],
  },
  {
    type: "Certification",
    title: "Microsoft Outlook",
    detail: "Naan Mudhalvan × Microsoft · Apr 20, 2023",
    images: [
      [cert("ms-outlook.jpg"), "Microsoft Outlook digital training certificate"],
    ],
  },
  {
    type: "Certification",
    title: "Microsoft SharePoint",
    detail: "Naan Mudhalvan × Microsoft · Apr 20, 2023",
    images: [
      [
        cert("ms-sharepoint.jpg"),
        "Microsoft SharePoint digital training certificate",
      ],
    ],
  },
  {
    type: "Certification",
    title: "Cyber Security Basics",
    detail: "Naan Mudhalvan × Microsoft · 5 hours · Apr 21, 2023",
    images: [
      [
        cert("cyber-security-basics.jpg"),
        "Cyber Security and Digital Safety Essentials certificate",
      ],
    ],
  },
  {
    type: "Certification",
    title: "“Know your G20” Quiz",
    detail: "MyGov × Ministry of External Affairs · Mar 2023",
    images: [
      [
        cert("g20-know-your-g20.jpg"),
        "Know your G20 Quiz certificate of participation",
      ],
    ],
  },
  {
    type: "Certification",
    title: "G-20 Summit Quiz",
    detail: "MyGov × Ministry of Education · 2023",
    images: [
      [cert("g20-summit-quiz.jpg"), "G-20 Summit Quiz certificate of participation"],
    ],
  },
  {
    type: "Certification",
    title: "Lifestyle for Environment Quiz",
    detail: "MyGov × Ministry of Education · 2023",
    images: [
      [
        cert("lifestyle-for-environment.jpg"),
        "Lifestyle for Environment quiz certificate of participation",
      ],
    ],
  },
];

export const trainingExperience = [
  {
    role: "Data Analytics Trainee",
    organization: "Anudip Foundation",
    logo: "/img/logos/anudip-logo.png",
    duration: "August – November 2026",
    type: "Training",
    description:
    ["I completed Data Analytics training at Anudip Foundation from August to November 2026, gaining practical knowledge in various technical domains.",
      "Gained hands-on knowledge of Excel, SQL, Power BI, Python, Machine Learning, AI, and Generative AI through structured training sessions.",
      "Worked on multiple practical projects, applying the concepts learned and improving my technical, analytical, and problem-solving skills."],
    skills: [
      "Excel",
      "SQL",
      "Power BI",
      "Python",
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "RAG",
      "LangChain",
    ],
  },
];

export const activities = [
  {
    title: "On Stage at Pioneer Trust Institutions",
    detail:
      "Representing at the investiture ceremony alongside the student council and faculty.",
    image: [
      "/img/activities/pioneer-stage.jpg",
      "Janani on stage with students and faculty at Pioneer Trust Institutions",
    ],
  },
  {
    title: "Featured in News Coverage",
    detail:
      "Speaking to the media during a college event, building confidence in public speaking.",
    video: "/videos/activity.mp4",
  },
];

export const journey = [
  ["2019", "SSLC with 92.20% and 2nd Rank in the public examination."],
  ["2021", "HSC completed with 92.04% at Pioneer Mills Higher Secondary School."],
  ["2023", "Proficiency Award for the highest score in B.Sc. Computer Science."],
  ["2024", "Graduated B.Sc. Computer Science with 89.77%."],
  [
    "2026",
    "M.Sc. Computer Science with 90.44%, 6th University Rank at Bharathiar University.",
  ],
  [
    "Trainee",
    "Completed Data Analytics training at Anudip Foundation from August to November 2026, completing projects across Excel, SQL, Power BI, Python, Machine Learning and Generative AI.",
  ],
  [
    "Next",
    "To build a successful professional career by continuously learning new technologies, improving my skills, gaining practical experience, and growing through new opportunities in the IT industry.",
  ],
];
