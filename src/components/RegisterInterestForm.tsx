"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function RegisterInterestForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const isConnected = Boolean(FORMSPREE_ENDPOINT);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isConnected) return; // extra guard, never submit without a real endpoint

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT as string, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="register-interest" className="py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-6 text-center sm:px-8">
        <Reveal>
          <SectionLabel index="09" title="Register interest" />
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            We&apos;re preparing our first home. Register your interest to
            hear first.
          </h2>
          <p className="mt-4 text-[color:var(--color-slate-dark)]">
            No spam, no pressure, just an email when there&apos;s real news:
            a property, a date.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {status === "success" ? (
            <p
              role="status"
              className="mt-8 rounded-xl bg-[color:var(--color-background-alt)] px-6 py-5 text-[color:var(--color-primary)]"
            >
              Thanks, you&apos;re on the list. We&apos;ll be in touch when
              there&apos;s something real to share.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-4 text-left"
              noValidate
            >
              <div>
                <label htmlFor="name" className="text-sm font-medium text-[color:var(--color-primary)]">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  disabled={!isConnected}
                  className="mt-1.5 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-4 py-3 text-[color:var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-[color:var(--color-primary)]">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  disabled={!isConnected}
                  className="mt-1.5 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-4 py-3 text-[color:var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              {!isConnected && (
                <p role="alert" className="text-sm font-medium text-[#8A4B2E]">
                  Form submission isn&apos;t connected yet, check back soon.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-sm font-medium text-[#8A4B2E]">
                  Something went wrong sending that, please try again in a
                  moment.
                </p>
              )}

              <button
                type="submit"
                disabled={!isConnected || status === "submitting"}
                className="mt-2 rounded-full bg-[color:var(--color-accent-cta)] px-7 py-3 text-sm font-semibold text-[color:var(--color-primary)] transition-transform duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {status === "submitting" ? "Sending…" : "Register interest"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
