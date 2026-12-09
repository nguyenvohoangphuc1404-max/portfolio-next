import type { Metadata } from 'next';
import { projects } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';

export const metadata: Metadata = {
  title: 'Dự án',
  description: 'Danh sách dự án về web, IoT, vật lý và tự động hóa.',
};

export default function ProjectsPage() {
  const tags = [...new Set(projects.flatMap((project) => project.tags))];

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">Dự án của tôi</h1>
      <p className="text-muted-foreground">
        Các dự án về công nghệ, vật lý và kỹ thuật.
      </p>
      <TagFilter tags={tags} projects={projects} />
    </main>
  );
}
