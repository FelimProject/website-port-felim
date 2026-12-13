"use client";

import * as React from "react";
import Image from "next/image";
import { Code2, ExternalLink } from "lucide-react";

import { Reveal } from "@/components/sections/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects, type Project } from "@/data/portfolio";
import { techIcons } from "@/lib/tech-icons";

const categories: Project["category"][] = [
  "Web App",
  "Landing Page",
  "E-Commerce",
];

export function Projects() {
  const [filter, setFilter] = React.useState<string>("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Projects
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-muted-foreground">
              Some of the projects I have worked on, from landing pages to
              full-blown web apps.
            </p>
          </div>

          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="All">All</TabsTrigger>
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <Reveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden transition-colors hover:border-primary/50"
            >
              <div className="relative aspect-video overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardContent className="gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold">{project.title}</h3>
                  <Badge variant="secondary">{project.category}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => {
                    const meta = techIcons[tech];
                    const Icon = meta?.icon;
                    return (
                      <li key={tech}>
                        <Badge variant="outline">
                          {Icon ? (
                            <Icon
                              className="size-3"
                              style={
                                meta ? { color: meta.color } : undefined
                              }
                            />
                          ) : null}
                          {tech}
                        </Badge>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-2 flex gap-2">
                  {project.demoUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink />
                        Demo
                      </a>
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button size="sm" variant="ghost" asChild>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Code2 />
                        Repo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
