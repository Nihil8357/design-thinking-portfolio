import Image from 'next/image';

const stats = [
  { value: '18+', label: 'Years Teaching' },
  { value: '500+', label: 'Students Mentored' },
  { value: '100+', label: 'Workshops Delivered' },
  { value: '120+', label: 'Startups Guided' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'var(--bg-primary)',
        paddingTop: '68px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(234,88,12,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem', width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Text */}
          <div>
            <div className="tag" style={{ marginBottom: '1.25rem' }}>
              Design Thinking • Innovation • Education
            </div>

            <h1
              className="display-heading reveal"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '1.5rem' }}
            >
              Teaching the World{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>to Think</span>
              <br />
              Differently
            </h1>

            <p
              className="reveal"
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                maxWidth: '520px',
                lineHeight: 1.75,
                marginBottom: '2rem',
                animationDelay: '0.1s',
              }}
            >
              Prof. Bala Ramadurai is an educator, innovation strategist, and mentor dedicated
              to cultivating human-centered thinkers — in classrooms, boardrooms, and beyond.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3.5rem' }} className="reveal">
              <a
                href="#contact"
                className="button-fade-hover"
                style={{
                  display: 'inline-block',
                  padding: '0.85rem 2rem',
                  background: 'var(--accent)',
                  color: '#fff',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  transition: 'opacity 0.2s',
                }}
              >
                Get in Touch
              </a>
              <a
                href="#research"
                style={{
                  display: 'inline-block',
                  padding: '0.85rem 2rem',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  border: '1.5px solid var(--border-color)',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  transition: 'border-color 0.2s',
                }}
              >
                View Research →
              </a>
            </div>

            {/* Stats */}
            <div
              className="reveal"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
                maxWidth: '400px',
              }}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '1rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: 'var(--accent)',
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            className="reveal"
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div
              style={{
                position: 'relative',
                width: '380px',
                maxWidth: '100%',
              }}
            >
              {/* Decorative ring */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-16px',
                  borderRadius: '50%',
                  border: '2px dashed rgba(234,88,12,0.25)',
                  animation: 'spin 30s linear infinite',
                }}
              />
              <div
                style={{
                  width: '320px',
                  height: '320px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: '0 auto',
                  border: '4px solid var(--bg-card)',
                  boxShadow: 'var(--shadow-lg)',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                {/* Placeholder avatar with initials — replace src with real image */}
                <img
                  src="https://ui-avatars.com/api/?name=Bala+Ramadurai&size=320&background=ea580c&color=fff&bold=true&font-size=0.35"
                  alt="Prof. Bala Ramadurai"
                  width={320}
                  height={320}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>

              {/* Floating badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '0.75rem 1rem',
                  boxShadow: 'var(--shadow-md)',
                  maxWidth: '180px',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Currently Teaching</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>Design Thinking for AI Era</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
