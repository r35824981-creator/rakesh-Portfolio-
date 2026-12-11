import { Link } from 'react-router-dom';
import { site } from '../content/site';
import { links, socialChannels } from '../content/links';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './icons/BrandIcons';
import { GiantName } from './GiantName';
import { Todo } from './Todo';

function renderSocialIcon(id) {
  if (id === 'github') return <GitHubIcon className="h-4 w-4" />;
  if (id === 'linkedin') return <LinkedInIcon className="h-4 w-4" />;
  if (id === 'instagram') return <InstagramIcon className="h-4 w-4" />;
  return null;
}

export function Footer() {
  const confirmedChannels = socialChannels.filter((c) => c.confirmed && c.href);

  return (
    <footer className="mt-20 border-t border-border-default pt-14 md:mt-28 md:pt-20">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <GiantName name={site.name} />

        <div className="mt-8 flex flex-col items-center gap-6">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {site.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={site.connectButton.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {site.connectButton.label}
                </Link>
              </li>
              {links.resumePdf ? (
                <li>
                  <a
                    href={links.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent-text transition-colors hover:text-ink"
                  >
                    Resume
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>

          {confirmedChannels.length > 0 ? (
            <div className="flex items-center gap-3">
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

          {site.footer.signOff ? (
            <p className="text-center text-sm text-muted">
              {site.footer.signOff}
            </p>
          ) : (
            <Todo what="Footer sign-off line and resume PDF in connect.md" />
          )}
        </div>

        <div className="mt-10 flex items-center justify-center border-t border-border-default py-6">
          <p className="text-xs text-muted">{site.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
