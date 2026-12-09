import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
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
    <main className="mx-auto max-w-5xl space-y-6 px-5 py-10">
      <Link
        href="/projects"
        className="hp-accent underline"
      >
        Quay lại danh sách dự án
      </Link>

      <p className="hp-kicker">{project.number} · {project.category}</p>
      <h1 className="text-3xl font-bold">
        {project.title}
      </h1>

      <p className="text-lg leading-relaxed text-muted-foreground">{project.description}</p>
      {project.image && <figure className="hp-panel p-4"><Image src={project.image} alt={`Minh họa ${project.title}`} width={800} height={450} className="w-full rounded-xl bg-slate-950 object-contain" sizes="(min-width: 1024px) 960px, 100vw" /><figcaption className="mt-2 text-sm text-muted-foreground">Hình minh họa từ Portfolio React; không thay thế dữ liệu thực nghiệm gốc.</figcaption></figure>}
      <section className="hp-panel p-6"><h2 className="text-xl font-semibold">Nội dung thực hiện</h2><ul className="mt-4 list-disc space-y-2 pl-5">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></section>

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
