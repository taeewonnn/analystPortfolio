'use client';

import { useRef, useState } from "react";
import {
  academicBreadth,
  academicCoreAreas,
  journeyItems,
} from "../content/portfolio";

export default function AboutJourney() {
  const [showAcademicMap, setShowAcademicMap] = useState(false);
  const journeyRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const openAcademicMap = () => {
    setShowAcademicMap(true);
    window.setTimeout(() => {
      mapRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 120);
  };

  const closeAcademicMap = () => {
    setShowAcademicMap(false);
    window.setTimeout(() => {
      journeyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  return (
    <section
      id="journey"
      ref={journeyRef}
      className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24"
    >
      <div className="mb-12 max-w-2xl">
        <h2 className="text-3xl font-bold">Journey</h2>
        <p className="mt-4 text-base leading-7 text-gray-600">
          A few of the experiences that have shaped how I think about data,
          business context, and decision-ready analysis.
        </p>
      </div>

      <div className="grid gap-6">
        {journeyItems.map((item, index) =>
          item.interactive ? (
            <div
              key={item.title}
              className="fade-in-up overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.05)]"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <button
                type="button"
                onClick={showAcademicMap ? closeAcademicMap : openAcademicMap}
                aria-expanded={showAcademicMap}
                className="w-full text-left"
              >
                <div className="flex flex-col gap-5 p-8 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                      {item.period}
                    </p>
                    {item.role ? (
                      <p className="mt-3 text-sm font-medium text-gray-500">
                        {item.role}
                      </p>
                    ) : null}
                    <h3 className="mt-3 text-2xl font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 self-start rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition-colors group-hover:bg-gray-100">
                    {showAcademicMap ? "Hide academic map" : "Explore academic map"}
                    <span aria-hidden="true">{showAcademicMap ? "−" : "+"}</span>
                  </span>
                </div>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                  showAcademicMap ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    ref={mapRef}
                    className="border-t border-gray-200 bg-[linear-gradient(180deg,#fafafa_0%,#ffffff_100%)] p-8"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                          Academic Map
                        </p>
                        <h4 className="mt-3 text-2xl font-semibold text-gray-900">
                          NUS Computer Science Academic Map
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={closeAcademicMap}
                        className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                      >
                        Back to journey
                      </button>
                    </div>

                    <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_0.8fr]">
                      <div className="rounded-3xl border border-gray-200 bg-white p-6">
                        <h5 className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                          Core Areas
                        </h5>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          {academicCoreAreas.map((area) => (
                            <p
                              key={area}
                              className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700"
                            >
                              {area}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-3xl border border-gray-200 bg-white p-6">
                        <h5 className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                          Additional Breadth
                        </h5>
                        <div className="mt-5 space-y-3">
                          {academicBreadth.map((area) => (
                            <p
                              key={area}
                              className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700"
                            >
                              {area}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <article
              key={item.title}
              className="fade-in-up rounded-[2rem] border border-gray-200 bg-white p-8 shadow-[0_16px_45px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_20px_48px_rgba(15,23,42,0.06)]"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
                {item.period}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-gray-900">
                {item.title}
              </h3>
              {item.role ? (
                <p className="mt-3 text-sm font-medium text-gray-500">
                  {item.role}
                </p>
              ) : null}
              <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600">
                {item.summary}
              </p>
            </article>
          )
        )}
      </div>
    </section>
  );
}
