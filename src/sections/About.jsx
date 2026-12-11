import { site } from '../content/site';
import { about } from '../content/about';
import { stack } from '../content/stack';
import { certifications } from '../content/certifications';
import { journey } from '../content/journey';
import { socialChannels } from '../content/links';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Photo } from '../components/Photo';
import { Chip } from '../components/Chip';
import { Button } from '../components/Button';
import { TechTile } from '../components/TechTile';
import { JourneyRow } from '../components/JourneyRow';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '../components/icons/BrandIcons';
import { Todo } from '../components/Todo';

function renderSocialIcon(id) {
  if (id === 'github') return <GitHubIcon className="h-4 w-4" />;
  if (id === 'linkedin') return <LinkedInIcon className="h-4 w-4" />;
  if (id === 'instagram') return <InstagramIcon className="h-4 w-4" />;
  return null;
}

export function About() {
  const { id, heading, subtitle } = site.sections.about;
  const confirmedChannels = socialChannels.filter((c) => c.confirmed && c.href);
  const visibleJourney = journey.filter((entry) => entry.showInTable);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="flex flex-col items-center p-6 text-center lg:col-span-5">
          <div className="w-full overflow-hidden rounded-2xl border border-border-default bg-canvas aspect-[4/5]">
            <Photo photoId={about.photoId} className="h-full w-full" />
          </div>

          <div className="mt-5">
            <Chip variant="accent">
              <span
                className="h-1.5 w-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              {about.statusChip}
            </Chip>
          </div>

          <h3 className="mt-4 text-2xl font-bold uppercase tracking-[0.04em] text-ink">
            {about.name}
          </h3>
          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">
            {about.oneLiner}
          </p>

          {confirmedChannels.length > 0 ? (
            <div className="mt-5 flex items-center justify-center gap-3">
              {confirmedChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={channel.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-default bg-surface text-muted transition-colors hover:border-border-strong hover:text-ink"
                >
                  {renderSocialIcon(channel.id)}
                </a>
              ))}
            </div>
          ) : null}

          <div className="mt-6 w-full max-w-[220px]">
            <Button variant="primary" href="#connect" className="w-full">
              {site.connectButton.label}
            </Button>
          </div>
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <Card className="p-6 sm:p-7">
            <h3 className="text-xl font-semibold text-ink">
              Hi, I&apos;m Rakesh,
            </h3>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-muted sm:text-base">
              {about.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Card>

          <Card className="p-6 sm:p-7">
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
                  Comfortable with
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {stack.comfortable.map((item) => (
                    <TechTile key={item} label={item} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
                  Learning now
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {stack.learning.map((item) => (
                    <TechTile key={item} label={item} variant="learning" />
                  ))}
                </div>
              </div>

              <div className="border-t border-border-default pt-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
                  Certifications
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-center justify-between rounded-xl border border-border-default bg-surface/60 px-3.5 py-2 text-xs"
                    >
                      <span className="font-medium text-ink">{cert.title}</span>
                      <span className="font-mono text-muted">{cert.place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 sm:p-7">
            <h3 className="text-lg font-semibold text-ink">Journey</h3>
            <div className="mt-3">
              {visibleJourney.map((entry) => (
                <JourneyRow key={entry.id} entry={entry} />
              ))}
            </div>
            <Todo what="Add internship roles and exact dates in storytelling.md Facts Sheet" />
          </Card>
        </div>
      </div>
    </section>
  );
}
