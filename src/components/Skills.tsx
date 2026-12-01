import { skills } from '@/data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="section-pad">
        <p className="font-mono text-sm text-accent-400">03 / skills</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-50 sm:text-4xl">
          What I work with
        </h2>

        <div className="relative mt-10 overflow-hidden rounded-2xl border border-ink-800 bg-ink-900/40 py-5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-ink-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-ink-950 to-transparent" />
          <div className="flex w-max animate-marquee gap-3">
            {[...skills, ...skills].map((s, i) => (
              <span
                key={`${s.name}-${i}`}
                className="whitespace-nowrap rounded-full border border-ink-700 bg-ink-900 px-5 py-2 font-mono text-sm text-ink-200"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {skills.map((s) => (
            <div
              key={s.name}
              className="group flex items-center gap-2.5 rounded-xl border border-ink-800 bg-ink-900/60 px-4 py-2.5 transition-all duration-200 hover:border-accent-500/40 hover:bg-ink-900"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500/70 transition-transform duration-200 group-hover:scale-125" />
              <span className="text-sm text-ink-100">{s.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                {s.area}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
