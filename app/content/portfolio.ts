export type JourneyItem = {
  title: string;
  period: string;
  summary: string;
  interactive?: boolean;
  role?: string;
};

export type FocusArea = {
  title: string;
  description: string;
  tags: string[];
};

export type Principle = {
  title: string;
  description: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  summary: string;
  themes: string[];
  work: string[];
  technologies: string[];
  learning: string[];
};

export type ProjectListItem = {
  slug: string;
  title: string;
  featured?: boolean;
  shortDescription: string;
  details: string[];
  tech: string[];
  path: string;
};

export type ProjectDetailSection = {
  title: string;
  content: string | string[];
};

export type ProjectDetail = {
  eyebrow: string;
  title: string;
  subtitle: string;
  techStack: string[];
  sections: ProjectDetailSection[];
};

export const topLinks = [
  { href: "/about", label: "About" },
  { href: "/cv", label: "CV" },
];

export const experienceLinks = [
  { href: "/experience#accenture", label: "Accenture" },
  { href: "/experience#hmgics", label: "HMGICS" },
];

export const sidebarProjectLinks = [
  { href: "/projects/financial-data-pipeline", label: "Financial Data Pipeline" },
  { href: "/projects/credit-default-risk", label: "Credit Default Risk" },
  { href: "/projects/analyst-portfolio-dashboard", label: "Analyst Portfolio Dashboard" },
];

export const contactLinks = [
  { href: "mailto:hantaewonnn@gmail.com", label: "Email", external: true },
  {
    href: "https://www.linkedin.com/in/han-tae-won-ba6039223/",
    label: "LinkedIn",
    external: true,
  },
  { href: "https://github.com/taeewonnn", label: "GitHub", external: true },
];

export const journeyItems: JourneyItem[] = [
  {
    title: "NUS Computer Science",
    role: "Student",
    period: "2020–2026 Expected",
    summary:
      "Built a technical foundation in programming, databases, data management, software engineering, and analytical problem-solving.",
    interactive: true,
  },
  {
    title: "Hyundai Motor Group Innovation Center Singapore",
    role: "Analytics/DevOps Engineer Intern",
    period: "2024",
    summary:
      "Worked across logistics and analytics workflows, supporting data extraction, validation, reporting efficiency, and SQL/database optimization in an operational environment.",
  },
  {
    title: "Accenture",
    role: "Data/Business Analyst Intern",
    period: "2025",
    summary:
      "Worked on enterprise data pipelines, KPI reporting, stakeholder-facing dashboards, SQL transformations, Azure Databricks workflows, and business requirement alignment.",
  },
  {
    title: "Finance and analytics projects",
    period: "2025–2026",
    summary:
      "Built projects around financial data pipelines, venture fund analysis, credit default risk modeling, Tableau dashboards, and business-oriented analytics.",
  },
];

export const academicCoreAreas = [
  "Database Systems",
  "Data Management",
  "Data Analytics",
  "Software Engineering",
  "Statistical Analysis",
  "Algorithms",
  "Big Data",
  "Information Theory",
];

export const academicBreadth = [
  "Accounting",
  "Finance interest",
  "Excel modeling",
  "Spanish Language",
  "Humanities",
];

export const focusAreas: FocusArea[] = [
  {
    title: "KPI & Business Reporting",
    description:
      "Working with business metrics, reporting logic, dashboard outputs, and stakeholder definitions to improve clarity and trust in performance reporting.",
    tags: ["KPIs", "Reporting", "Power BI", "Stakeholders"],
  },
  {
    title: "Data Quality & ETL",
    description:
      "Designing validation checks, transformation workflows, and data pipelines to make downstream analysis more reliable.",
    tags: ["SQL", "ETL", "Azure Databricks", "Data Validation"],
  },
  {
    title: "Financial & Investment Analytics",
    description:
      "Exploring financial datasets, fund flows, capital allocation, credit risk, and portfolio-related insights through structured analysis.",
    tags: ["Finance", "Tableau", "Python", "Modeling"],
  },
  {
    title: "Excel & Analytical Modeling",
    description:
      "Using spreadsheet thinking, structured assumptions, and model logic to analyze scenarios, summarize outputs, and support decision-making.",
    tags: ["Excel", "Modeling", "Scenarios", "Analysis"],
  },
];

