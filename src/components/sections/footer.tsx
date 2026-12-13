import { Briefcase, Code2, Mail } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { profile } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 sm:px-6">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-primary/15 text-sm font-bold text-primary">
            F
          </span>
          {profile.name}
        </div>

        <p className="max-w-md text-center text-sm text-muted-foreground">
          Personal portfolio website of {profile.name} - {profile.role}. Built
          with Next.js, Tailwind CSS, and shadcn/ui.
        </p>

        <ul className="flex items-center gap-3">
          <li>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-10 place-items-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Code2 className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-10 place-items-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Briefcase className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid size-10 place-items-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Mail className="size-4" />
            </a>
          </li>
        </ul>

        <Separator />

        <p className="text-center text-xs text-muted-foreground">
          © {year} {profile.name}. Built with Next.js + Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
