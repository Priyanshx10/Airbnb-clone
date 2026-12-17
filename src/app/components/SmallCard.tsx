'use client';

import Image from 'next/image';

interface SmallCardProps { img: string; location: string; distance: string; }

export default function SmallCard({ img, location, distance }: SmallCardProps) {
  return (
    <a href="#stays" className="nearby-card">
      <div className="nearby-image">
        <Image src={img} alt={`Discover ${location}`} fill sizes="(max-width: 640px) 44vw, 22vw" />
      </div>
      <div className="nearby-copy"><h3>{location}</h3><p>{distance}</p></div>
      <span className="nearby-arrow" aria-hidden="true">↗</span>
      <style jsx>{`
        .nearby-card{display:flex;align-items:center;gap:13px;min-width:0;padding:9px;border:1px solid transparent;border-radius:16px;color:inherit;text-decoration:none;transition:background .2s,border-color .2s,transform .2s}
        .nearby-card:hover{background:#fafafa;border-color:#eee;transform:translateY(-2px)}
        .nearby-image{position:relative;flex:none;width:76px;height:76px;overflow:hidden;border-radius:12px;background:#f1f1f1}
        .nearby-image :global(img){object-fit:cover;transition:transform .35s}.nearby-card:hover .nearby-image :global(img){transform:scale(1.06)}
        .nearby-copy{min-width:0;flex:1}.nearby-copy h3{margin:0 0 5px;font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nearby-copy p{margin:0;color:#777;font-size:12px}
        .nearby-arrow{color:#999;font-size:16px}
        @media(max-width:640px){.nearby-card{gap:9px;padding:5px;border-radius:12px}.nearby-image{width:58px;height:58px;border-radius:9px}.nearby-copy h3{font-size:12px}.nearby-copy p{font-size:10px}.nearby-arrow{display:none}}
      `}</style>
    </a>
  );
}
