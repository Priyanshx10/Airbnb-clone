'use client';

import Image from 'next/image';

interface MediumCardProps { img: string; title: string; }

export default function MediumCard({ img, title }: MediumCardProps) {
  return (
    <a href="#inspiration" className="stay-card">
      <div className="stay-image"><Image src={img} alt={title} fill sizes="(max-width: 640px) 72vw, 22vw" /></div>
      <div className="stay-title"><h3>{title}</h3><span aria-hidden="true">↗</span></div>
      <style jsx>{`
        .stay-card{display:block;min-width:0;color:inherit;text-decoration:none}
        .stay-image{position:relative;aspect-ratio:4/4.8;overflow:hidden;border-radius:18px;background:#eee}
        .stay-image :global(img){object-fit:cover;transition:transform .5s}.stay-card:hover .stay-image :global(img){transform:scale(1.045)}
        .stay-title{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 2px}
        h3{margin:0;font-size:15px;font-weight:700;letter-spacing:-.02em}.stay-title span{color:#888;font-size:17px}
      `}</style>
    </a>
  );
}
