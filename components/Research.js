const books = [
  {
    title: 'Thinking by Design: A Practitioner\'s Guide',
    year: '2021',
    publisher: 'Innovation Press, New Delhi',
    description:
      'A hands-on guide for educators, managers, and entrepreneurs who want to move beyond theory and apply Design Thinking to real-world challenges. Uses case studies from Indian startups and global organizations.',
    tags: ['Design Thinking', 'Practitioner', 'Case Studies'],
    type: 'book',
  },
  {
    title: 'Innovation Mindsets: From Classroom to Boardroom',
    year: '2019',
    publisher: 'Springer Academic',
    description:
      'Examines how educational institutions can systematically cultivate innovation-ready mindsets, drawing on longitudinal research across engineering and design colleges in India.',
    tags: ['Innovation', 'Education', 'Research'],
    type: 'book',
  },
];

const papers = [
  {
    title: 'Empathy-Driven Pedagogy: Integrating Design Thinking in Engineering Curricula',
    year: '2023',
    journal: 'Journal of Engineering Education, Vol. 42(3)',
    description:
      'Presents findings from a 3-year study embedding Design Thinking into undergraduate engineering courses, measuring impact on problem-framing quality and team collaboration outcomes.',
    tags: ['Pedagogy', 'Engineering', 'Empathy'],
    type: 'paper',
  },
  {
    title: 'AI-Augmented Ideation: Opportunities and Ethical Boundaries',
    year: '2023',
    journal: 'International Journal of Human-Computer Studies',
    description:
      'Explores how generative AI tools interact with the ideation stage of Design Thinking, proposing ethical guardrails for AI-assisted creative processes in education.',
    tags: ['AI', 'Ideation', 'Ethics'],
    type: 'paper',
  },
  {
    title: 'Systems Thinking for Wicked Problems: A Framework for Educators',
    year: '2022',
    journal: 'Systemic Practice and Action Research, Springer',
    description:
      'Proposes a teaching framework combining systems mapping and Design Thinking to address complex, interdependently structured societal problems in academic settings.',
    tags: ['Systems Thinking', 'Framework', 'Complex Problems'],
    type: 'paper',
  },
  {
    title: 'Startup Mentorship at Scale: Lessons from 100+ Engagements',
    year: '2021',
    journal: 'Journal of Small Business Management',
    description:
      'Analyzes patterns and outcomes from mentoring over 100 early-stage startups, identifying the key inflection points where Design Thinking interventions had the highest leverage.',
    tags: ['Mentorship', 'Startups', 'Longitudinal Study'],
    type: 'paper',
  },
];

function PublicationCard({ pub }) {
  return (
    <div className="card reveal" style={{ padding: '1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
        <span className="tag">{pub.type === 'book' ? '📚 Book' : '📄 Paper'}</span>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{pub.year}</span>
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem', lineHeight: 1.4 }}>
        {pub.title}
      </h3>
      <p style={{ fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '0.75rem', fontWeight: 500 }}>
        {pub.publisher || pub.journal}
      </p>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1rem' }}>
        {pub.description}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {pub.tags.map((tag) => (
          <span key={tag} className="tag" style={{ fontSize: '0.72rem' }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
            Research & Publications
          </p>
          <h2 className="display-heading reveal" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>
            Ideas Committed to Paper
          </h2>
          <div className="divider reveal" style={{ margin: '0 auto' }} />
        </div>

        {/* Books */}
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Books</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
          {books.map((b) => <PublicationCard key={b.title} pub={b} />)}
        </div>

        {/* Papers */}
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Selected Research Papers</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {papers.map((p) => <PublicationCard key={p.title} pub={p} />)}
        </div>
      </div>
    </section>
  );
}
