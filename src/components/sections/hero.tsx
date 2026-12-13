import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="profile"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-40 mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="animate-glow pointer-events-none absolute -top-32 left-1/2 size-128 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <Badge className="mb-4">Available for new projects</Badge>

          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <p className="mt-3 text-lg text-primary sm:text-xl">{profile.role}</p>
          <p className="mt-4 max-w-xl text-muted-foreground">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#contact">Get in touch</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#projects">View projects</a>
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-4">
            {profile.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="min-w-45 rounded-xl border border-border/60 bg-card/50 p-4 backdrop-blur-sm"
              >
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="animate-float-x relative">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-4xl bg-linear-to-tr from-primary/25 via-chart-2/20 to-transparent blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-border/70 bg-background/60 px-4 py-3">
                <span className="size-2.5 rounded-full bg-destructive/70" />
                <span className="size-2.5 rounded-full bg-chart-3/70" />
                <span className="size-2.5 rounded-full bg-chart-4/70" />
                <span className="ml-3 text-xs text-muted-foreground">
                  felim.dev
                </span>
              </div>
              <div className="relative aspect-4/5 w-70 sm:w-85">
                <Image
                  src={profile.avatar}
                  alt={`Profile photo of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, 340px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="animate-float-y absolute -bottom-5 -left-5 rounded-xl border border-border/70 bg-card/90 px-4 py-3 shadow-xl backdrop-blur-sm">
              <p className="text-xs text-muted-foreground">Experience</p>
              <p className="text-lg font-bold text-primary">2+ Years</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
