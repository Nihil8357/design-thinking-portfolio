const stories = [
  {
    name: 'Anika Sharma',
    role: 'Co-founder, MindBridge Health',
    quote:
      'Prof. Bala taught us that the most important question isn\'t "what should we build?" but "who are we building it for?" That reframe saved our startup from building the wrong product entirely.',
    outcome: 'Raised ₹2.5 Cr seed funding',
  },
  {
    name: 'Rohan Verma',
    role: 'Product Manager, Zomato',
    quote:
      'The Design Thinking workshop fundamentally changed how I run product reviews. I now lead with user evidence, not opinions — and my team\'s shipping velocity has never been higher.',
    outcome: 'Led 3 products to 1M+ users',
  },
  {
    name: 'Priya Nair',
    role: 'Founder, GreenRoute Logistics',
    quote:
      'When we were stuck in a pivot dilemma, Prof. Bala helped us run a 48-hour empathy sprint that gave us more clarity than 3 months of internal debate. Best mentorship investment we made.',
    outcome: 'Expanded to 4 cities in 18 months',
  },
];

const mentorshipAreas = [
  { icon: '🎯', label: 'Startup Validation & Pivoting' },
  { icon: '👥', label: 'Team & Culture Building' },
  { icon: '🗺️', label: 'User Research Strategy' },
  { icon: '📊', label: 'Product-Market Fit Analysis' },
  { icon: '🔄', label: 'Innovation Process Design' },
  { icon: '📣', label: 'Pitch & Storytelling' },
];

export default function Mentorship() {
  return (
    <section id="mentorship" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
            Mentorship & Impact
          </p>
          <h2 className="display-heading reveal" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>
            People Behind the Progress
          </h2>
          <div className="divider reveal" style={{ margin: '0 auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {stories.map((s, i) => (
            <div
              key={s.name}
              className="card reveal"
              style={{ padding: '1.75rem', animationDelay: `${i * 0.1}s` }}
            >
              <div style={{ fontSize: '1.5rem', color: 'var(--accent)', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>"</div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.25rem', fontStyle: 'italic' }}>
                {s.quote}
              </p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{s.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.role}</div>
                </div>
                <span className="tag" style={{ fontSize: '0.72rem' }}>✅ {s.outcome}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mentorship areas */}
        <div className="reveal" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '2.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text-primary)', textAlign: 'center', marginBottom: '2rem' }}>
            Mentorship Focus Areas
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {mentorshipAreas.map((area) => (
              <div
                key={area.label}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', background: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--border-color)' }}
              >
                <span style={{ fontSize: '1.2rem' }}>{area.icon}</span>
                <span style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{area.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
