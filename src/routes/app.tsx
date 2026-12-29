import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleDot, LayoutDashboard, Map, ShieldCheck, UserRound } from "lucide-react";

import { ParticleCanvas } from "@/components/site/ParticleCanvas";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "meUus App — Reflect + Act" },
      {
        name: "description",
        content:
          "The meUus App domain retains an alias to an older READY deployment. The source commit for that alias is unresolved, so the app repository capability manifest does not establish which features the public release serves. The newest deployment candidate is BLOCKED, and this website review has not rerun user flows.",
      },
      { property: "og:title", content: "meUus App — Reflect + Act" },
      {
        property: "og:description",
        content:
          "An alias to an older READY deployment, with served capabilities and source provenance still under verification.",
      },
    ],
  }),
  component: AppPage,
});

const MANIFEST_RECORDED_CAPABILITIES = [
  {
    title: "Authentication",
    body: "The current app repository capability manifest records authentication as LIVE_PRODUCTION. The source commit for the older READY domain alias is unresolved, so this record does not prove authentication works on the public alias. This review did not rerun sign-in, account creation, session restoration, or sign-out.",
    icon: ShieldCheck,
  },
  {
    title: "Dashboard and Profile",
    body: "The current app repository capability manifest records Dashboard and Profile as LIVE_PRODUCTION. The source commit for the older READY domain alias is unresolved, so this record does not prove those features are served by the public alias. Their current end-to-end behaviour was not re-tested in this website review.",
    icon: UserRound,
  },
  {
    title: "Journey and Growth Paths",
    body: "The current app repository capability manifest records Journey/Growth Paths as LIVE_PRODUCTION. The source commit for the older READY domain alias is unresolved, so this record does not prove those features are served by the public alias. It does not establish that broader DLAS, AI, marketplace, or automation services are live.",
    icon: Map,
  },
] as const;

const STILL_BOUNDED = [
  "The whole envisioned meUus platform is not being declared complete.",
  "The source repository contains a bounded Starting Point implementation; its availability on the current public alias is unverified. No database or cross-device persistence is claimed by that source.",
  "The capability manifest is a source record, not a deployment acceptance record; it does not establish which features the unresolved older alias serves.",
  "The existing domain aliases remain on an earlier READY deployment with unresolved source commit; the newest deployment candidate is BLOCKED and has no production target.",
  "No automated diagnosis, human-worth scoring, or professional judgment authority.",
  "No claim that a public DLAS assessment service or public AI analysis runtime is live.",
  "No claim that marketplace execution, payments, rewards, subscriptions, or certifications are fully live.",
  "Production, database, and future migration changes remain evidence-gated.",
] as const;

function AppPage() {
  return (
    <div className="relative isolate">
      <section className="relative flex min-h-[72svh] flex-col items-center justify-center px-4 pt-32 pb-16 text-center sm:px-6">
        <ParticleCanvas density={42} />
        <div className="relative z-10 max-w-4xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-foreground/70">
            <CircleDot className="h-3 w-3 text-[var(--gold)]" />
            Reflect + Act · Domain alias · source unresolved
          </div>
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl">
            meUus App{" "}
            <span className="italic text-gradient-violet">
              has an alias to an older READY deployment; served capabilities remain unverified.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-foreground/70">
            The app repository capability manifest records authentication, Dashboard, Profile, and
            Journey/Growth Paths as LIVE_PRODUCTION. The source commit recorded for the older READY
            domain alias is unresolved, so this manifest does not establish which features that
            alias serves. The newest deployment candidate is BLOCKED and has no production target.
            This page review did not rerun user flows. The wider Intelligence OS, public AI, DLAS,
            marketplace, and payments remain separate from this release.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="https://www.meuus.app/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-violet transition hover:scale-[1.02]"
            >
              Open meUus.app domain alias <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/status"
              className="inline-flex items-center rounded-full border border-foreground/15 bg-background/70 px-6 py-3 text-sm font-semibold text-foreground/80 backdrop-blur transition hover:border-primary/50 hover:text-primary"
            >
              View current status
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-foreground/[0.025] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="center"
            eyebrow="What the source records"
            title="Manifest status is not the same as a fresh acceptance test."
            subtitle="Claim ≤ Evidence remains the boundary."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {MANIFEST_RECORDED_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border-hairline bg-card/45 p-6">
                  <Icon className="h-5 w-5 text-[var(--gold)]" />
                  <h2 className="mt-5 font-serif text-2xl text-foreground">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/68">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Current boundary"
            title="An existing alias does not establish the features the public release serves."
            subtitle="The existing alias, manifest status, and latest deployment state are distinct pieces of evidence."
          />
          <div className="space-y-3">
            {STILL_BOUNDED.map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-xl border border-foreground/10 bg-background/60 p-4"
              >
                <CircleDot className="mt-1 h-3.5 w-3.5 flex-none text-[var(--gold)]" />
                <p className="text-sm leading-relaxed text-foreground/70">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-foreground/[0.025] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-3xl border-hairline bg-card/50 p-8 text-center">
          <LayoutDashboard className="mx-auto h-7 w-7 text-[var(--gold)]" />
          <h2 className="mt-5 font-serif text-4xl text-foreground">
            Continue to the designated Reflect + Act destination.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-foreground/68">
            UNDERSTAND explains the ecosystem. LEARN lives on meUusSoul. The REFLECT + ACT
            destination remains under release-lineage and feature-acceptance verification.
          </p>
          <a
            href="https://www.meuus.app/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-violet"
          >
            Open meuus.app domain alias <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
