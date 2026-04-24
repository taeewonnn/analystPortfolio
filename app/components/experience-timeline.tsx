'use client';

import { useState } from "react";
import { experiences } from "../content/portfolio";

function DetailGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5">
      <h3 className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default function ExperienceTimeline() {
  const [openCompany, setOpenCompany] = useState<string | null>(experiences[0].company);

  return (
    <div className="space-y-6">
      {experiences.map((experience, index) => {
        const isOpen = openCompany === experience.company;

        return (
          <article
            key={experience.company}
            id={experience.company.includes("Accenture") ? "accenture" : "hmgics"}
            className="fade-in-up overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)]"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <button
              type="button"
              onClick={() =>
                setOpenCompany(isOpen ? null : experience.company)
              }
              aria-expanded={isOpen}
              className="w-full text-left"
            >
              <div className="flex flex-col gap-5 p-8 md:flex-row md:items-start md:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                    {experience.role}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                    {experience.company}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {experience.summary}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3 md:items-end">
                  <span className="text-sm font-medium text-gray-500">
                    {experience.dates}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100">
                    {isOpen ? "Hide details" : "Explore role"}
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </span>
                </div>
              </div>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-gray-200 bg-[linear-gradient(180deg,#fafafa_0%,#ffffff_100%)] p-8">
                  <div className="grid gap-5 lg:grid-cols-2">
                    <DetailGroup title="Themes">
                      <div className="flex flex-wrap gap-2">
                        {experience.themes.map((theme) => (
                          <span
                            key={theme}
                            className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700"
                          >
                            {theme}
                          </span>
                        ))}
                      </div>
                    </DetailGroup>

                    <DetailGroup title="Technologies">
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </DetailGroup>

                    <DetailGroup title="What I worked on">
                      <ul className="space-y-3 text-sm leading-7 text-gray-600">
                        {experience.work.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </DetailGroup>

                    <DetailGroup title="What I learned">
                      <ul className="space-y-3 text-sm leading-7 text-gray-600">
                        {experience.learning.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </DetailGroup>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
