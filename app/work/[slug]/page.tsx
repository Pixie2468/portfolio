import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyView } from "@/components/case-study-view";
import { JsonLd } from "@/components/json-ld";
import { getProjectBySlug, projects } from "@/content/projects";
import { buildPageMetadata, getProjectJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested project page could not be found.",
      path: `/work/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.summary.length >= 90 ? project.summary : `${project.tagline} ${project.summary}`,
    path: `/work/${project.slug}`,
    type: "article",
    keywords: project.keywords ?? project.focusTags,
    section: project.category,
    tags: project.focusTags,
    hasSegmentOgImage: true,
  });
}

async function CaseStudyContent({
  params,
}: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={getProjectJsonLd(project)} />
      <CaseStudyView project={project} />
    </>
  );
}

function CaseStudyFallback() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10">
      <div className="h-4 w-32 animate-pulse bg-surface-muted" />
      <div className="mt-6 h-12 max-w-xl animate-pulse bg-surface-muted" />
      <div className="mt-4 h-6 max-w-2xl animate-pulse bg-surface-muted" />
      <div className="mt-12 h-64 w-full animate-pulse border border-rule bg-surface-muted/60" />
    </div>
  );
}

export default function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <CaseStudyContent params={props.params} />
    </Suspense>
  );
}
