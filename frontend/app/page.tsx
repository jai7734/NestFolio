import { CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Occasional resume matching and application drafts.",
    features: ["Resume profile", "Job match score", "Limited AI drafts"],
  },
  {
    name: "Pro",
    description: "Daily job search workspace for active candidates.",
    features: ["Application tracker", "Skill gap dashboard", "Interview prep"],
  },
  {
    name: "Own It",
    description: "Self-hosted/local version for long-term control.",
    features: ["Local data", "Bring your own AI key", "Exportable workspace"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-ink/10 bg-[#f7f5ef]">
        <div className="mx-auto flex min-h-[68vh] w-full max-w-6xl flex-col justify-center gap-10 px-6 py-10">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-md bg-ink text-white">
                <Sparkles size={20} />
              </div>
              <span className="text-xl font-semibold">Nestfolio</span>
            </div>
            <button className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">
              Start workspace
            </button>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-moss/30 bg-white px-3 py-2 text-sm font-medium text-moss">
                <ShieldCheck size={16} />
                User-approved career automation
              </div>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-5xl font-bold leading-tight text-ink md:text-6xl">
                  Your AI workspace for smarter job search.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-ink/70">
                  Nestfolio helps candidates match roles, tailor applications,
                  track progress, and close skill gaps without becoming a
                  spam-apply machine.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-md bg-coral px-5 py-3 font-semibold text-white">
                  Analyze a role
                </button>
                <button className="rounded-md border border-ink/20 bg-white px-5 py-3 font-semibold text-ink">
                  View roadmap
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-ink/50">
                    Match Preview
                  </p>
                  <h2 className="text-2xl font-bold">Frontend Developer</h2>
                </div>
                <div className="rounded-md bg-moss px-3 py-2 text-lg font-bold text-white">
                  82%
                </div>
              </div>
              <div className="space-y-3">
                {[
                  "React and TypeScript strengths found",
                  "Missing testing framework keywords",
                  "Cover letter draft ready for approval",
                ].map((item) => (
                  <div
                    className="flex items-center gap-3 rounded-md bg-mist px-4 py-3 text-sm font-medium"
                    key={item}
                  >
                    <CheckCircle2 className="text-moss" size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 py-10 md:grid-cols-3">
        {plans.map((plan) => (
          <article className="rounded-lg border border-ink/10 bg-white p-5" key={plan.name}>
            <div className="mb-4 flex items-center gap-3">
              <FileText className="text-gold" size={22} />
              <h3 className="text-xl font-bold">{plan.name}</h3>
            </div>
            <p className="mb-5 min-h-12 text-sm leading-6 text-ink/65">
              {plan.description}
            </p>
            <ul className="space-y-3">
              {plan.features.map((feature) => (
                <li className="flex items-center gap-2 text-sm" key={feature}>
                  <CheckCircle2 className="text-moss" size={16} />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}

