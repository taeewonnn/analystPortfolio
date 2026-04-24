export default function Timeline() {
  const timeline = [
    {
      period: '2020–2022',
      title: 'NUS',
      subtitle: 'Computing foundation and analytical problem-solving',
      points: [
        'Built foundations in programming, databases, algorithms, and data management.',
        'Started developing an interest in how technical work can support business analysis and decision-making.',
      ],
    },
    {
      period: '2022–2023',
      title: 'Korean National Army',
      subtitle: 'Leadership & operations',
      points: [
        'Developed leadership skills and managed operations under disciplined team workflows.',
        'Gained experience in coordination, communication, and mission-driven execution.',
      ],
    },
    {
      period: '2024',
      title: 'Hyundai Motor Group Innovation Center Singapore (HMGICS)',
      subtitle: 'Operational analytics and workflow support',
      points: [
        'Supported logistics and analytics workflows through data extraction, validation, and SQL/database optimization.',
        'Learned how operational data improves process visibility and reporting efficiency.',
      ],
    },
    {
      period: '2025',
      title: 'Accenture',
      subtitle: 'Data and business analysis',
      points: [
        'Worked on ETL pipelines, KPI reporting, validation checks, and stakeholder-facing dashboards.',
        'Strengthened business requirement analysis, root-cause analysis, and reporting accuracy.',
      ],
    },
    {
      period: '2025–2026',
      title: 'Projects',
      subtitle: 'Financial data, risk analytics, and dashboards',
      points: [
        'Built finance-oriented projects around venture fund datasets, credit risk, and portfolio storytelling.',
        'Focused on turning raw data into dashboards, structured insights, and recruiter-friendly communication.',
      ],
    },
    {
      period: '2026',
      title: 'Next focus',
      subtitle: 'Analytics, finance, and stakeholder communication',
      points: [
        'Continuing to build stronger Excel modeling, dashboarding, and finance-oriented analytical skills.',
        'Looking for analyst roles where clean reporting and structured problem-solving matter.',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="px-6 md:px-12 py-16 md:py-24 max-w-4xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Timeline
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            A journey through academic, professional, and project milestones that shaped my analyst path.
          </p>
        </div>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={item.period} className="relative fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="md:flex md:gap-8">
                <div className="flex-shrink-0 md:w-32">
                  <p className="text-sm font-medium text-gray-500">{item.period}</p>
                </div>
                <div className="mt-4 md:mt-0 flex-grow border border-gray-200 rounded-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">{item.title}</h2>
                  <p className="text-gray-600 text-sm mb-4">{item.subtitle}</p>
                  <ul className="space-y-2">
                    {item.points.map((point, i) => (
                      <li key={i} className="text-gray-600 text-sm leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
