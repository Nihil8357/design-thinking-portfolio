const posts = [
  {
    slug: 'empathy-isnt-soft',
    title: 'Empathy Isn\'t Soft — It\'s the Hardest Business Skill to Build',
    date: 'March 12, 2024',
    category: 'Design Thinking',
    readTime: '6 min read',
    excerpt:
      'Every organization claims to be "customer-centric." Yet most decisions are made in rooms with no customers present. Here\'s why genuine empathy is the rarest — and most valuable — organizational muscle.',
  },
  {
    slug: 'ai-wont-replace',
    title: 'AI Won\'t Replace Designers — But It Will Expose Bad Ones',
    date: 'February 3, 2024',
    category: 'AI & Education',
    readTime: '8 min read',
    excerpt:
      'Generative AI can produce 100 ideas in seconds. What it cannot do is decide which one matters. The future belongs to thinkers who can frame the right problem — not just iterate on answers.',
  },
  {
    slug: 'why-prototypes-fail',
    title: 'Why Most Prototypes Fail (And It\'s Not the Design)',
    date: 'January 18, 2024',
    category: 'Prototyping',
    readTime: '5 min read',
    excerpt:
      'The fatal mistake in most Design Thinking workshops isn\'t a weak prototype — it\'s a weak problem definition. Building a beautiful solution to the wrong question is still failure.',
  },
  {
    slug: 'innovation-culture',
    title: 'You Can\'t Mandate Innovation. You Have to Engineer the Conditions for It.',
    date: 'December 5, 2023',
    category: 'Innovation Strategy',
    readTime: '7 min read',
    excerpt:
      'Organizations invest in hackathons and innovation labs, then wonder why nothing changes. Culture isn\'t a poster on the wall — it\'s what happens when the boss isn\'t in the room.',
  },
  {
    slug: 'systems-thinking-101',
    title: 'If You\'re Solving Problems One at a Time, You\'re Already Behind',
    date: 'November 14, 2023',
    category: 'Systems Thinking',
    readTime: '9 min read',
    excerpt:
      'Modern problems are interconnected. Climate change, urban traffic, student mental health — none of them have a single root cause. Systems Thinking isn\'t a buzzword; it\'s survival.',
  },
  {
    slug: 'teaching-curiosity',
    title: 'The One Thing I Try to Teach in Every Classroom: Productive Discomfort',
    date: 'October 22, 2023',
    category: 'Education',
    readTime: '4 min read',
    excerpt:
      'Great innovations rarely come from comfort. Learning to sit with ambiguity, tolerate uncertainty, and still take action — this is the meta-skill that separates transformative thinkers from competent technicians.',
  },
];

const categoryColors = {
  'Design Thinking': '#ea580c',
  'AI & Education': '#7c3aed',
  'Prototyping': '#0891b2',
  'Innovation Strategy': '#16a34a',
  'Systems Thinking': '#b45309',
  'Education': '#be185d',
};

export default function Insights() {
  return (
    <section id="insights" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
            Insights & Thought Leadership
          </p>
          <h2 className="display-heading reveal" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>
            Ideas Worth Sitting With
          </h2>
          <div className="divider reveal" style={{ margin: '0 auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {posts.map((post, i) => (
            <article
              key={post.slug}
              className="card reveal"
              style={{ padding: '1.75rem', cursor: 'pointer', animationDelay: `${i * 0.07}s` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: `${categoryColors[post.category]}18`,
                    color: categoryColors[post.category] || 'var(--accent)',
                  }}
                >
                  {post.category}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {post.readTime}
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem', lineHeight: 1.45 }}>
                {post.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {post.excerpt}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{post.date}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>Read →</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
