import { site } from '../content/site';
import { projects } from '../content/projects';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { Todo } from '../components/Todo';

export function Projects() {
  const { id, heading, subtitle } = site.sections.projects;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Todo what="Add real 16:10 WebP project screenshots (p-01 to p-04) in photos/ and confirm repo links in projects-content.md" />
    </section>
  );
}
