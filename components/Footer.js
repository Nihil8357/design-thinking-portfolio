export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { href: '#about', label: 'About' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#research', label: 'Research' },
    { href: '#workshops', label: 'Workshops' },
    { href: '#insights', label: 'Insights' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-color)',
        padding: '3rem 0 2rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Brand */}
          <div style={{ maxWidth: '320px' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '0.6rem',
              }}
            >
              Bala<span style={{ color: 'var(--accent)' }}>.</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Design Thinking educator, innovation strategist, and mentor — helping individuals
              and organizations think better, build bolder, and lead with empathy.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1rem',
              }}
            >
              Navigation
            </p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-accent-hover"
                    style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1rem',
              }}
            >
              Connect
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'LinkedIn', href: '#' },
                { label: 'ResearchGate', href: '#' },
                { label: 'Google Scholar', href: '#' },
                { label: 'Twitter / X', href: '#' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="link-accent-hover"
                  style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            © {year} Bala Ramadurai Portfolio. All rights reserved.
          </p>
          <p
            style={{
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              background: 'var(--bg-secondary)',
              padding: '0.4rem 1rem',
              borderRadius: '999px',
              border: '1px solid var(--border-color)',
            }}
          >
            ⚠️ This is an academic project and not the official website of Bala Ramadurai.
          </p>
        </div>
      </div>
    </footer>
  );
}
