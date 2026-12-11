import { Button } from '../components/Button';

export function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center md:px-10">
      <p className="font-mono text-xs text-accent-text">404 / page not found</p>
      <h1 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
        This page does not exist
      </h1>
      <p className="mt-3 text-base text-muted">
        Head back home to explore Rakesh&apos;s projects and story.
      </p>
      <div className="mt-8">
        <Button variant="primary" to="/">
          Back to home
        </Button>
      </div>
    </section>
  );
}
