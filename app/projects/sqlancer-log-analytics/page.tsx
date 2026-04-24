import ProjectDetailPage from "../../components/project-detail-page";

export default function SQLancerLogAnalytics() {
  return (
    <ProjectDetailPage
      eyebrow="Archived Academic Project"
      title="SQLancer Log Analytics Platform"
      subtitle="An earlier academic systems project focused on log visibility and execution tracking. It remains in the portfolio as a smaller technical project, but it is no longer a main highlighted piece."
      sections={[
        {
          title: "Overview",
          content:
            "This project focused on making SQLancer behavior easier to inspect through better log visibility, execution tracking, and live updates. The work sat at the intersection of frontend usability and backend observability.",
        },
        {
          title: "Problem / Motivation",
          content:
            "Generated queries, execution state, and failure behavior can be difficult to understand when visibility is limited. The project aimed to make debugging and monitoring more readable during SQLancer driven testing.",
        },
        {
          title: "Architecture / Workflow",
          content: [
            "Built the interface with React and TypeScript to present execution state and log output in a clear, responsive way.",
            "Used Java and Spring Boot on the backend to support the APIs and streaming behavior needed for monitoring.",
            "Integrated WebSocket based updates so execution state, terminal output, and log events could be surfaced live in the UI.",
            "Structured the interface around observability tasks, with emphasis on tracing failures and understanding flow rather than owning the full platform.",
          ],
        },
        {
          title: "My Contribution",
          content: [
            "Worked on the logging experience, live terminal presentation, and real time display components.",
            "Connected WebSocket driven UI behavior with backend log streaming so updates felt immediate and useful during execution.",
            "Improved the frontend experience for understanding failures and execution flow within an existing system.",
          ],
        },
        {
          title: "Key Learning Outcomes",
          content: [
            "Learned how WebSockets support real time observability and interface responsiveness.",
            "Improved my understanding of how logging interfaces bridge frontend and backend concerns.",
            "Gained experience contributing to a larger codebase where visibility and debugging mattered as much as new feature work.",
          ],
        },
      ]}
      techStack={[
        "React",
        "TypeScript",
        "Java",
        "Spring Boot",
        "WebSockets",
        "APIs",
      ]}
    />
  );
}
