'use client';

import Image from 'next/image';

export default function Banner() {
  return (
    <section className="hero">
      <Image
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=2200&q=90"
        alt="Mountain lake surrounded by dramatic alpine scenery"
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <span className="hero-kicker">MAKE ROOM FOR MORE</span>
        <h1>Go where you<br />feel most alive.</h1>
        <p>Extraordinary stays. Unexpected places. Stories waiting to happen.</p>
        <a href="#explore" className="hero-button">Explore stays <span aria-hidden="true">↗</span></a>
      </div>
      <style jsx>{`
        .hero{position:relative;isolation:isolate;min-height:clamp(420px,52vw,650px);overflow:hidden;background:#253b3a}
        .hero-image{object-fit:cover;object-position:center 52%;z-index:-2}
        .hero-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(12,24,27,.72) 0%,rgba(12,24,27,.36) 48%,rgba(12,24,27,.02) 100%)}
        .hero-content{width:min(1440px,100%);margin:auto;padding:clamp(68px,10vw,140px) 48px;color:white}
        .hero-kicker{font-size:11px;letter-spacing:.22em;font-weight:800;color:#ffd9df}
        h1{font-size:clamp(3rem,7vw,6.2rem);line-height:.98;letter-spacing:-.075em;font-weight:650;margin:22px 0 18px;max-width:720px}
        p{max-width:420px;color:#f1eeee;font-size:clamp(14px,1.5vw,17px);line-height:1.65;margin:0 0 30px}
        .hero-button{display:inline-flex;align-items:center;gap:20px;padding:15px 22px;border-radius:999px;background:white;color:#242424;text-decoration:none;font-size:13px;font-weight:750;transition:transform .2s,background .2s}
        .hero-button:hover{transform:translateY(-2px);background:#fff0f3}
        @media(max-width:640px){.hero{min-height:480px}.hero-content{padding:100px 24px}.hero-shade{background:linear-gradient(90deg,rgba(12,24,27,.72),rgba(12,24,27,.2))}}
      `}</style>
    </section>
  );
}
