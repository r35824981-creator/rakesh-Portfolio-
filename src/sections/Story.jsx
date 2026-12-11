import { site } from '../content/site';
import { storyChapters } from '../content/story';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Photo } from '../components/Photo';
import { Todo } from '../components/Todo';

export function Story() {
  const { id, heading, subtitle } = site.sections.story;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />

      <div className="space-y-6">
        {storyChapters.map((chapter, index) => {
          const hasPhoto = Boolean(chapter.photoId);
          const imageFirst = index % 2 === 1;

          return (
            <Card key={chapter.id} as="article" className="p-6 sm:p-8">
              <div
                className={
                  hasPhoto
                    ? 'grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8'
                    : ''
                }
              >
                {hasPhoto ? (
                  <div
                    className={`lg:col-span-5 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-border-default bg-canvas aspect-[4/5] max-h-[380px] w-full">
                      <Photo
                        photoId={chapter.photoId}
                        showCaption
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                ) : null}

                <div
                  className={
                    hasPhoto
                      ? `lg:col-span-7 ${
                          imageFirst ? 'lg:order-2' : 'lg:order-1'
                        }`
                      : ''
                  }
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium text-accent-text">
                      {chapter.number}
                    </span>
                    <span
                      className="h-px w-6 bg-border-strong"
                      aria-hidden="true"
                    />
                    <span className="text-xs text-muted">{chapter.purpose}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-ink sm:text-2xl">
                    {chapter.title}
                  </h3>

                  {chapter.myWords ? (
                    <div className="mt-4 max-w-[65ch] space-y-3.5 text-base leading-relaxed text-muted">
                      {(Array.isArray(chapter.myWords)
                        ? chapter.myWords
                        : chapter.myWords.split(/\n\s*\n/)
                      ).map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}

                  {chapter.knownFacts.length > 0 ? (
                    <ul className="mt-4 max-w-[65ch] space-y-2 text-sm leading-relaxed text-muted sm:text-base">
                      {chapter.knownFacts.map((fact) => (
                        <li key={fact} className="flex items-start gap-2.5">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-text"
                            aria-hidden="true"
                          />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {!chapter.myWords ? (
                    <Todo
                      what={`Write "${chapter.title}" in storytelling.md (${chapter.number})`}
                    />
                  ) : null}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
