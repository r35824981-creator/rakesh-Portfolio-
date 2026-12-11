import { ArrowUpRight, Mail } from 'lucide-react';
import { site } from '../content/site';
import { connectContent } from '../content/connect';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { CopyButton } from '../components/CopyButton';
import { GitHubIcon } from '../components/icons/BrandIcons';
import { Todo } from '../components/Todo';

export function Connect() {
  const {
    id,
    headingLine1,
    headingLine2,
    supporting,
  } = site.sections.connect;

  const mailtoHref = connectContent.email
    ? `mailto:${connectContent.email}?subject=${encodeURIComponent(
        connectContent.emailSubject
      )}`
    : null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <Card className="relative overflow-hidden p-8 sm:p-12">
        <div
          className="glow-connect pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative max-w-2xl">
          <h2
            id={`${id}-heading`}
            className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[40px]"
          >
            <span className="block">{headingLine1}</span>
            <span className="block text-accent-text">{headingLine2}</span>
          </h2>

          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted">
            {supporting}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {mailtoHref ? (
              <>
                <Button variant="primary" href={mailtoHref}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Rakesh
                </Button>
                <CopyButton value={connectContent.email} label="Copy email" />
              </>
            ) : null}

            <Button
              variant={mailtoHref ? 'secondary' : 'primary'}
              href={connectContent.githubUrl}
              external
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub ({connectContent.githubHandle})</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <p className="mt-5 font-mono text-xs text-muted">
            Time zone: {connectContent.timezone}
          </p>

          {!connectContent.email ? (
            <Todo what="Add email, LinkedIn, and preferred channel in connect.md" />
          ) : null}
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {connectContent.ways.map((way) => (
          <Card key={way.id} interactive className="p-6">
            <h3 className="text-base font-semibold text-ink">{way.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {way.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
