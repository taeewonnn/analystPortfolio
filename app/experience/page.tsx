import ExperienceTimeline from "../components/experience-timeline";

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        <div className="mb-14 max-w-4xl fade-in-up">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            Experience
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Internship experience across data workflows, reporting reliability, and business-facing analysis.
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Each role strengthened a different part of how I work: KPI reporting,
            data quality validation, process visibility, SQL optimization,
            stakeholder communication, and turning business requirements into
            cleaner analytical outputs.
          </p>
        </div>

        <ExperienceTimeline />
      </div>
    </div>
  );
}
