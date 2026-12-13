"use client";

import * as React from "react";

import { Reveal } from "@/components/sections/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skills, type Skill } from "@/data/portfolio";
import { techIcons } from "@/lib/tech-icons";

const categories: Skill["category"][] = [
  "Frontend",
  "Backend",
  "Tools",
  "AI",
];

function SkillIcon({ name }: { name: string }) {
  const tech = techIcons[name];

  if (!tech) {
    return (
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-xs font-semibold text-muted-foreground">
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  const Icon = tech.icon;

  return (
    <span
      className="grid size-9 shrink-0 place-items-center rounded-lg border"
      style={{
        backgroundColor: `${tech.color}1f`,
        borderColor: `${tech.color}40`,
        color: tech.color,
      }}
    >
      <Icon className="size-4.5" />
    </span>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="flex items-center gap-3">
      <SkillIcon name={name} />
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{name}</span>
          <span className="text-muted-foreground">{level}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={name}
          aria-valuenow={level}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-primary to-chart-2 shadow-[0_0_12px_-2px_var(--primary)]"
            style={{ width: `${level}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Skills
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-muted-foreground">
            The tools and technologies I use every day to build websites that
            scale, from frontend frameworks to Java backends and AI tooling.
          </p>
        </div>

        <Reveal className="mt-10">
          <Tabs defaultValue="Frontend" className="gap-6">
            <TabsList>
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <Card>
                  <CardContent className="grid gap-6 sm:grid-cols-2">
                    {skills
                      .filter((skill) => skill.category === category)
                      .map((skill) => (
                        <SkillBar
                          key={skill.name}
                          name={skill.name}
                          level={skill.level}
                        />
                      ))}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <Reveal className="mt-8 flex flex-wrap gap-2" delay={0.1}>
          {skills.map((skill) => {
            const tech = techIcons[skill.name];
            const Icon = tech?.icon;
            return (
              <Badge key={skill.name} variant="secondary">
                {Icon ? (
                  <Icon
                    className="size-3"
                    style={tech ? { color: tech.color } : undefined}
                  />
                ) : null}
                {skill.name}
              </Badge>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