export const principles: Principle[] = [
  {
    title: "Start from the business question",
    description:
      "Before jumping into data, I try to understand what decision, metric, or business process the analysis is meant to support.",
  },
  {
    title: "Make data trustworthy",
    description:
      "I care about validation, consistency, and clear definitions because dashboards are only useful when stakeholders can trust the numbers.",
  },
  {
    title: "Communicate insights clearly",
    description:
      "I enjoy turning messy data, technical logic, and business requirements into structured outputs that people can understand and act on.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Accenture, Singapore",
    role: "Data/Business Analyst Intern",
    dates: "May 2025 – Aug 2025",
    summary:
      "Worked on large-scale data and reporting workflows, improving KPI accuracy, resolving data inconsistencies, and supporting stakeholder-facing dashboards.",
    themes: [
      "KPI reporting",
      "Data quality validation",
      "ETL pipeline development",
      "Root-cause analysis",
      "Stakeholder requirement analysis",
      "Power BI dashboards",
      "Business architecture",
    ],
    work: [
      "Redesigned SQL transformations and ETL logic to resolve inconsistencies across reporting pipelines.",
      "Conducted root-cause analysis across 3 source systems and reporting layers.",
      "Implemented validation checks to reduce risk of reporting errors in dashboards.",
      "Built Power BI dashboards tracking 10+ operational and financial KPIs.",
      "Resolved 20+ Jira tickets and remediated 2–3 workflows weekly.",
      "Participated in stakeholder and client-facing discussions to understand reporting requirements and business logic.",
    ],
    technologies: [
      "SQL",
      "Azure Databricks",
      "Power BI",
      "ETL",
      "Jira",
      "Data Validation",
      "Reporting Systems",
    ],
    learning: [
      "How business KPIs depend on reliable data logic.",
      "How data quality issues affect stakeholder trust.",
      "How to translate business requirements into technical transformations.",
      "How dashboards, pipelines, and business definitions must align.",
    ],
  },
  {
    company: "Hyundai Motor Group Innovation Center Singapore (HMGICS)",
    role: "Analytics/DevOps Engineer Intern",
    dates: "May 2024 – Oct 2024",
    summary:
      "Supported logistics and analytics workflows by improving data extraction, validation, reporting efficiency, and SQL/database performance.",
    themes: [
      "Operational analytics",
      "Data workflow automation",
      "Production reporting",
      "SQL optimization",
      "Process improvement",
      "Data validation",
    ],
    work: [
      "Delivered 10+ system features and data workflows for logistics and analytics platforms.",
      "Automated production data extraction workflows using Python and Bash.",
      "Established validation processes across 5 systems to improve consistency and reliability.",
      "Analysed DevOps and production datasets to identify bottlenecks.",
      "Optimized SQL queries and database integrations, improving retrieval performance by 30%.",
    ],
    technologies: [
      "Python",
      "Bash",
      "SQL",
      "MySQL",
      "MyBatis",
      "Data Validation",
      "Operational Analytics",
    ],
    learning: [
      "How operational data supports business process visibility.",
      "How data workflows reduce manual reporting effort.",
      "How SQL/database performance affects analytics usability.",
      "How analytics and engineering overlap in production environments.",
    ],
  },
];

