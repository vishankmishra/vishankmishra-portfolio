import { notFound } from "next/navigation";
import { ProjectModal } from "@/components/project/ProjectModal";
import { getProjectBySlug } from "@/data/projects";

type ProjectModalRouteProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectModalRoutePage({
  params,
}: ProjectModalRouteProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectModal kind="project" slug={slug} />;
}
