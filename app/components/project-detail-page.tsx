import Link from "next/link";

type ProjectDetailSection = {
  title: string;
  content: string | string[];
};

type ProjectDetailPageProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  techStack: string[];
  sections: ProjectDetailSection[];
  toolsLabel?: string;
};

function DetailCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[1.75rem] border border-gray-200 bg-[linear-gradient(180deg,#ffffff_0%,#fafafa_100%)] p-8 shadow-[0_12px_35px_rgba(15,23,42,0.04)]">
      <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-gray-600">{children}</div>
    </section>
  );
}

export default function ProjectDetailPage({
  eyebrow = "Project Detail",
  title,
  subtitle,
  techStack,
  sections,
  toolsLabel = "Tools Used",
}: ProjectDetailPageProps) {
  const leadingSections = sections.slice(0, 4);
  const trailingSections = sections.slice(4);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        <div className="fade-in-up mb-14 max-w-4xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            <span aria-hidden="true">←</span>
            Back to Projects
          </Link>
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.24em] text-gray-400">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {subtitle}
          </p>
        </div>

        <div className="space-y-6">
          {leadingSections.map((section) => (
            <DetailCard key={section.title} title={section.title}>
              {Array.isArray(section.content) ? (
                <ul className="space-y-3">
                  {section.content.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{section.content}</p>
              )}
            </DetailCard>
          ))}

          <DetailCard title={toolsLabel}>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </DetailCard>

          {trailingSections.map((section) => (
            <DetailCard key={section.title} title={section.title}>
              {Array.isArray(section.content) ? (
                <ul className="space-y-3">
                  {section.content.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{section.content}</p>
              )}
            </DetailCard>
          ))}
        </div>
      </div>
    </div>
  );
}