export const projects: ProjectListItem[] = [
  {
    slug: "financial-data-pipeline",
    title: "Financial Data Pipeline & Analytics Dashboard",
    featured: true,
    shortDescription:
      "Built a Python-based pipeline to ingest, clean, classify, and analyze 100+ venture fund datasets from public APIs, transforming fragmented raw data into structured outputs for Tableau dashboarding and portfolio-level analysis.",
    details: [
      "Automated ingestion of 100+ venture fund datasets from public APIs.",
      "Standardized and cleaned raw financial records for analysis.",
      "Designed a structured classification model across investment stage, strategy, and industry.",
      "Built Tableau dashboards visualizing capital allocation, sector exposure, and investment distribution.",
    ],
    tech: [
      "Python",
      "APIs",
      "Tableau",
      "Data Cleaning",
      "Data Modeling",
      "Financial Analytics",
    ],
    path: "/projects/financial-data-pipeline",
  },
  {
    slug: "credit-default-risk",
    title: "Credit Default Risk Analytics",
    shortDescription:
      "Built a compact predictive analytics project using financial behavior data to study default risk patterns and understand how repayment behavior can influence credit risk.",
    details: [
      "Developed logistic regression model using engineered behavioral features.",
      "Evaluated model coefficients to identify key drivers of default probability.",
      "Analyzed delinquency patterns and repayment discipline as risk indicators.",
      "Connected notebook-based model outputs with business interpretation.",
    ],
    tech: [
      "Python",
      "scikit-learn",
      "Google Colab",
      "Logistic Regression",
      "Feature Engineering",
    ],
    path: "/projects/credit-default-risk",
  },
  {
    slug: "analyst-portfolio-dashboard",
    title: "Analyst Portfolio Dashboard",
    shortDescription:
      "Built a personal portfolio dashboard to communicate analytics experience, business projects, and professional journey through a clean, structured, and recruiter-friendly interface.",
    details: [
      "Used the same portfolio architecture to create a targeted analyst-facing version.",
      "Reframed experience and projects around KPI reporting, dashboards, finance, and stakeholder requirements.",
      "Used Codex as an AI-assisted implementation tool while manually reviewing and directing content decisions.",
      "Deployed with GitHub and Vercel.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub", "Vercel", "Codex"],
    path: "/projects/analyst-portfolio-dashboard",
  },
  {
    slug: "excel-modeling-business-case-practice",
    title: "Excel Modeling / Business Case Practice",
    shortDescription:
      "Developing Excel modeling skills through structured assumptions, scenario analysis, and business case-style exercises, with focus on clear logic, outputs, and decision support.",
    details: [
      "Practising assumption-driven models with clearly separated inputs, calculations, and outputs.",
      "Using scenario analysis to compare alternative business and financial outcomes.",
      "Keeping models readable so they can support business case discussions and decision-making.",
      "Positioned as an active learning track rather than a full project detail page for now.",
    ],
    tech: ["Excel", "Financial Modeling", "Scenario Analysis"],
    path: "/projects",
  },
];

