"use client";

import * as React from "react";
import { AlertCircle, Briefcase, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

import { Reveal } from "@/components/sections/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactLinks } from "@/data/portfolio";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "error";

function validate(values: {
  name: string;
  email: string;
  message: string;
}): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "That email format is not valid.";
  }
  if (!values.message.trim()) errors.message = "Message is required.";
  return errors;
}

export function Contact() {
  const [values, setValues] = React.useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<Status>("idle");
  const [statusMessage, setStatusMessage] = React.useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setStatus("error");
        setStatusMessage(
          data?.error ?? "Could not send the message. Please try again later.",
        );
        return;
      }

      setStatus("sent");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setStatusMessage("Could not send the message. Please try again later.");
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-muted-foreground">
            Have a project or an idea you would like to talk about? Send me a
            message.
          </p>
        </div>

        <Reveal className="mt-10 grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2">
            <CardContent className="space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http") ? "noreferrer" : undefined
                  }
                  className="flex items-center gap-3 rounded-lg border border-border/60 p-3 transition-colors hover:border-primary/50 hover:bg-accent/40"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                    {link.label === "Email" ? (
                      <Mail className="size-4" />
                    ) : link.label === "Phone" ? (
                      <Phone className="size-4" />
                    ) : link.label === "LinkedIn" ? (
                      <Briefcase className="size-4" />
                    ) : (
                      <MapPin className="size-4" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">
                      {link.label}
                    </span>
                    <span className="block truncate text-sm font-medium">
                      {link.value}
                    </span>
                  </span>
                </a>
              ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardContent>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium leading-none"
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium leading-none"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium leading-none"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : "Send message"}
                  </Button>
                  {status === "sent" && (
                    <p
                      role="status"
                      className="flex items-center gap-2 text-sm text-chart-4"
                    >
                      <CheckCircle2 className="size-4" />
                      Message sent successfully!
                    </p>
                  )}
                  {status === "error" && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 text-sm text-destructive"
                    >
                      <AlertCircle className="size-4" />
                      {statusMessage}
                    </p>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
