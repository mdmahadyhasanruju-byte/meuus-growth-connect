import { createFileRoute, Link } from "@tanstack/react-router";
import { ParticleCanvas } from "@/components/site/ParticleCanvas";
import { AnimatedOrb } from "@/components/site/AnimatedOrb";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/foundation")({
  head: () => ({
    meta: [
      { title: "Foundation — meUus | Connecting Everything" },
      {
        name: "description",
        content:
          "The principles, connected domains, development pathways, and evidence boundaries behind the meUus human-development ecosystem.",
      },
      { property: "og:title", content: "Foundation — meUus | Connecting Everything" },
      {
        property: "og:description",
        content: "Understand, learn, reflect, act, review, grow, and create value together.",
      },
    ],
  }),
  component: FoundationPage,
});

const PILLARS = [
  {
    title: "Legal Hub",
    icon: Scale,
    description:
      "Legal awareness, accessible information, and pathways to qualified help. It does not replace legal advice or representation.",
  },
  {
    title: "Business Hub",
    icon: ShoppingBag,
    description: "Business learning, enterprise development, and practical livelihood ideas.",
  },
  {
    title: "Unemployment Buster",
    icon: GraduationCap,
    description:
      "Learning, work readiness, and opportunity discovery without promising jobs or placement.",
  },
  {
    title: "Mind Beautifier",
    icon: Brain,
    description:
      "Reflection, personal learning, and wellbeing resources. It is not diagnosis or clinical care.",
  },
  {
    title: "Drug Buster",
    icon: HeartHandshake,
    description:
      "Prevention education and compassionate pathways toward appropriate support, not treatment services.",
  },
  {
    title: "Family Harmony",
    icon: Users,
    description:
      "Learning and practical resources for communication, care, and healthier family relationships.",
  },
  {
    title: "Green Solutions",
    icon: Sprout,
    description:
      "Environmental responsibility, sustainable ideas, and evidence-led local initiatives.",
  },
  {
    title: "Idea Lab",
    icon: Lightbulb,
    description:
      "A place to shape ideas into questions, experiments, learning, and responsible action.",
  },
  {
    title: "aLive Bangladesh",
    icon: Leaf,
    description:
      "A Bangladesh-focused civic-learning and development initiative, not a government or national reporting service.",
  },
] as const;

const DOMAINS = [
  {
    domain: "meuus.org",
    role: "UNDERSTAND",
    description:
      "The public foundation: purpose, principles, evidence, current status, and trust boundaries.",
    href: "https://meuus.org",
  },
  {
    domain: "meuussoul.com",
    role: "LEARN",
    description:
      "The learning and knowledge surface: books, topics, journeys, and reviewed resources.",
    href: "https://meuussoul.com",
  },
  {
    domain: "meuus.app",
    role: "REFLECT · ACT",
    description:
      "The designated application surface for reflection and action. Its current alias release provenance and feature-level acceptance remain under verification; repository capability records do not establish what the live alias serves.",
    href: "https://meuus.app",
  },
  {
    domain: "rujbel.org",
    role: "FOUNDER ARCHIVE",
    description:
      "The founder's story, origin records, and historical archive, kept distinct from public meUus services.",
    href: "https://rujbel.org",
  },
] as const;

const DEVELOPMENT_LOOP = [
  "Understand",
  "Learn",
  "Reflect",
  "Choose",
  "Act",
  "Review",
  "Grow",
  "Help, receive help, and create value",
  "Connect with U",
  "Become US",
] as const;

const CONNECTING_LAYERS = [
  "Language",
  "Knowledge",
  "Evidence",
  "Memory",
  "Learning",
  "Creation",
  "Profile",
  "Opportunity",
  "Value",
  "AI",
] as const;

const GUARDRAILS = [
  "Claim ≤ Evidence: public statements must not exceed what can be demonstrated.",
  "Human responsibility remains central; AI can assist but does not become the final authority.",
  "Personal information requires clear purpose, consent, and appropriate safeguards.",
  "No diagnosis, human-worth scoring, or automated judgment of a person's potential.",
  "Legal, medical, and religious content must respect qualified authority and source boundaries.",
  "A planned pillar, prototype, or learning resource must never be presented as a completed service.",
] as const;

