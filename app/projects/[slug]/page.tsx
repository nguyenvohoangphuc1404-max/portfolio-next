
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProject, projects } from '@/lib/projects';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <Link
        href="/projects"
        className="underline"
      >
        Quay lại danh sách dự án
      </Link>

      <h1 className="text-3xl font-bold">
        {project.title}
      </h1>

      <p>{project.description}</p>

      <h2 className="text-xl font-semibold">
        Công nghệ sử dụng
      </h2>

      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border px-3 py-1"
          >
            {tag}
          </li>
        ))}
      </ul>
    </main>
  );
}
