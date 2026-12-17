'use client';

import { FormEvent, useState } from 'react';
type HeaderIconName = 'globe' | 'menu' | 'search' | 'user' | 'close';

function HeaderIcon({ name, size = 18 }: { name: HeaderIconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  const paths: Record<HeaderIconName, JSX.Element> = {
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.3 3.2-5 7-5s6.2 1.7 7 5" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

export default function Header() {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState('');

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const place = destination.trim() || 'Anywhere';
    setMessage(`Showing stays for ${place} · ${checkIn || 'Flexible dates'} to ${checkOut || 'Flexible dates'} · ${guests} guest${guests === 1 ? '' : 's'}`);
  }

  return (
    <header className="site-header">
      <div className="header-main">
        <a className="brand" href="/" aria-label="Staybnb home">
          <span className="brand-mark">s</span><span>staybnb</span>
        </a>
        <form className="search-panel" onSubmit={handleSearch}>
          <label className="search-field destination-field">
            <span>Where</span>
            <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Search destinations" aria-label="Destination" />
          </label>
          <label className="search-field date-field">
            <span>Check in</span>
            <input type="date" value={checkIn} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setCheckIn(e.target.value)} aria-label="Check-in date" />
          </label>
          <label className="search-field date-field">
            <span>Check out</span>
            <input type="date" value={checkOut} min={checkIn || new Date().toISOString().slice(0, 10)} onChange={(e) => setCheckOut(e.target.value)} aria-label="Check-out date" />
          </label>
          <label className="search-field guest-field">
            <span>Who</span>
            <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} aria-label="Guests">
              {[1,2,3,4,5,6,7,8].map((count) => <option key={count} value={count}>{count} guest{count === 1 ? '' : 's'}</option>)}
            </select>
          </label>
          <button className="search-submit" type="submit" aria-label="Search stays"><HeaderIcon name="search" size={18} /></button>
        </form>
        <div className="header-actions">
          <a className="host-link" href="#host">Become a host</a>
          <button className="icon-button globe-button" type="button" aria-label="Language and currency"><HeaderIcon name="globe" size={19} /></button>
          <button className="profile-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Open account menu">
            {menuOpen ? <HeaderIcon name="close" size={18} /> : <HeaderIcon name="menu" size={19} />}<span className="avatar"><HeaderIcon name="user" size={17} /></span>
          </button>
          {menuOpen && <div className="account-menu"><a href="#help">Help center</a><a href="#host">Become a host</a><a href="#signin">Sign in</a><a href="#signup">Create account</a></div>}
        </div>
      </div>
      {message && <div className="search-feedback" role="status">{message}<button type="button" onClick={() => setMessage('')} aria-label="Dismiss search summary"><HeaderIcon name="close" size={14} /></button></div>}
      <style jsx>{`
        .site-header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(16px);border-bottom:1px solid #eee}
        .header-main{width:min(1440px,100%);min-height:88px;margin:auto;padding:14px 48px;display:grid;grid-template-columns:1fr minmax(360px,600px) 1fr;align-items:center;gap:24px}
        .brand{display:flex;align-items:center;gap:9px;color:#ff385c;text-decoration:none;font-size:1.35rem;font-weight:800;letter-spacing:-.06em}
        .brand-mark{display:grid;place-items:center;width:34px;height:34px;border-radius:12px 12px 12px 4px;background:#ff385c;color:white;font-size:1.5rem;font-family:Georgia,serif;font-style:italic}
        .search-panel{display:flex;align-items:center;min-width:0;border:1px solid #ddd;border-radius:999px;padding:7px 8px 7px 18px;box-shadow:0 2px 8px #0000000b;transition:box-shadow .2s,border-color .2s}
        .search-panel:focus-within,.search-panel:hover{box-shadow:0 4px 16px #00000014;border-color:#ccc}
        .search-field{display:flex;flex-direction:column;min-width:0;padding:0 12px;border-right:1px solid #e5e5e5}
        .search-field span{font-size:10px;font-weight:750;margin-bottom:3px}
        .search-field input,.search-field select{width:100%;min-width:0;border:0;outline:0;background:transparent;color:#666;font-size:11px}
        .destination-field{flex:1.4;padding-left:0}.date-field{flex:1}.guest-field{flex:1;border:0}
        .search-submit{flex:none;display:grid;place-items:center;width:40px;height:40px;border:0;border-radius:50%;background:#ff385c;color:white;transition:transform .2s,background .2s}
        .search-submit:hover{background:#e31c5f;transform:scale(1.04)}
        .header-actions{position:relative;display:flex;justify-content:flex-end;align-items:center;gap:14px}
        .host-link{color:#333;text-decoration:none;font-size:12px;font-weight:650;white-space:nowrap}.host-link:hover{background:#f7f7f7;border-radius:24px}
        .icon-button,.profile-button{display:flex;align-items:center;justify-content:center;border:0;background:transparent;color:#333}
        .icon-button{width:36px;height:36px;border-radius:50%}.icon-button:hover{background:#f7f7f7}
        .profile-button{gap:10px;padding:5px 7px 5px 12px;border:1px solid #ddd;border-radius:30px}
        .profile-button:hover{box-shadow:0 2px 6px #0002}.avatar{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#f3f3f3;color:#777}
        .account-menu{position:absolute;right:0;top:52px;width:190px;padding:8px;background:white;border:1px solid #eee;border-radius:16px;box-shadow:0 12px 32px #0002}
        .account-menu a{display:block;padding:11px 12px;border-radius:9px;color:#333;text-decoration:none;font-size:13px}.account-menu a:hover{background:#f7f7f7}
        .search-feedback{display:flex;align-items:center;justify-content:center;gap:12px;padding:9px 16px;background:#fff5f6;color:#9f2140;font-size:12px}
        .search-feedback button{display:grid;place-items:center;border:0;background:transparent;color:inherit}
        @media(max-width:900px){.header-main{grid-template-columns:auto 1fr;gap:12px;padding:12px 24px}.search-panel{grid-column:1/-1;grid-row:2;max-width:100%}.header-actions{grid-column:2;grid-row:1}.host-link,.globe-button{display:none}}
        @media(max-width:520px){.header-main{padding:10px 16px;min-height:0;gap:10px}.brand{font-size:1.2rem}.brand-mark{width:30px;height:30px}.search-panel{padding:6px 6px 6px 12px}.search-field{padding:0 7px}.search-field span{font-size:9px}.search-field input,.search-field select{font-size:10px}.date-field{display:none}.destination-field{flex:1}.guest-field{flex:0 0 90px}.search-submit{width:34px;height:34px}.header-actions{gap:7px}}
      `}</style>
    </header>
  );
}
