const metrics = [
  { value: '18+', label: 'Years of Teaching Excellence', icon: '📅' },
  { value: '500+', label: 'Students Mentored', icon: '🎓' },
  { value: '120+', label: 'Startups Guided', icon: '🚀' },
  { value: '100+', label: 'Workshops Delivered', icon: '🏛️' },
  { value: '20+', label: 'Research Publications', icon: '📄' },
  { value: '2', label: 'Books Authored', icon: '📚' },
  { value: '15+', label: 'Countries Reached', icon: '🌍' },
  { value: '40+', label: 'Corporate Partners', icon: '🤝' },
];

export default function Impact() {
  return (
    <section
      id="impact"
      className="section-padding"
      style={{
        background: 'linear-gradient(135deg, var(--accent) 0%, #c2410c 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative bg pattern */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.7)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '0.75rem',
            }}
          >
            Impact at a Glance
          </p>
          <h2
            className="display-heading reveal"
            style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#ffffff', marginBottom: '0.5rem' }}
          >
            Numbers That Tell a Story
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            18 years of work distilled into outcomes that matter — for students, startups, and organizations.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className="reveal"
              style={{
                textAlign: 'center',
                padding: '1.75rem 1rem',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.15)',
                backdropFilter: 'blur(8px)',
                animationDelay: `${i * 0.07}s`,
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{m.icon}</div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1,
                  marginBottom: '0.4rem',
                }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
