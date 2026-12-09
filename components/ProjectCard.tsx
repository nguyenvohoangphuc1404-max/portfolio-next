import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { ProjectDialog } from '@/components/ProjectDialog';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full rounded-2xl border ring-0 transition-colors hover:border-primary">
      <div className="px-4">
        {project.image ? <Image src={project.image} alt={`Minh họa ${project.title}`} width={800} height={450} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-video w-full rounded-xl border bg-slate-950 object-contain" /> : <div className="flex aspect-video items-center justify-center rounded-xl border bg-muted p-5 text-center"><div><p className="hp-kicker">{project.number} · {project.category}</p><p className="mt-4 text-3xl font-bold hp-accent">{project.tags.slice(0,2).join(' / ')}</p></div></div>}
      </div>
      <CardHeader><p className="hp-kicker">{project.number} · {project.category}</p><CardTitle><h2 className="text-lg font-bold">{project.title}</h2></CardTitle><CardDescription className="leading-relaxed">{project.description}</CardDescription></CardHeader>
      <CardContent><ul className="flex flex-wrap gap-2">{project.tags.map(tag => <li key={tag} className="rounded-md border bg-muted px-2 py-1 text-xs">{tag}</li>)}</ul></CardContent>
      <CardFooter className="mt-auto flex flex-wrap justify-between gap-3"><Link href={`/projects/${project.slug}`} aria-label={`Xem chi tiết: ${project.title}`} className="hp-accent font-semibold underline">Xem chi tiết ↗</Link><ProjectDialog project={project} /></CardFooter>
    </Card>
  );
}
