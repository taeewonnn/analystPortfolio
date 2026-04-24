import ProjectDetailPage from "../../components/project-detail-page";
import { projectDetails } from "../../content/portfolio";

export default function CreditDefaultRisk() {
  const project = projectDetails["credit-default-risk"];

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
