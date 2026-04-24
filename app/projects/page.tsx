import Link from "next/link";
import { projects } from "./projectData";

export default function ProjectsPage() {
  const featuredProject = projects.find((project) => project.featured);
  const remainingProjects = projects.filter((project) => !project.featured);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-4xl fade-in-up">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            Projects
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Business-facing analytics projects built around reporting, financial data, and decision support.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            A selection of work across financial data analysis, credit risk,
            dashboard communication, and structured analyst positioning.
          </p>
        </div>

        {featuredProject ? (
          <section className="mt-14 fade-in-up rounded-[2rem] border border-gray-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8f8f8_100%)] p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)] md:p-10">
            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.9fr)] lg:items-start">
              <div className="max-w-3xl">
                <div className="inline-flex rounded-full border border-gray-200 bg-white px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                  Featured Project
                </div>
                <h2 className="mt-5 text-3xl font-semibold text-gray-900 md:text-4xl">
                  {featuredProject.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-gray-600">
                  {featuredProject.shortDescription}
                </p>
              </div>

              <div className="w-full rounded-3xl border border-gray-200 bg-white p-6">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                  Highlights
                </p>
                <ul className="mt-4 space-y-3">
                  {featuredProject.details.slice(0, 3).map((detail) => (
                    <li key={detail} className="text-sm leading-7 text-gray-600">
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={featuredProject.path}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                >
                  View Details
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <section className="mt-12">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold text-gray-900">
              More projects
            </h2>
            <p className="mt-3 text-base leading-7 text-gray-600">
              Additional projects that show how I think about risk, business
              communication, modeling, and recruiter-friendly presentation.
            </p>
          </div>

          <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
            {remainingProjects.map((project, index) => (
              <article
                key={project.slug}
                className="fade-in-up flex h-full min-h-[25rem] flex-col rounded-[1.75rem] border border-gray-200 bg-white p-7 shadow-[0_12px_35px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {project.shortDescription}
                  </p>

                  <div className="mt-6">
                    <p className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                      Highlights
                    </p>
                    <ul className="mt-3 space-y-3">
                      {project.details.slice(0, 2).map((detail) => (
                        <li
                          key={detail}
                          className="text-sm leading-7 text-gray-600"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.path === "/projects" ? (
                    <span className="mt-6 inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-500">
                      Detail page coming soon
                    </span>
                  ) : (
                    <Link
                      href={project.path}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:border-gray-300 hover:bg-white hover:text-gray-700"
                    >
                      View Details
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}
