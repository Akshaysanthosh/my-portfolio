import Subscribe from "@/components/Subscribe";

export default function Page() {
  return (
    <main className="pause-page">
      <div className="pause-glow pause-glow-left" aria-hidden="true" />
      <div className="pause-glow pause-glow-right" aria-hidden="true" />

      <header className="pause-header">
        <a className="pause-wordmark" href="/" aria-label="Akshay Pillai home">
          Akshay Pillai
        </a>
      </header>

      <section className="pause-content" aria-labelledby="pause-title">
        <p className="pause-eyebrow">A short intermission</p>
        <h1 id="pause-title">Something new is taking shape.</h1>
        <p className="pause-intro">
          I’m taking a little time to rethink this space. Leave your email and
          I’ll let you know when the next version is ready.
        </p>

        <Subscribe />

        <p className="pause-signoff">— Akshay Pillai</p>
      </section>

      <footer className="pause-footer">
        <span>© {new Date().getFullYear()} Akshay Pillai</span>
        <a href="mailto:a4santho@uwaterloo.ca">Say hello</a>
      </footer>
    </main>
  );
}
