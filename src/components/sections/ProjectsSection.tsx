import { CutoutCard } from "@/components/ui/cutout-card";
import { SectionHeading } from "@/components/ui/primitives";
import { type Locale, PROJECTS, UI_COPY } from "@/data/portfolio";

export function ProjectsSection({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];

  return (
    <section id="projects" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        <SectionHeading title={t.projectsTitle} subtitle={t.projectsSubtitle} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <CutoutCard
              key={project.id}
              title={project.title}
              period={project.period[locale]}
              category={project.category[locale]}
              description={project.description[locale]}
              technologies={project.technologies}
              featured={false}
              liveUrl={project.liveUrl}
              repoUrl={project.repoUrl}
              liveLabel={t.liveLabel}
              codeLabel={t.codeLabel}
              inDevLabel={t.inDevLabel}
              media={project.media.map((m) => ({
                src: m.src,
                caption: m.caption[locale],
              }))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
