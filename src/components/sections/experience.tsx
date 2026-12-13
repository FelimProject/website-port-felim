import { Reveal } from "@/components/sections/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { experiences, type ExperienceRole } from "@/data/portfolio";

function ExperienceRoleEntry({ role }: { role: ExperienceRole }) {
  const { role: title, period, summary, quote, duties } = role;

  return (
    <li className="relative">
      <span
        aria-hidden
        className="absolute -left-7.25 top-2 size-2.5 rounded-full bg-primary"
      />

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h4 className="text-lg font-semibold text-foreground">{title}</h4>
        <span className="text-sm font-medium text-muted-foreground">{period}</span>
      </div>

      <div className="mt-2 space-y-3 text-sm text-muted-foreground">
        {summary?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {quote && (
          <blockquote className="border-l-2 border-primary/60 pl-3 italic">
            {quote}
          </blockquote>
        )}

        {duties && (
          <div className="space-y-2">
            {duties.title && (
              <p className="font-medium text-foreground">{duties.title}</p>
            )}

            <ol className="list-decimal space-y-1 pl-5">
              {duties.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Career Journey"
          description="The experience and roles I have been part of."
        />

        <Reveal className="mt-10">
          <ol className="space-y-4">
            {experiences.map((experience) => (
              <li key={experience.id}>
                <Card>
                  <CardContent className="space-y-5">
                    <h3 className="text-lg font-semibold">{experience.company}</h3>

                    <ol className="space-y-5 border-l border-border pl-6">
                      {experience.roles.map((role) => (
                        <ExperienceRoleEntry key={role.role} role={role} />
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
