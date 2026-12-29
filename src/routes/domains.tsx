import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleDot, Globe2, ShieldCheck } from "lucide-react";

import { ParticleCanvas } from "@/components/site/ParticleCanvas";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/domains")({
  head: () => ({
    meta: [
      { title: "meUus Domains" },
      {
        name: "description",
        content:
          "A truth-bounded guide to the intended roles of meuus.org, meuussoul.com, meuus.app, and rujbel.org.",
      },
      { property: "og:title", content: "meUus Domains" },
      {
        property: "og:description",
        content: "Four public directions, one developing ecosystem.",
      },
    ],
  }),
  component: DomainsPage,
});

const DOMAINS = [
  {
    domain: "meuus.org",
    label: "Understand",
    status: "Live public gateway",
    summary: "The public truth and orientation surface for the developing meUus ecosystem.",
    points: [
      "Hosts the current verified public pages.",
      "Explains project status, current direction, foundation, ecosystem, Journey, and public trust boundaries.",
      "The safest public place to check what is currently live, bounded, planned, or unavailable.",
    ],
    links: [
      { to: "/status", label: "Status" },
      { to: "/foundation", label: "Foundation" },
      { to: "/ecosystem", label: "Ecosystem" },
      { to: "/journey", label: "Journey" },
    ],
  },
  {
    domain: "meuussoul.com",
    label: "Learn",
    status: "LEARN surface · current candidate",
    summary: "The current reviewed knowledge and learning home for the developing meUus ecosystem.",
    points: [
      "Current learning traffic continues through meuussoul.com; the older /soul route remains a compatibility gateway.",
      "Older or archived Soul material requires review before reuse and is not current production truth.",
      "This direction is not a replacement for professional, religious-authority, medical, legal, or emergency support.",
    ],
    links: [
      { to: "/soul", label: "Soul gateway" },
      { to: "/book", label: "Book meUus" },
      { to: "/knowledge-before-action", label: "Knowledge Before Action" },
    ],
  },
  {
    domain: "meuus.app",
    label: "Reflect + Act",
    status: "Existing alias · release provenance unresolved",
    summary:
      "The Reflect + Act domain retains aliases to an older READY deployment, but its recorded source commit is unresolved. The current release's served features therefore remain unverified; the newest deployment candidate is blocked.",
    points: [
      "The app destination is https://www.meuus.app/; meuus.org/app remains a truth-bounded gateway.",
      "The app repository capability manifest marks authentication, Dashboard, Profile, and Journey/Growth Paths as LIVE_PRODUCTION, but the unresolved source commit prevents attributing those capabilities to the older READY alias. This website review did not rerun those user flows.",
      "The aliases remain on a READY deployment created 27 November 2026 (Bangladesh time); the newest deployment candidate, created 16 December 2026 (Bangladesh time), is BLOCKED and has no production target. Exact source-to-deployment commit provenance remains unresolved, so the repository manifest is not proof of the features served by the alias.",
      "A browser-local Journey also remains available on the public UNDERSTAND surface. Public AI, a DLAS service, marketplace execution, payments, subscriptions, rewards, certifications, and automated-authority claims are not established by the app release.",
    ],
    links: [
      { to: "/app", label: "App gateway" },
      { to: "/journey", label: "Journey" },
      { to: "/privacy", label: "Privacy" },
      { to: "/consent", label: "Consent" },
    ],
  },
  {
    domain: "rujbel.org",
    label: "Archive + portfolio",
    status: "Archive + portfolio home",
    summary: "The project-history, accountability, Master File, and professional portfolio home.",
    points: [
      "Preserves selected project history, accountability records, Master File material, and portfolio context as a separate public surface.",
      "Intended to chronicle evidence, decisions, corrections, and continuation records without replacing current status evidence.",
      "Its bounded role does not make private records, credentials, or unreviewed source material public.",
    ],
    links: [
      { to: "/evidence", label: "Evidence" },
      { to: "/status", label: "Status" },
    ],
  },
] as const;

