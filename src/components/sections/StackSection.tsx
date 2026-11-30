import { Code2, Globe2, Terminal } from "lucide-react";
import { Badge, SectionHeading } from "@/components/ui/primitives";
import {
  type Locale,
  SPOKEN_LANGUAGES,
  STACK_GROUPS,
  UI_COPY,
} from "@/data/portfolio";

export function StackSection({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];
  const languages = SPOKEN_LANGUAGES[locale];

  return (
    <section id="stack" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        <SectionHeading title={t.stackTitle} subtitle={t.stackSubtitle} />

        <div className="grid gap-6 lg:grid-cols-3">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-elevated text-accent">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {group.title[locale]}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <Badge key={tech} variant="subtle">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Developer Manifest Terminal + Spoken Languages */}
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border bg-elevated/75 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span className="font-mono text-xs text-muted">
                  {t.terminalTitle}
                </span>
              </div>
              <span className="font-mono text-[11px] text-accent">UTF-8</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-foreground/90 sm:text-[13px]">
              <code>{`{
  "developer": "Matheus Ribeiro Lima",
  "education": "CFGS DAW @ La Salle Gràcia + Java @ IT Academy",
  "currentFocus": ["Python", "FastAPI", "Next.js", "TypeScript", "Java"],
  "building": "WorkHive (Multi-tenant B2B SaaS)",
  "availability": "${
    locale === "es"
      ? "Prácticas en empresa (2027) · Barcelona / Girona"
      : "Company Internship (2027) · Barcelona / Girona"
  }",
  "offScreen": ["Guitar", "Music Production", "Gaming"]
}`}</code>
            </pre>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-elevated text-accent">
                <Globe2 className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                {t.languagesTitle}
              </h3>
            </div>

            <dl className="divide-y divide-border">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <dt className="font-medium text-foreground">{lang.name}</dt>
                  <dd className="font-mono text-xs text-muted">{lang.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
