import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getProjectPhoto } from '../lib/photos';
import { Chip } from './Chip';
import { StatusBadge } from './StatusBadge';

function ProjectBlueprint({ project }) {
  const kind = project.previewKind;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-canvas/90 p-5 font-mono text-xs text-muted"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-border-default pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-accent-text/70" />
        </div>
        <span className="text-[11px] uppercase tracking-wider text-accent-text">
          {project.stack.slice(0, 3).join(' / ')}
        </span>
      </div>

      {kind === 'dashboard' ? (
        <div className="my-auto grid grid-cols-3 gap-2.5 pt-3">
          <div className="col-span-2 rounded-xl border border-border-default bg-surface/80 p-3">
            <div className="text-[11px] text-accent-text">scikit-learn · offline</div>
            <div className="mt-2 flex items-end gap-1.5">
              <span className="h-7 w-2.5 rounded-sm bg-accent/70" />
              <span className="h-11 w-2.5 rounded-sm bg-accent/90" />
              <span className="h-5 w-2.5 rounded-sm bg-border-strong" />
              <span className="h-9 w-2.5 rounded-sm bg-accent-text/80" />
              <span className="h-6 w-2.5 rounded-sm bg-border-strong" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-border-default bg-raised/50 p-3">
            <span className="text-[10px] text-muted">risk_score</span>
            <span className="text-sm font-semibold text-ink">attendance + marks</span>
          </div>
        </div>
      ) : null}

      {kind === 'schedule' ? (
        <div className="my-auto space-y-2 pt-3">
          <div className="flex items-center justify-between rounded-xl border border-border-default bg-surface/80 px-3 py-2">
            <span className="text-ink">Patient slots</span>
            <span className="text-accent-text">Supabase</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-border-default bg-raised/40 px-3 py-2">
              Doctor schedule
            </div>
            <div className="rounded-xl border border-border-default bg-raised/40 px-3 py-2">
              Email & SMS alerts
            </div>
          </div>
        </div>
      ) : null}

      {kind === 'cart' ? (
        <div className="my-auto space-y-2 pt-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-border-default bg-surface/80 p-2.5">
              add / remove
            </div>
            <div className="rounded-xl border border-border-default bg-surface/80 p-2.5">
              qty update
            </div>
            <div className="rounded-xl border border-border-default bg-raised/50 p-2.5 text-ink">
              tax total
            </div>
          </div>
          <div className="rounded-xl border border-border-default bg-surface/60 px-3 py-2">
            SELECT * FROM products WHERE price &amp; category
          </div>
        </div>
      ) : null}

      {kind === 'filters' ? (
        <div className="my-auto space-y-2 pt-3">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-lg border border-border-strong bg-raised/60 px-2.5 py-1 text-accent-text">
              ?category=
            </span>
            <span className="rounded-lg border border-border-default bg-surface/80 px-2.5 py-1">
              &amp;price=
            </span>
            <span className="rounded-lg border border-border-default bg-surface/80 px-2.5 py-1">
              &amp;q=keyword
            </span>
          </div>
          <div className="rounded-xl border border-border-default bg-surface/70 px-3 py-2">
            GET / POST -&gt; MySQL filtered query
          </div>
        </div>
      ) : null}

      {kind === 'context' ? (
        <div className="my-auto grid grid-cols-2 gap-2 pt-3">
          <div className="rounded-xl border border-border-default bg-surface/80 px-3 py-2">
            01 overview · arch
          </div>
          <div className="rounded-xl border border-border-default bg-surface/80 px-3 py-2">
            02 ui · standards
          </div>
          <div className="rounded-xl border border-border-default bg-surface/80 px-3 py-2">
            03 rules · tracker
          </div>
          <div className="rounded-xl border border-border-strong bg-raised/50 px-3 py-2 text-accent-text">
            12-unit build
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project }) {
  const screenshot = getProjectPhoto(project.id);

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group glass glass-interactive relative flex flex-col overflow-hidden rounded-3xl"
    >
      <div className="relative h-56 w-full overflow-hidden bg-canvas sm:h-64">
        {screenshot ? (
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <ProjectBlueprint project={project} />
        )}
        <div
          className="glow-project-seam pointer-events-none absolute inset-x-0 bottom-0 h-20"
          aria-hidden="true"
        />
      </div>

      <div className="caption-glass relative -mt-8 flex flex-1 flex-col justify-between rounded-t-3xl p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Chip variant="accent">{project.cardTag}</Chip>
            <StatusBadge
              status={project.status}
              label={project.statusLabel}
            />
          </div>
          <h3 className="mt-3.5 flex items-center justify-between gap-2 text-lg font-semibold text-ink sm:text-xl">
            <span>{project.title}</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
              aria-hidden="true"
            />
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.oneLiner}
          </p>
        </div>
      </div>
    </Link>
  );
}
