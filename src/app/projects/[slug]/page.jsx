import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const project = getProjectBySlug(slug); if (!project) return { title: "Project not found | Krishnaraj R." }; return { title: `${project.title} | Krishnaraj R.`, description: project.description, alternates: { canonical: `/projects/${project.slug}` }, openGraph: { title: `${project.title} | Krishnaraj R.`, description: project.description, images: [{ url: project.screenshot, alt: `${project.title} screenshot` }] } }; }
export default async function ProjectPage({ params }) { const { slug } = await params; const project = getProjectBySlug(slug); if (!project) notFound(); const index = projects.findIndex((item) => item.slug === project.slug); const previous = projects[(index - 1 + projects.length) % projects.length]; const next = projects[(index + 1) % projects.length]; return <ProjectCaseStudy project={project} previous={previous?.slug === project.slug ? null : previous} next={next?.slug === project.slug ? null : next} />; }