const STATUS_LABELS = [
  {
    label: "Live",
    meaning:
      "A public route or bounded experience is currently available. It does not imply that every related system is operating.",
  },
  {
    label: "Browser-local",
    meaning:
      "Current progress remains in the visitor’s browser unless the page clearly states otherwise.",
  },
  {
    label: "Production alias",
    meaning:
      "A domain currently points to a production deployment. The alias alone does not prove that every feature works now or that a newer deployment candidate is serving production.",
  },
  {
    label: "Gateway",
    meaning:
      "A public explanation and entry point, not proof that the full product or service behind the direction is live.",
  },
  {
    label: "In development",
    meaning:
      "Work is active or intended, but the experience is not complete or confirmed production-ready.",
  },
  {
    label: "Future direction",
    meaning:
      "An intended path for the ecosystem, without a promise of present availability or delivery date.",
  },
  {
    label: "Archive evidence only",
    meaning:
      "Historical material preserved for review. It is not current production truth and should not be imported wholesale.",
  },
] as const;

function DomainsPage() {
  return (
    <div className="relative isolate">
      <section className="relative flex min-h-[68svh] flex-col items-center justify-center px-4 pt-32 pb-16 text-center sm:px-6">
        <ParticleCanvas density={36} />
        <div className="relative z-10 max-w-4xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-foreground/70">
            <Globe2 className="h-3.5 w-3.5 text-[var(--gold)]" />
            Public role map
          </div>
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl">
            meUus <span className="italic text-gradient-violet">Domains</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">
            Four public directions, one developing ecosystem.
          </p>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl border-hairline bg-card/50 p-7 text-center shadow-glow-gold sm:p-10">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/55 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[var(--gold)]/85">
              <ShieldCheck className="h-4 w-4" />
              Current boundary
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-foreground/72 sm:text-lg">
              This page explains the intended roles of the public meUus domains. It does not mean
              every feature, app, knowledge hub, AI system, DLAS service, account, dashboard, or
              backend workflow is already live.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-foreground/[0.025] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Domain roles"
            title="Different surfaces, clearly separated."
            subtitle="Each domain has an intended role. Current availability should always be checked against the public status and trust boundaries."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {DOMAINS.map((domain) => (
              <article
                key={domain.domain}
                className="flex h-full flex-col rounded-3xl border-hairline bg-card/50 p-7"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]/85">
                    {domain.label}
                  </p>
                  <h2 className="mt-4 font-serif text-3xl text-foreground">{domain.domain}</h2>
                  <div className="mt-4 inline-flex rounded-full border border-foreground/10 bg-background/60 px-3 py-1.5 text-xs text-foreground/70">
                    {domain.status}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                    {domain.summary}
                  </p>
                </div>

                <ul className="mt-7 space-y-4">
                  {domain.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-foreground/72"
                    >
                      <CircleDot className="mt-0.5 h-4 w-4 flex-none text-[var(--gold)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 border-t border-foreground/10 pt-7">
                  {domain.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="rounded-full border-hairline bg-glass px-4 py-2 text-xs text-foreground transition-colors hover:text-[var(--gold)]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="How to read status labels"
            title="Availability words should carry limits."
            subtitle="These labels describe evidence and boundaries. They are not marketing tiers, guarantees, eligibility decisions, or achievement rankings."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STATUS_LABELS.map((item) => (
              <article key={item.label} className="rounded-2xl border-hairline bg-card/45 p-6">
                <p className="text-sm font-semibold text-[var(--gold)]">{item.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/68">{item.meaning}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/10 bg-foreground/[0.025] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading
            align="center"
            eyebrow="Before using or sharing"
            title="Check the current public boundaries."
            subtitle="Status explains what is live. Privacy, terms, and consent explain safe use. Appreciation records gratitude without implying endorsement or partnership."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/status"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-violet"
            >
              View status <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/privacy"
              className="inline-flex items-center rounded-full border-hairline bg-glass px-6 py-3 text-sm text-foreground"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="inline-flex items-center rounded-full border-hairline bg-glass px-6 py-3 text-sm text-foreground"
            >
              Terms
            </Link>
            <Link
              to="/consent"
              className="inline-flex items-center rounded-full border-hairline bg-glass px-6 py-3 text-sm text-foreground"
            >
              Consent
            </Link>
            <Link
              to="/appreciation"
              className="inline-flex items-center rounded-full border-hairline bg-glass px-6 py-3 text-sm text-foreground"
            >
              Appreciation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
