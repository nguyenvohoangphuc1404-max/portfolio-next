'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/projects';

import { Button } from '@/components/ui/button';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type Props = {
  tags: string[];
  projects: Project[];
};

export function TagFilter({ tags, projects }: Props) {
  const [active, setActive] = useState('');

  const filtered = active
    ? projects.filter((p) => p.tags.includes(active))
    : projects;

  return (
    <section className="space-y-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Lọc dự án theo chủ đề"
      >
        <Button
          variant={active === '' ? 'default' : 'outline'}
          aria-pressed={active === ''}
          onClick={() => setActive('')}
        >
          Tất cả
        </Button>

        {tags.map((tag) => (
          <Button
            key={tag}
            variant={tag === active ? 'default' : 'outline'}
            aria-pressed={tag === active}
            onClick={() => setActive(tag)}
          >
            {tag}
          </Button>
        ))}
      </div>

      <p aria-live="polite">
        Hiển thị {filtered.length} dự án
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((project) => (
          <Card key={project.slug}>
            <CardHeader>
              <CardTitle><h2>{project.title}</h2></CardTitle>
              <CardDescription>
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-sm">
                {project.tags.join(' · ')}
              </p>
            </CardContent>

            <CardFooter className="flex flex-wrap gap-3">
              <Link
                href={`/projects/${project.slug}`}
                className="font-medium underline"
                aria-label={`Xem chi tiết: ${project.title}`}
              >
                Xem chi tiết
              </Link>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" aria-label={`Xem nhanh: ${project.title}`}>
                    Xem nhanh
                  </Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {project.title}
                    </DialogTitle>
                    <DialogDescription>
                      {project.description}
                    </DialogDescription>
                  </DialogHeader>

                  <p>{project.tags.join(', ')}</p>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
