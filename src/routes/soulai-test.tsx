import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/soulai-test")({
  head: () => ({
    meta: [
      { title: "SoulAI Preview Status | meUus" },
      {
        name: "description",
        content:
          "Informational status for a separate, limited SoulAI Studio preview on meuussoul.com. This page does not submit messages; the preview is not a general public meUus AI service.",
      },
      { property: "og:title", content: "SoulAI Preview Status | meUus" },
      {
        property: "og:description",
        content:
          "A bounded SoulAI Studio preview is configured on a separate production subdomain. It is directly reachable without login and is not a general AI analysis or advice service.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: SoulAiTestPage,
});

function SoulAiTestPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />
      <section className="relative mx-auto max-w-3xl rounded-3xl border border-violet-300/20 bg-card/70 p-7 shadow-glow-violet sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold)]/85">
          SoulAI · Preview Status
        </p>
        <h1 className="mt-4 font-serif text-4xl text-foreground sm:text-5xl">
          A limited SoulAI Studio preview is configured; current message-flow functionality is not
          freshly verified.
        </h1>
        <p className="mt-6 text-base leading-8 text-foreground/75">
          A separate production preview is configured on an unlisted, no-index subdomain at
          soulai.meuussoul.com. It is directly reachable without login or access control. The
          configured message flow is designed to require visitor self-confirmation of age 18+ and
          active consent. This is not independent age verification, and unlisted/no-index status is
          not a privacy barrier.
        </p>
        <div className="mt-8 rounded-2xl border border-white/10 bg-background/45 p-5 sm:p-6">
          <p className="font-medium text-foreground">
            This meUus.org page is informational only: it does not host a chat interface or submit
            messages, and it does not link to the separate Studio preview from public navigation.
          </p>
          <p className="mt-3 text-sm leading-7 text-foreground/65">
            A read-only production configuration review on 2026-12-29 confirmed the separate preview
            Worker has its AI, consent, and rate-limit bindings configured, with no application
            database or storage binding. The Worker configuration indicates that a consented message
            is intended to be sent to Cloudflare Workers AI; this configuration does not prove the
            end-to-end request or retention behavior, and it does not mean provider-side operational
            metadata is zero or that the route is private. The last recorded successful consented
            interactive smoke test is 2026-10-03. No fresh interactive end-to-end test was performed
            in the 2026-12-29 read-only review, so current message-flow functionality has not been
            freshly reconfirmed. Do not enter sensitive personal information. SoulAI is not DLAS,
            diagnosis, therapy, professional advice, crisis support, or an automated decision
            system.
          </p>
        </div>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-foreground/80 transition hover:border-white/30 hover:text-foreground"
        >
          Return to meUus
        </Link>
      </section>
    </main>
  );
}
