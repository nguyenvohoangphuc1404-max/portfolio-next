'use client';
import type { Project } from '@/lib/projects';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
export function ProjectDialog({ project }: { project: Project }) {
  return <Dialog><DialogTrigger asChild><Button variant="outline" aria-label={`Xem nhanh: ${project.title}`}>Xem nhanh</Button></DialogTrigger><DialogContent className="max-h-[85vh] overflow-y-auto"><DialogHeader><DialogTitle>{project.title}</DialogTitle><DialogDescription>{project.description}</DialogDescription></DialogHeader><ul className="list-disc space-y-2 pl-5">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul><p className="text-muted-foreground">{project.tags.join(' · ')}</p></DialogContent></Dialog>;
}
