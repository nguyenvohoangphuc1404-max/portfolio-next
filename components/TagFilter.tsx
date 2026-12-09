'use client';
import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

type Item = { slug: string; category: string; tags: string[]; card: ReactNode };
type Props = { tags: string[]; items: Item[] };
export function TagFilter({ tags, items }: Props) {
  const [active, setActive] = useState('');
  const filtered = active ? items.filter(item => item.category === active || item.tags.includes(active)) : items;
  return <section className="space-y-5">
    <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc dự án theo chủ đề">
      <Button variant={active === '' ? 'default' : 'outline'} aria-pressed={active === ''} onClick={() => setActive('')}>Tất cả</Button>
      {tags.map(tag => <Button key={tag} variant={tag === active ? 'default' : 'outline'} aria-pressed={tag === active} onClick={() => setActive(tag)}>{tag}</Button>)}
    </div>
    <p className="text-muted-foreground" aria-live="polite">Hiển thị {filtered.length}/{items.length} dự án</p>
    <div className="grid gap-5 sm:grid-cols-2">{filtered.map(item => <div key={item.slug}>{item.card}</div>)}</div>
  </section>;
}
