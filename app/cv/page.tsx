const skillGroups = [
  {
    title: "Technical",
    content:
      "Python, MySQL, Power BI, Tableau, Azure Databricks, Spark, Hadoop, PostgreSQL, Git, Java, Jira",
  },
  {
    title: "Analytics & Business",
    content:
      "Data quality validation, KPI analysis, ETL pipeline development, stakeholder requirement analysis, Excel modeling, dashboarding, root-cause analysis",
  },
  {
    title: "Languages",
    content: "English, Korean, Spanish basic",
  },
];

const workExperience = [
  {
    company: "Accenture, Singapore",
    role: "Data/Business Analyst Intern",
    dates: "May 2025 to Aug 2025",
    summary:
      "Worked on large-scale data and reporting workflows, improving KPI accuracy, resolving data inconsistencies, and supporting stakeholder-facing dashboards through SQL transformations, Azure Databricks workflows, and validation checks.",
    tags: ["SQL", "Azure Databricks", "Power BI", "ETL", "Jira"],
  },
  {
    company: "Hyundai Motor Group Innovation Center Singapore",
    role: "Analytics/DevOps Engineer Intern",
    dates: "May 2024 to Oct 2024",
    summary:
      "Supported logistics and analytics workflows by improving data extraction, validation, reporting efficiency, and SQL/database performance in an operational environment.",
    tags: ["Python", "Bash", "SQL", "MySQL", "MyBatis"],
  },
];

const projects = [
  {
    title: "Financial Data Pipeline & Analytics Dashboard",
    stack: "Python, APIs, Tableau, Data Modeling",
    desc:
      "Built a pipeline to ingest, clean, classify, and analyze 100+ venture fund datasets for portfolio-level reporting and dashboarding.",
  },
  {
    title: "Financial Behavioral Analytics for Credit Default Risk",
    stack: "Python, scikit-learn, Google Colab",
    desc:
      "Used behavioral and financial variables to study default risk patterns with an interpretable logistic regression approach.",
  },
  {
    title: "Analyst Portfolio Dashboard",
    stack: "Next.js, TypeScript, Tailwind CSS, GitHub, Vercel",
    desc:
      "Created an analyst-facing portfolio to present KPI reporting, finance-oriented projects, dashboards, and business-facing experience more clearly.",
  },
];

const leadership = [
  {
    title: "Korean National Army",
    role: "Section Leader, Commando",
    dates: "Feb 2022 to Aug 2023",
    description:
      "Led a unit during joint exercises, strengthening coordination, communication, and decision-making under pressure.",
  },
  {
    title: "Ang Mo Kio Community Center TeachSG",
    role: "Team Leader",
    dates: "Jul 2021 to Oct 2021",
    description:
      "Provided academic mentoring and structured tuition support to students from financially disadvantaged backgrounds.",
  },
];

export default function CV() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main className="mx-auto max-w-4xl px-6 py-16 md:px-12 md:py-24">
        <section className="mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            CV
          </p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Tae Won Han
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
            NUS Computer Science student focused on data analytics, business
            analysis, KPI reporting, and finance-oriented analytical work.
            Experienced in SQL, ETL workflows, Power BI dashboards, Azure
            Databricks, Tableau, and stakeholder requirement analysis.
          </p>
        </section>

        <div className="space-y-14">
          <section>
            <h2 className="mb-6 border-b border-gray-200 pb-3 text-2xl font-bold">
              Education
            </h2>

            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-semibold">
                    National University of Singapore
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Bachelor of Computer Science, Database and Software Engineering
                  </p>
                  <p className="mt-3 text-sm text-gray-500">
                    Expected Graduation: May 2026
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Relevant coursework: Data Analytics, Database Systems, Data
                    Management, Statistical Analysis
                  </p>
                </div>

                <p className="text-sm text-gray-500">Aug 2020 to May 2026</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-6 border-b border-gray-200 pb-3 text-2xl font-bold">
              Technical & Analytics Skills
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-3xl border border-gray-200 bg-white p-5"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-400">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-gray-700">
                    {group.content}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-6 border-b border-gray-200 pb-3 text-2xl font-bold">
              Work Experience
            </h2>

            <div className="space-y-6">
              {workExperience.map((item) => (
                <article
                  key={item.company}
                  className="rounded-3xl border border-gray-200 bg-white p-6"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{item.company}</h3>
                      <p className="mt-1 text-sm font-medium text-gray-600">
                        {item.role}
                      </p>
                    </div>

                    <p className="text-sm text-gray-500">{item.dates}</p>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-gray-600">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-6 border-b border-gray-200 pb-3 text-2xl font-bold">
              Projects
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-3xl border border-gray-200 bg-white p-6"
                >
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{project.stack}</p>
                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {project.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-6 border-b border-gray-200 pb-3 text-2xl font-bold">
              Leadership
            </h2>

            <div className="space-y-5">
              {leadership.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-gray-200 bg-white p-6"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-gray-600">{item.role}</p>
                    </div>
                    <p className="text-sm text-gray-500">{item.dates}</p>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <a
              href="/Resume of Han Tae Won pdf"
              download
              className="inline-block rounded-lg bg-gray-900 px-6 py-3 font-medium text-white transition-colors hover:bg-gray-800"
            >
              Download Resume PDF
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}
