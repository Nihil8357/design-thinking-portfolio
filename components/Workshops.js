const workshops = [
  {
    title: 'Design Thinking Fundamentals',
    duration: '2-Day Intensive',
    audience: 'Students & Early Professionals',
    icon: '🧩',
    description:
      'A deep-dive into all five stages of Design Thinking with hands-on activities, real problem sets, and guided prototyping. Participants leave with a working prototype and a reusable toolkit.',
    highlights: ['Empathy interviews', 'HMW framing', 'Rapid prototyping', 'Peer feedback'],
  },
  {
    title: 'Innovation Sprint for Teams',
    duration: '1-Week Program',
    audience: 'Corporate Teams',
    icon: '⚡',
    description:
      'A structured Design Sprint format tailored for cross-functional corporate teams. Teams tackle a real business challenge and validate a prototype-level solution within five days.',
    highlights: ['Stakeholder mapping', 'Assumption testing', 'User journey mapping', 'Sprint retrospective'],
  },
  {
    title: 'AI + Design Thinking Masterclass',
    duration: '1-Day Workshop',
    audience: 'Tech Leaders & Educators',
    icon: '🤖',
    description:
      'Explores the synergies and tensions between AI-generated solutions and human-centered design. Participants learn to use AI as an ideation partner without losing the empathy core.',
    highlights: ['Prompt design thinking', 'Responsible AI', 'AI ideation tools', 'Ethical guardrails'],
  },
  {
    title: 'Systems Thinking Lab',
    duration: '3-Day Workshop',
    audience: 'Policy Makers & Researchers',
    icon: '🌐',
    description:
      'Participants learn to map complex systems, identify feedback loops, and find high-leverage intervention points. Combines causal loop diagramming with Design Thinking problem framing.',
    highlights: ['Causal loop diagrams', 'Iceberg model', 'Leverage points', 'Scenario planning'],
  },
  {
    title: 'Design Thinking for Educators',
    duration: '2-Day Certification',
    audience: 'Teachers & Professors',
    icon: '🏫',
    description:
      'Equips educators with the skills and curriculum blocks to teach Design Thinking in their own classrooms. Includes lesson plans, rubrics, and facilitation guides.',
    highlights: ['Curriculum integration', 'Facilitation techniques', 'Student assessment', 'Peer learning'],
  },
  {
    title: 'Startup Validation Bootcamp',
    duration: '3-Day Intensive',
    audience: 'Founders & Innovators',
    icon: '🚀',
    description:
      'Applies Design Thinking specifically to the startup validation process — moving founders from "I have an idea" to "I have evidence my idea solves a real problem."',
    highlights: ['Customer interviews', 'Problem-solution fit', 'MVP design', 'Pivot decisions'],
  },
];

export default function Workshops() {
  return (
    <section id="workshops" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
            Workshops & Training
          </p>
          <h2 className="display-heading reveal" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>
            Learning by Doing
          </h2>
          <div className="divider reveal" style={{ margin: '0 auto 1rem' }} />
          <p className="reveal" style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', fontSize: '1rem' }}>
            Every program is designed around active participation — not passive listening. Real problems, real teams, real outcomes.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {workshops.map((w, i) => (
            <div
              key={w.title}
              className="card reveal"
              style={{ padding: '1.75rem', animationDelay: `${i * 0.08}s` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '2rem' }}>{w.icon}</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.2rem' }}>{w.duration}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{w.audience}</div>
                </div>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
                {w.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {w.description}
              </p>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
                  Key Activities
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {w.highlights.map((h) => (
                    <span key={h} className="tag" style={{ fontSize: '0.72rem' }}>{h}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Interested in bringing a workshop to your institution or organization?
          </p>
          <a
            href="#contact"
            style={{
              display: 'inline-block',
              padding: '0.85rem 2.25rem',
              background: 'var(--accent)',
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'opacity 0.2s',
            }}
          >
            Request a Workshop
          </a>
        </div>
      </div>
    </section>
  );
}
