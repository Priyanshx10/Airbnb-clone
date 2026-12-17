'use client';

import Image from 'next/image';

interface LargeCardProps { img: string; title: string; description: string; buttonText: string; }

export default function LargeCard({ img, title, description, buttonText }: LargeCardProps) {
  return (
    <section className="feature-card">
      <Image src={img} alt="A peaceful mountain landscape for a memorable getaway" fill sizes="(max-width: 1440px) 100vw, 1440px" />
      <div className="feature-overlay" />
      <div className="feature-copy">
        <span className="feature-label">THE ART OF GETTING AWAY</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <a href="#explore">{buttonText} <span aria-hidden="true">↗</span></a>
      </div>
      <style jsx>{`
        .feature-card{position:relative;isolation:isolate;display:flex;align-items:center;min-height:420px;overflow:hidden;border-radius:26px;background:#33413e;color:white}
        .feature-card :global(img){object-fit:cover;object-position:center 55%;z-index:-2;transition:transform .7s}
        .feature-card:hover :global(img){transform:scale(1.025)}
        .feature-overlay{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(13,25,23,.76),rgba(13,25,23,.32) 62%,rgba(13,25,23,.05))}
        .feature-copy{max-width:590px;padding:58px}
        .feature-label{font-size:10px;letter-spacing:.2em;font-weight:800;color:#ffe1e6}
        h2{font-size:clamp(2.6rem,5vw,4.5rem);line-height:1;letter-spacing:-.07em;margin:18px 0}
        p{font-size:14px;line-height:1.7;color:#eee;max-width:420px;margin:0 0 24px}
        a{display:inline-flex;gap:18px;align-items:center;padding:13px 18px;border-radius:999px;background:white;color:#222;text-decoration:none;font-size:12px;font-weight:750}
        @media(max-width:640px){.feature-card{min-height:430px;border-radius:18px}.feature-copy{padding:28px}.feature-overlay{background:linear-gradient(90deg,rgba(13,25,23,.78),rgba(13,25,23,.32))}}
      `}</style>
    </section>
  );
}
