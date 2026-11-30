import { Briefcase, GraduationCap } from "lucide-react";
import { Badge, SectionHeading } from "@/components/ui/primitives";
import {
  EDUCATION,
  EXPERIENCE,
  type Locale,
  UI_COPY,
} from "@/data/portfolio";

export function ExperienceEducationSection({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];

  return (
    <section id="experience" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Work Experience Column */}
        <div className="space-y-10">
          <SectionHeading
            title={t.experienceTitle}
            subtitle={t.experienceSubtitle}
          />

          <div className="space-y-6">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/35"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-elevated text-accent">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {item.company}
                      </h3>
                      <p className="font-mono text-xs text-muted">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {item.totalPeriod[locale]}
                  </span>
                </div>

                {/* Connected multi-role timeline when a company has >1 stage (e.g. Elha Laser Center) */}
                <div
                  className={
                    item.roles.length > 1
                      ? "mt-5 ml-3.5 space-y-6 border-l-2 border-border pl-5"
                      : "mt-4 space-y-4"
                  }
                >
                  {item.roles.map((role, idx) => (
                    <div key={idx} className="relative space-y-2">
                      {item.roles.length > 1 && (
                        <span
                          aria-hidden
                          className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface ${
                            idx === 0 ? "bg-accent" : "bg-muted"
                          }`}
                        />
                      )}

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h4 className="font-sans text-sm font-semibold text-foreground sm:text-base">
                            {role.title[locale]}
                          </h4>
                          {role.employmentType && (
                            <p className="font-mono text-xs text-accent">
                              {role.employmentType[locale]}
                            </p>
                          )}
                        </div>
                        {item.roles.length > 1 && (
                          <span className="font-mono text-xs text-muted">
                            {role.period[locale]}
                          </span>
                        )}
                      </div>

                      <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                        {role.bullets[locale].map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-2">
                            <span aria-hidden className="text-accent">
                              ·
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {item.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="space-y-10">
          <SectionHeading
            title={t.educationTitle}
            subtitle={t.educationSubtitle}
          />

          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  edu.highlight
                    ? "border-accent/45 bg-accent-soft/35"
                    : "border-border bg-surface hover:border-accent/35"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        edu.highlight
                          ? "border-accent/40 bg-accent text-accent-foreground"
                          : "border-border bg-elevated text-accent"
                      }`}
                    >
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-medium text-foreground/90">
                        {edu.degree[locale]}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {edu.period[locale]}
                  </span>
                </div>

                {edu.details && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {edu.details[locale]}
                  </p>
                )}

                {edu.skills && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {edu.skills.map((s) => (
                      <Badge
                        key={s}
                        variant={edu.highlight ? "default" : "subtle"}
                      >
                        {s}
                      </Badge>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
