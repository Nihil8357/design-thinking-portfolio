export default function About() {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Left: Story */}
          <div>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>About</p>
            <h2 className="display-heading reveal" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>
              From Engineer to<br />
              <span style={{ fontStyle: 'italic' }}>Innovation Enabler</span>
            </h2>
            <div className="divider" style={{ marginBottom: '1.75rem' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--text-secondary)' }}>
              <p className="reveal">
                Prof. Bala Ramadurai began his journey as an engineer fascinated not just by how things work,
                but <em>why</em> they matter to the people who use them. That question led him deep into
                the world of human-centered design — and never let go.
              </p>
              <p className="reveal">
                Over 18 years, he has built a body of work that bridges academic rigor and real-world
                practice. From classrooms in India to corporate boardrooms internationally, his workshops
                have reshaped how hundreds of teams approach complex problems — replacing assumption
                with empathy, and guessing with structured creativity.
              </p>
              <p className="reveal">
                Today, Prof. Bala leads Design Thinking programs, guides startups, authors research,
                and consults organizations navigating innovation in the age of AI. His philosophy is simple:
                <strong style={{ color: 'var(--text-primary)' }}> the best solutions come from understanding people first.</strong>
              </p>
            </div>
          </div>

          {/* Right: Quick facts */}
          <div className="reveal">
            <div className="card" style={{ padding: '2rem', marginBottom: '1.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                Academic Credentials
              </h3>
              {[
                { icon: '🎓', text: 'Ph.D. in Design & Innovation Studies' },
                { icon: '🎓', text: 'M.Tech in Human-Computer Interaction' },
                { icon: '🎓', text: 'B.E. in Computer Engineering' },
              ].map((item) => (
                <div key={item.text} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem', marginTop: '0.1rem' }}>{item.icon}</span>
                  <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                Roles & Affiliations
              </h3>
              {[
                { icon: '🏫', text: 'Professor of Practice, Design & Innovation' },
                { icon: '🌐', text: 'Fellow, Global Design Thinking Network' },
                { icon: '🚀', text: 'Mentor, National Innovation Foundation' },
                { icon: '📝', text: 'Editorial Board, Journal of Design Education' },
              ].map((item) => (
                <div key={item.text} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.1rem', marginTop: '0.1rem' }}>{item.icon}</span>
                  <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
