import type { Metadata } from 'next';
import { projects } from '@/lib/projects';
import { ProjectCard } from '@/components/ProjectCard';
import { TagFilter } from '@/components/TagFilter';

export const metadata: Metadata = { title: 'Dự án', description: 'Danh mục dự án về quang học, IoT, tự động hóa, học máy và phát triển Web.' };
export default function ProjectsPage() {
  const tags = [...new Set([...projects.map((project) => project.category), 'PLC'])];
  return (
    <main className="mx-auto max-w-7xl space-y-6 px-5 py-10">
      <div><p className="hp-kicker">Lĩnh vực nghiên cứu & phát triển</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">Dự án & nghiên cứu</h1><p className="mt-3 text-muted-foreground">Khám phá các dự án học tập, mô phỏng và kỹ thuật theo chủ đề.</p></div>
      <TagFilter tags={tags} items={projects.map(project => ({ slug: project.slug, category: project.category, tags: project.tags, card: <ProjectCard project={project} /> }))} />
    </main>
  );
}
