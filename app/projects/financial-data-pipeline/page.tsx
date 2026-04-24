import ProjectDetailPage from "../../components/project-detail-page";
import { projectDetails } from "../../content/portfolio";

export default function FinancialDataPipeline() {
  const project = projectDetails["financial-data-pipeline"];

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
