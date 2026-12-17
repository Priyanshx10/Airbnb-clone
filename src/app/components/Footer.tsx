const columns = [
  { title: 'SUPPORT', links: ['Help Center', 'AirCover', 'Anti-discrimination', 'Accessibility support', 'Cancellation options'] },
  { title: 'HOSTING', links: ['Try hosting', 'AirCover for Hosts', 'Hosting resources', 'Community forum', 'Responsible hosting'] },
  { title: 'STAYBNB', links: ['Newsroom', 'New features', 'Careers', 'Investors', 'Gift cards'] },
  { title: 'DISCOVER', links: ['Popular destinations', 'Unique stays', 'Travel inspiration', 'Seasonal escapes', 'Local experiences'] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          {columns.map((column) => (
            <div className="footer-column" key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => <a href="#top" key={link}>{link}</a>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Staybnb, Inc. · Privacy · Terms · Sitemap</span>
          <span>Designed for finding your somewhere.</span>
        </div>
      </div>
    </footer>
  );
}
