import { notFound } from "next/navigation";
import { ProjectModal } from "@/components/project/ProjectModal";
import { getMagiQDeepDiveBySlug } from "@/data/projects";

type ModalDeepDiveProps = {
  params: Promise<{ slug: string }>;
};

export default async function MagiQDeepDiveModalPage({
  params,
}: ModalDeepDiveProps) {
  const { slug } = await params;
  const dive = getMagiQDeepDiveBySlug(slug);
  if (!dive) notFound();

  return <ProjectModal kind="magiq-deep-dive" slug={slug} />;
}
