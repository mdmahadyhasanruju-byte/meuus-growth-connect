import { createFileRoute, Link } from "@tanstack/react-router";
import { ParticleCanvas } from "@/components/site/ParticleCanvas";
import { AnimatedOrb } from "@/components/site/AnimatedOrb";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/global")({
  head: () => ({
    meta: [
      { title: "Global Vision — meUus Public Foundation" },
      {
        name: "description",
        content:
          "The global human-development vision of meUus: local context first, shared dignity, and evidence-led growth without unsupported market or service claims.",
      },
      { property: "og:title", content: "Global Vision — meUus Public Foundation" },
      {
        property: "og:description",
        content:
          "Local first. Global by consequence. A long-term vision grounded in evidence and human dignity.",
      },
    ],
  }),
  component: GlobalPage,
});

const HORIZONS = [
  {
    label: "Starting context",
    flag: "🇧🇩",
    name: "Bangladesh",
    body: "The starting context for meUus: understand local needs, learn with communities, and build evidence responsibly. This does not imply national coverage or a nationwide operating service.",
    status: "Initial context",
  },
  {
    label: "Possible future context",
    flag: "🌐",
    name: "Bangladeshi diaspora",
    body: "A possible future context for culturally relevant learning and trusted information for workers and families. No live hiring, counselling, placement, or remittance service is implied.",
    status: "Future possibility",
  },
  {
    label: "Long-term possibility",
    flag: "🇮🇳 🇵🇰 🇳🇵",
    name: "South Asia",
    body: "A region with diverse languages, laws, cultures, and local realities. Any future work would require country-specific research, partnerships, safeguards, and evidence.",
    status: "Not a rollout commitment",
  },
  {
    label: "Long-term possibility",
    flag: "🌏",
    name: "Other regions",
    body: "Future exploration beyond the initial context would depend on demonstrated value, local leadership, legal review, accessibility, and sustainable operations.",
    status: "Not currently operating",
  },
  {
    label: "Guiding aspiration",
    flag: "✺",
    name: "Every person, everywhere",
    body: "A universal principle of dignity and opportunity: geography should not determine whose needs are understood or whose potential is respected.",
    status: "Vision, not a market claim",
  },
];

const PRINCIPLES = [
  [
    "Language access",
    "Language support must be verified for each page and product. A language listed in a vision is not proof of complete translation or service availability.",
  ],
  [
    "Work and livelihood",
    "Future learning and opportunity pathways require employer verification, legal review, safeguarding, and evidence. No job or placement guarantee is made.",
  ],
  [
    "Money and payments",
    "A future remittance or payment idea is not a live financial service. Availability, licensing, partners, and consumer protections would need independent verification.",
  ],
  [
    "Development reflection",
    "DLAS is a developmental concept, not diagnosis, ranking, or a measure of human worth. Any use requires consent, validation, and human oversight.",
  ],
  [
    "Low-bandwidth access",
    "Accessible, low-bandwidth design is a priority to test. It is not a performance guarantee until measured on real devices and networks.",
  ],
  [
    "Family and community",
    "Future resources may connect people with reviewed information and learning. They must not be represented as live counselling, clinical care, or official support services.",
  ],
  [
    "Local context",
    "District-level knowledge and community participation require transparent sourcing and consent. No local endorsement or representation is implied without evidence.",
  ],
  [
    "Faith and worldview",
    "People's beliefs deserve respect. Religious material must be attributed carefully and must not be presented as a substitute for qualified religious scholarship.",
  ],
];

const BELIEFS = [
  "Geography should not decide human dignity or the right to learn.",
  "A person in Sylhet deserves the same respect as a person anywhere else.",
  "Language is a bridge, not a barrier.",
  "Local first. Global by consequence.",
  "Every person deserves an honest next step, not an exaggerated promise.",
];

function GlobalPage() {
  return (
    <div className="relative isolate overflow-x-hidden">
      <section className="relative flex min-h-[70svh] flex-col items-center justify-center px-4 pb-16 pt-32 text-center sm:px-6">
        <ParticleCanvas density={60} />
        <AnimatedOrb
          className="left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2"
          color="oklch(0.78 0.15 200)"
          size={800}
        />
        <AnimatedOrb className="-right-32 top-0" color="oklch(0.82 0.13 80)" size={500} />
        <div className="relative z-10 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-foreground/70">
            A long-term vision
          </div>
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl md:text-8xl">
            meUus <span className="italic text-gradient-gold">Global</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/70">
            From Bangladesh, with a vision that respects every person and every place.
          </p>
          <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Local first", "Start with context"],
              ["Evidence-led", "Show what is known"],
              ["Human-centred", "Respect agency"],
              ["Global in vision", "No premature claims"],
            ].map(([value, label]) => (
              <div key={value} className="rounded-xl border-hairline bg-glass px-5 py-4">
                <div className="font-serif text-xl text-gradient-violet">{value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.16em] text-foreground/55">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Geographic imagination"
            title={
              <>
                Different contexts. <em className="italic">One standard of dignity.</em>
              </>
            }
            subtitle="These horizons describe possible contexts for learning and future exploration. They are not a launch schedule, market-size estimate, or claim of current service coverage."
          />
          <div className="mt-16 space-y-5">
            {HORIZONS.map((horizon) => (
              <article
                key={horizon.name}
                className="grid items-start gap-5 rounded-3xl border-hairline bg-card/40 p-7 md:grid-cols-[auto_1fr_auto]"
              >
                <div className="text-4xl" aria-hidden="true">
                  {horizon.flag}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]/85">
                    {horizon.label}
                  </div>
                  <h3 className="mt-1 font-serif text-3xl text-foreground">{horizon.name}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/65">{horizon.body}</p>
                </div>
                <div className="md:text-right">
                  <span className="inline-flex rounded-full border border-foreground/10 bg-background/40 px-3 py-1.5 text-xs text-foreground/60">
                    {horizon.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Design principles and boundaries"
            title={
              <>
                A global vision <em className="italic">must stay evidence-bound.</em>
              </>
            }
            subtitle="The following are design directions and future concepts, not statements that these services are currently available."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(([title, body]) => (
              <article key={title} className="rounded-xl border-hairline bg-card/40 p-5">
                <h3 className="font-serif text-lg text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="What guides the global path"
            title="Five beliefs, held with humility"
          />
          <ol className="mt-12 space-y-5">
            {BELIEFS.map((belief, index) => (
              <li key={belief} className="flex gap-5 rounded-2xl border-hairline bg-card/40 p-6">
                <span className="font-serif text-2xl text-[var(--gold)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-serif text-lg italic text-foreground/85">{belief}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-3xl italic text-foreground/85 sm:text-4xl">
            "Local first. Global by consequence. Human dignity at every step."
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/60">
            The vision can be broad while the public claims remain precise. Check the current status
            before treating any future concept as an available service.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/status"
              className="rounded-full border-hairline bg-glass px-7 py-3.5 text-sm text-foreground"
            >
              Check current status
            </Link>
            <Link
              to="/join"
              search={{}}
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow-violet"
            >
              Express interest
            </Link>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-7 py-3.5 text-sm text-foreground"
            >
              Explore the ecosystem <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
