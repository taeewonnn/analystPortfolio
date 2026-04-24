import Link from "next/link";
import AboutJourney from "../components/about-journey";
import { focusAreas, principles } from "../content/portfolio";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-28">
        <div className="max-w-4xl fade-in-up">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            About
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Turning data into business clarity.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-600 md:text-xl">
            I&apos;m an NUS Computer Science student interested in data
            analytics, business systems, finance, and decision-making. I enjoy
            working across data pipelines, KPI reporting, dashboards, Excel
            modeling, and stakeholder requirements to understand how data can
            support better business outcomes.
          </p>
          <div className="mt-10">
            <a
              href="#journey"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-900 transition-all hover:border-gray-300 hover:bg-gray-50"
            >
              Explore more
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <AboutJourney />

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold">Focus Areas</h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            The work I enjoy most sits between business reporting, data
            reliability, and analytical problem-solving.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {focusAreas.map((area, index) => (
            <article
              key={area.title}
              className="fade-in-up rounded-3xl border border-gray-200 bg-white p-7 shadow-[0_12px_40px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {area.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {area.tags.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold">How I Think</h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            These are the habits that shape how I approach analysis,
            communication, and decision support.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((item, index) => (
            <article
              key={item.title}
              className="fade-in-up rounded-3xl border border-gray-200 bg-[linear-gradient(180deg,#ffffff_0%,#fafafa_100%)] p-7"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        <div className="rounded-[2rem] border border-gray-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7f7f7_100%)] px-8 py-10 text-center shadow-[0_18px_45px_rgba(15,23,42,0.05)]">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            Next
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-gray-900 md:text-3xl">
            Explore the experience and CV behind the analyst story.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/experience"
              className="inline-flex items-center justify-center rounded-full bg-gray-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
            >
              View Experience
            </Link>
            <Link
              href="/cv"
              className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-8 py-3 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50"
            >
              View CV
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
