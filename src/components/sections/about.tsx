import { Briefcase, GraduationCap, MapPin } from "lucide-react";

import { Reveal } from "@/components/sections/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { profile } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            A little story about me
          </h2>
        </div>

        <Reveal className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{profile.description}</p>
              <p className="text-muted-foreground">
                Right now I focus on React and Next.js. I believe good code is
                code that is easy to read, easy to test, and quick for others
                to understand. Outside of coding, I enjoy learning new things
                and sharing what I know through articles and mentoring.
              </p>

              <Separator className="my-2" />

              <ul className="grid gap-3 sm:grid-cols-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" />
                  {profile.location}
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="size-4 text-primary" />
                  Web Developer
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="size-4 text-primary" />
                  BSc in Computer Science
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="size-4 rounded-full bg-primary/60" />
                  Open to roles in Indonesia, Singapore &amp; Malaysia
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold">A Few Facts</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">Hobbies:</span>{" "}
                  Web development, UI design, and exploring new technology.
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    Languages:
                  </span>{" "}
                  Indonesian, English.
                </li>
                <li>
                  <span className="font-medium text-foreground">Status:</span>{" "}
                  Employed full-time.
                </li>
                <li>
                  <span className="font-medium text-foreground">Response:</span>{" "}
                  Within 24 hours.
                </li>
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
