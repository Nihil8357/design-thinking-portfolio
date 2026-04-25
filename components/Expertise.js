const expertise = [
  {
    icon: '🧠',
    title: 'Design Thinking',
    description:
      'Teaching the full five-stage Design Thinking process — Empathize, Define, Ideate, Prototype, Test — as both a methodology and a mindset shift for individuals and teams.',
    tags: ['Human-Centered Design', 'Problem Framing', 'Prototyping'],
  },
  {
    icon: '💡',
    title: 'Innovation Strategy',
    description:
      'Guiding organizations from scattered idea generation to structured innovation pipelines. Uses frameworks like Jobs-to-be-Done, Design Sprints, and Blue Ocean Strategy.',
    tags: ['Design Sprints', 'Blue Ocean', 'JTBD'],
  },
  {
    icon: '🔗',
    title: 'Systems Thinking',
    description:
      'Training leaders and students to see the interconnected nature of complex problems — mapping feedback loops, unintended consequences, and leverage points for lasting change.',
    tags: ['Causal Loops', 'Complexity', 'Systems Mapping'],
  },
  {
    icon: '🤖',
    title: 'AI in Education',
    description:
      'Exploring how artificial intelligence can be responsibly integrated into learning ecosystems, using Design Thinking as the ethical and pedagogical compass for AI-augmented education.',
    tags: ['EdTech', 'Responsible AI', 'Future Skills'],
  },
  {
    icon: '🌱',
    title: 'Entrepreneurship & Startups',
    description:
      'Mentoring early-stage founders in applying human-centered methods to validate ideas, build empathetic products, and create ventures with genuine market fit.',
    tags: ['Lean Startup', 'Customer Discovery', 'MVP'],
  },
  {
    icon: '🎯',
    title: 'Corporate Training',
    description:
      'Delivering immersive training programs for enterprise teams to embed a culture of creative problem-solving, reducing reliance on gut-feel decisions in favor of structured empathy.',
    tags: ['L&D', 'Culture Change', 'Team Innovation'],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
            Areas of Expertise
          </p>
          <h2 className="display-heading reveal" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>
            What I Teach & Practice
          </h2>
          <div className="divider reveal" style={{ margin: '0 auto' }} />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {expertise.map((item, i) => (
            <div
              key={item.title}
              className="card reveal"
              style={{ padding: '1.75rem', animationDelay: `${i * 0.08}s` }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.4rem',
                  marginBottom: '1rem',
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '0.6rem',
                }}
              >
                {item.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1rem' }}>
                {item.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {item.tags.map((tag) => (
                  <span key={tag} className="tag" style={{ fontSize: '0.72rem' }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
