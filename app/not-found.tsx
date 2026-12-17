import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="page not-found" tabIndex={-1}>
      <p className="section-mark">
        <span>§404</span> Out of distribution
      </p>
      <h1>
        This page is an <em>outlier.</em>
      </h1>
      <p className="page-lede">
        Nothing here matches a known route. Try the{' '}
        <Link className="inline-link" href="/">
          front page
        </Link>{' '}
        or the{' '}
        <Link className="inline-link" href="/projects">
          index of work
        </Link>
        .
      </p>
    </main>
  );
}
