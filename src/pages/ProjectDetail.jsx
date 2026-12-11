import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '../content/projects';
import { getProjectPhoto } from '../lib/photos';
import { Card } from '../components/Card';
import { Chip } from '../components/Chip';
import { StatusBadge } from '../components/StatusBadge';
import { TechTile } from '../components/TechTile';
import { Button } from '../components/Button';
import { Todo } from '../components/Todo';
import { GitHubIcon } from '../components/icons/BrandIcons';

const CASE_STUDY_SECTIONS = [
  { key: 'problem', heading: 'The problem' },
  { key: 'built', heading: 'What I built' },
  { key: 'broke', heading: 'What broke' },
  { key: 'learned', heading: 'What I learned' },
  { key: 'differently', heading: "What I'd do differently" },
  { key: 'runLocally', heading: 'Run it locally' },
];

export function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center md:px-10">
        <p className="font-mono text-xs text-accent-text">00 / not found</p>
        <h1 className="mt-3 text-3xl font-semibold text-ink">
          Project not found
        </h1>
        <p className="mt-3 text-base text-muted">
          No case study matches that URL.
        </p>
        <div className="mt-8">
          <Button variant="primary" to="/">
            Back to portfolio
          </Button>
        </div>
      </div>
    );
  }

  const screenshot = getProjectPhoto(project.id);

  return (
    <article className="fade-up mx-auto max-w-3xl px-6 pb-20 pt-10 md:px-10 md:pt-16">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-accent-text">
            01 / case study
          </span>
          <Chip variant="accent">{project.cardTag}</Chip>
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
          {project.oneLiner}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.stack.map((tech) => (
            <TechTile key={tech} label={tech} />
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.links.repo ? (
            <Button variant="primary" href={project.links.repo} external>
              <GitHubIcon className="h-4 w-4" />
              View repository
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}

          {project.links.demo ? (
            <Button variant="secondary" href={project.links.demo} external>
              Live demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}

          <Button variant="secondary" to="/#connect">
            Ask about this build
          </Button>
        </div>
      </header>

      {screenshot ? (
        <div className="mt-10 overflow-hidden rounded-3xl border border-border-default bg-surface">
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            className="h-auto w-full object-cover"
          />
        </div>
      ) : null}

      <div className="mt-10 space-y-6">
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-ink">Known facts</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
            {project.knownFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
          {project.devNote ? (
            <p className="mt-4 border-t border-border-default pt-4 text-sm text-muted">
              {project.devNote}
            </p>
          ) : null}
        </Card>

        {CASE_STUDY_SECTIONS.map((section) => {
          const text = project[section.key];
          if (!text && !import.meta.env.DEV) {
            return null;
          }

          return (
            <Card key={section.key} className="p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-ink sm:text-xl">
                {section.heading}
              </h2>
              {text ? (
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
                  {text}
                </p>
              ) : (
                <Todo
                  what={`Fill "${section.heading}" for ${project.title} in projects-content.md`}
                />
              )}
            </Card>
          );
        })}
      </div>
    </article>
  );
}
