import ProjectsView from "./ProjectsView";
import { getPublishedProjects } from "@/lib/api/content";

export default async function ProjectsPage() {
  return <ProjectsView initialProjects={await getPublishedProjects()} />;
}
