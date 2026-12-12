import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page">
      <header className="page-head">
        <span className="label">404</span>
        <h1>
          Not <span className="it">here.</span>
        </h1>
        <p>
          That page doesn&rsquo;t exist. Try the <Link href="/work">work</Link> or the <Link href="/blog">writing</Link>.
        </p>
      </header>
    </div>
  );
}
