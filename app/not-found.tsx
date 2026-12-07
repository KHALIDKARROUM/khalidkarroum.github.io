import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="inner-page not-found" tabIndex={-1}>
      <header className="page-heading">
        <h1>Page not found</h1>
        <p>This address doesn’t match any page on the site.</p>
      </header>
      <p className="hero-actions">
        <Link className="button button-primary" href="/">
          Go to the home page
        </Link>
        <Link className="button button-secondary" href="/projects">
          Browse projects
        </Link>
      </p>
    </main>
  );
}
