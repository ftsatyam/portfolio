import { Code2, Sparkles, GitBranch } from 'lucide-react';
import { profile } from '@/data/portfolio';

const highlights = [
  {
    icon: Code2,
    title: 'Bots & APIs',
    body: 'Telegram bots and public APIs with real users — from MEGA link tools to poster scrapers with dozens of forks.',
  },
  {
    icon: GitBranch,
    title: 'Open source',
    body: 'Everything I build is public on GitHub. MIT-licensed, documented, and open to pull requests.',
  },
  {
    icon: Sparkles,
    title: 'No fluff',
    body: 'I ship tools that solve a specific problem, keep them maintained, and skip the rest.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-pad">
        <p className="font-mono text-sm text-accent-400">01 / about</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-50 sm:text-4xl">
          Building useful things, one repo at a time
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-ink-300">
            <p>
              I'm <span className="text-ink-50">{profile.name}</span>, a
              self-taught developer who got into programming by building
              Telegram bots — and never stopped. What started as small
              automation scripts grew into public tools with real communities
              around them.
            </p>
            <p>
              My work centers on{' '}
              <span className="text-ink-100">
                Python and JavaScript tooling
              </span>
              : link checkers, download APIs, poster scrapers, uptime
              keep-alives. I care about software that runs quietly and
              reliably, often with zero hosting cost for the person using it.
            </p>
            <p>
              When I'm not coding, I'm probably re-watching the MCU in
              chronological order — yes, I built a checklist app for that too.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="card group flex gap-4 p-5 hover:border-accent-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-400 transition-colors group-hover:bg-accent-500/20">
                  <h.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ink-50">
                    {h.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-400">
                    {h.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
