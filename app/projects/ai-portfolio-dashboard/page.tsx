import ProjectDetailPage from "../../components/project-detail-page";
import { projectDetails } from "../../content/portfolio";

export default function AiPortfolioDashboard() {
  const project = projectDetails["analyst-portfolio-dashboard"];

  return (
    <ProjectDetailPage
      eyebrow={project.eyebrow}
      title={project.title}
      subtitle={project.subtitle}
      sections={project.sections}
      techStack={project.techStack}
    />
  );
}
