export default function Ideas() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="px-6 md:px-12 py-16 md:py-24 max-w-4xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Ideas
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Thoughts, questions, and themes I keep returning to across analytics, reporting, business context, and finance-oriented data work.
          </p>
        </div>

        <div className="space-y-8">
          {[
            {
              title: 'Trustworthy KPI Definitions',
              description: 'A dashboard only helps when the metric logic is consistent and shared. I am interested in how teams define KPIs clearly enough that operations, finance, and product stakeholders read the same number the same way.',
              tags: ['KPIs', 'Reporting', 'Stakeholders'],
            },
            {
              title: 'Data Quality Before Dashboarding',
              description: 'Reporting becomes fragile when teams jump to visualization too early. I like the discipline of validation checks, reconciliations, and root-cause analysis before any chart is treated as decision-ready.',
              tags: ['Data Quality', 'Validation', 'Dashboards'],
            },
            {
              title: 'Financial Data That Needs Structure',
              description: 'Finance datasets are often usable only after thoughtful classification and cleanup. I enjoy the work of turning fragmented fund, portfolio, or risk data into formats that are easier to analyze and explain.',
              tags: ['Finance', 'Data Modeling', 'Analysis'],
            },
            {
              title: 'Business Questions First',
              description: 'The most useful analysis usually starts with a real business decision, not a tool. I keep thinking about how to frame data work around decisions, tradeoffs, and stakeholder needs rather than just interesting outputs.',
              tags: ['Business Analysis', 'Decision-Making', 'Problem Framing'],
            },
            {
              title: 'Excel as a Thinking Tool',
              description: 'I see spreadsheets as more than software. They are a way of structuring assumptions, scenarios, and business logic so that people can inspect the reasoning behind an answer.',
              tags: ['Excel', 'Modeling', 'Scenarios'],
            },
            {
              title: 'Clear Communication as Part of Analysis',
              description: 'Strong analysis is not only about finding the right answer. It is also about presenting results in a way that feels clear, measured, and useful to someone who needs to act on it.',
              tags: ['Communication', 'Insights', 'Decision Support'],
            },
          ].map((idea, idx) => (
            <article key={idx} className="border-b border-gray-200 pb-10 last:border-b-0 fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{idea.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{idea.description}</p>
              <div className="flex flex-wrap gap-2">
                {idea.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