function FoundationPage() {
  return (
    <div className="relative isolate overflow-x-hidden">
      <section className="relative flex min-h-[68svh] flex-col items-center justify-center px-4 pb-20 pt-32 text-center sm:px-6">
        <ParticleCanvas density={50} />
        <AnimatedOrb
          className="left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2"
          color="oklch(0.82 0.13 80)"
          size={760}
        />
        <div className="relative z-10 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-foreground/70">
            <Compass className="h-3 w-3 text-[var(--gold)]" />
            The foundation
          </div>
          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl">
            Connecting <span className="italic text-gradient-violet">everything.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-foreground/70">
            meUus is a human-development ecosystem built around a simple direction: understand more
            clearly, learn continuously, reflect honestly, act responsibly, and create value
            together.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-foreground/55">
            One connected vision does not mean every idea is already a live service. Each project,
            page, and capability must remain clear about its actual status.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/status"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-violet transition hover:scale-[1.02]"
            >
              Check current status <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-6 py-3 text-sm text-foreground"
            >
              Explore the ecosystem
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="01 · The development direction"
            title="A continuous human-development loop"
            subtitle="Progress is not a one-time score. It is a process of understanding, learning, reflection, responsible action, and shared value."
          />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DEVELOPMENT_LOOP.map((step, index) => (
              <li
                key={step}
                className="flex min-h-28 items-start gap-4 rounded-2xl border-hairline bg-card/40 p-5"
              >
                <span className="font-serif text-2xl italic text-[var(--gold)]/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 text-sm leading-relaxed text-foreground/80">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="02 · Connected surfaces"
            title="Different domains. One coherent direction."
            subtitle="Each domain has a distinct responsibility. They connect through shared principles, not by pretending to be the same product."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {DOMAINS.map((domain) => (
              <a
                key={domain.domain}
                href={domain.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border-hairline bg-card/40 p-7 transition hover:bg-card/60"
              >
                <div className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]/85">
                  {domain.role}
                </div>
                <h3 className="mt-3 font-serif text-3xl text-foreground">{domain.domain}</h3>
                <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                  {domain.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-foreground/75 transition group-hover:text-[var(--gold)]">
                  Visit domain <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="03 · Nine pillars"
            title="Human needs are interconnected"
            subtitle="These pillars describe areas of focus and development. They are not a claim that nine complete services are operating today."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className="rounded-2xl border-hairline bg-card/40 p-6">
                <div className="flex items-center gap-3">
                  <pillar.icon className="h-5 w-5 text-[var(--gold)]" aria-hidden="true" />
                  <h3 className="font-serif text-xl text-foreground">{pillar.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/65">
                  {pillar.description}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-foreground/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-foreground/55">
                  <CheckCircle2 className="h-3 w-3" />
                  Development direction
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="04 · Ten connecting layers"
            title="What helps the ecosystem connect"
            subtitle="The layers are a design framework for continuity across people, knowledge, opportunities, and responsible technology."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {CONNECTING_LAYERS.map((layer, index) => (
              <div
                key={layer}
                className="rounded-full border-hairline bg-card/40 px-5 py-3 text-sm text-foreground/80"
              >
                <span className="mr-2 text-xs text-[var(--gold)]/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {layer}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl border-hairline bg-card/40 p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[var(--gold)]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]/85">
              05 · Amanah and responsibility
            </span>
          </div>
          <h2 className="mt-4 font-serif text-3xl text-foreground sm:text-4xl">
            Trust is built by staying within the evidence.
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-foreground/70">
            The ecosystem must respect human agency, privacy, consent, qualified expertise, and the
            difference between an idea, a prototype, a pilot, and a verified service.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {GUARDRAILS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-foreground/75"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-[var(--gold)]/80" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/amanah"
              className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-5 py-3 text-sm text-foreground"
            >
              Read the Amanah principles <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/status"
              className="inline-flex items-center gap-2 rounded-full border-hairline bg-glass px-5 py-3 text-sm text-foreground"
            >
              Review live status
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 pt-8 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-3xl italic text-foreground/85 sm:text-4xl">
            Understand. Learn. Reflect. Act. Grow. Help one another.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/60">
            meUus is a direction we build responsibly, together. The current status page remains the
            reference for what is available today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-violet"
            >
              Explore meUus <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/join"
              search={{}}
              className="rounded-full border-hairline bg-glass px-6 py-3 text-sm text-foreground"
            >
              Express interest
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
