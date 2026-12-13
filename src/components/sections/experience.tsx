import { Reveal } from "@/components/sections/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Career Journey
          </h2>
          <p className="mt-3 text-muted-foreground">
            The experience and roles I have been part of.
          </p>
        </div>

        <Reveal className="mt-10">
          <ol className="space-y-4">
            {experiences.map((experience, index) => (
              <li key={experience.id}>
                <Card className="relative overflow-hidden">
                  <div
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-primary to-chart-2"
                  />
                  <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold">{experience.role}</h3>
                        <Badge variant="secondary">{experience.company}</Badge>
                      </div>
                      <p className="max-w-2xl text-sm text-muted-foreground">
                        {experience.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="size-2 rounded-full bg-primary" />
                      {experience.period}
                    </div>
                  </CardContent>
                </Card>
                {index < experiences.length - 1 && (
                  <div aria-hidden className="mx-auto h-4 w-px bg-border" />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