export const projectDetails: Record<string, ProjectDetail> = {
  "financial-data-pipeline": {
    eyebrow: "Featured Project",
    title: "Financial Data Pipeline & Analytics Dashboard",
    subtitle:
      "A finance-oriented analytics workflow that converted fragmented venture fund records into structured datasets, usable dashboards, and clearer portfolio-level insight.",
    techStack: [
      "Python",
      "APIs",
      "Tableau",
      "Data Cleaning",
      "Data Modeling",
      "Financial Analytics",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "This project focused on turning fragmented venture fund data into a structured analytics foundation that could support portfolio review, sector analysis, and reporting.",
      },
      {
        title: "Business Problem",
        content:
          "Public venture fund records are often inconsistent across sources, which makes comparison difficult and weakens confidence in downstream reporting. I wanted a cleaner workflow that could standardize the data before analysis.",
      },
      {
        title: "Data / Workflow",
        content: [
          "Automated ingestion of 100+ venture fund datasets from public APIs.",
          "Standardized naming, category fields, and incomplete records so the datasets could be compared more consistently.",
          "Built a classification structure across investment stage, strategy, and industry.",
          "Prepared clean outputs for Tableau-based dashboarding and portfolio review.",
        ],
      },
      {
        title: "Analysis Approach",
        content: [
          "Used structured cleaning logic to reduce noise before any business interpretation.",
          "Grouped funds by stage, sector, and strategy to support comparable portfolio cuts.",
          "Reviewed fund lifecycle patterns to understand maturity, concentration, and possible reinvestment needs.",
        ],
      },
      {
        title: "Outputs / Insights",
        content: [
          "Produced Tableau dashboards showing capital allocation, sector exposure, and investment distribution.",
          "Made it easier to compare portfolio segments using one reporting-ready dataset instead of many fragmented files.",
          "Created a repeatable pipeline that could be extended as new public records become available.",
        ],
      },
      {
        title: "Key Learning Outcomes",
        content: [
          "Learned how data cleaning choices directly affect the quality of business-facing analysis.",
          "Improved my understanding of financial dataset structure and classification logic.",
          "Strengthened how I think about making analysis trustworthy before making it visually polished.",
        ],
      },
    ],
  },
  "credit-default-risk": {
    eyebrow: "Analytics Project",
    title: "Credit Default Risk Analytics",
    subtitle:
      "A compact predictive analytics project that used repayment behavior and financial indicators to study credit default risk through an interpretable business lens.",
    techStack: [
      "Python",
      "scikit-learn",
      "Google Colab",
      "Logistic Regression",
      "Feature Engineering",
    ],
    sections: [
      {
        title: "Overview",
        content:
          "This project explored how behavioral and financial variables could be used to model default risk in a simple, interpretable way.",
      },
      {
        title: "Business Problem",
        content:
          "Credit teams need to understand which customer behaviors are associated with higher repayment risk. I wanted to study that question with a model that stayed easy to explain.",
      },
      {
        title: "Data / Workflow",
        content: [
          "Used a notebook-based workflow in Google Colab for exploration and iteration.",
          "Prepared the dataset with cleaning, feature engineering, and structured variable selection.",
          "Focused on repayment behavior, delinquency patterns, and financial profile indicators.",
        ],
      },
      {
        title: "Analysis Approach",
        content: [
          "Built a logistic regression model using engineered behavioral features.",
          "Reviewed coefficients to identify which variables most influenced default probability.",
          "Kept the analysis compact so interpretation remained clearer than raw model accuracy alone.",
        ],
      },
      {
        title: "Outputs / Insights",
        content: [
          "Highlighted delinquency and repayment discipline as important signals of credit risk.",
          "Connected model behavior back to business interpretation rather than treating the work as a black-box prediction exercise.",
          "Produced a concise example of how predictive analytics can support risk understanding.",
        ],
      },
      {
        title: "Key Learning Outcomes",
        content: [
          "Improved my understanding of feature engineering in a finance-related use case.",
          "Practised linking model interpretation to a business question instead of only reporting technical output.",
          "Learned how a simple modeling approach can still provide meaningful analytical value when the framing is clear.",
        ],
      },
    ],
  },
  "analyst-portfolio-dashboard": {
    eyebrow: "Live Portfolio Project",
    title: "Analyst Portfolio Dashboard",
    subtitle:
      "A recruiter-friendly portfolio site that presents analytics work, internship experience, and finance-oriented projects through a clean business-facing interface.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub", "Vercel", "Codex"],
    sections: [
      {
        title: "Overview",
        content:
          "This project turned a software-engineering-focused portfolio into a more polished analyst portfolio that communicates KPI reporting, dashboards, financial analytics, and stakeholder-facing work more clearly.",
      },
      {
        title: "Business Problem",
        content:
          "A portfolio can be well designed but still mispositioned for the roles it targets. I wanted the site to align more directly with analyst, business, and finance-oriented opportunities.",
      },
      {
        title: "Data / Workflow",
        content: [
          "Kept the existing layout, routing structure, and reusable components to preserve design consistency.",
          "Reworked shared content and project taxonomy so the site tells a clearer analytics story across pages.",
          "Used Codex as an implementation partner while manually reviewing structure, wording, and final direction.",
        ],
      },
      {
        title: "Analysis Approach",
        content: [
          "Reframed internship experience around KPI accuracy, reporting reliability, data quality, and stakeholder requirements.",
          "Prioritized business-facing wording over engineering-first terminology.",
          "Preserved technical depth where it supported analytics credibility, such as SQL, Azure Databricks, Tableau, and ETL workflows.",
        ],
      },
      {
        title: "Outputs / Insights",
        content: [
          "Created a clearer narrative for data analyst, business analyst, consulting analyst, and finance-oriented roles.",
          "Improved consistency between sidebar navigation, project pages, experience summaries, and CV content.",
          "Showed how design polish and content positioning can work together for stronger professional communication.",
        ],
      },
      {
        title: "Key Learning Outcomes",
        content: [
          "Learned how portfolio positioning changes what details feel most relevant to recruiters.",
          "Improved how I structure content around business outcomes instead of only technical implementation.",
          "Practised using AI-assisted development in a controlled way while keeping editorial ownership.",
        ],
      },
    ],
  },
};
