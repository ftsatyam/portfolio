import { ArrowRight, Github, MapPin, Terminal } from 'lucide-react';
import { profile, stats } from '@/data/portfolio';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -right-32 h-72 w-72 rounded-full bg-ink-700/20 blur-[100px]" />

      {/* subtle grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 100%)',
        }}
      />

      <div className="section-pad relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="animate-fade-up chip mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
              </span>
              Open to collaborations
            </div>

            <h1
              className="animate-fade-up font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-50 sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-accent-400 via-accent-300 to-accent-500 bg-clip-text text-transparent">
                {profile.name}
              </span>
              <br />
              I build tools that work.
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg"
              style={{ animationDelay: '160ms' }}
            >
              I'm a self-taught developer from {profile.location} focused on{' '}
              <span className="text-ink-100">Python</span> and{' '}
              <span className="text-ink-100">JavaScript</span>. I build Telegram
              bots, public APIs, and automation tools used by thousands of
              people — practical software, shipped and maintained.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '240ms' }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-200 hover:bg-accent-400 hover:shadow-xl hover:shadow-accent-500/25"
              >
                View my projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href={profile.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-700 px-6 py-3 text-sm font-medium text-ink-100 transition-all duration-200 hover:border-accent-500/60 hover:bg-ink-900 hover:text-accent-300"
              >
                <Github className="h-4 w-4" />
                github.com/{profile.handle}
              </a>
            </div>

            <div
              className="animate-fade-up mt-10 flex items-center gap-2 font-mono text-xs text-ink-400"
              style={{ animationDelay: '320ms' }}
            >
              <Terminal className="h-3.5 w-3.5 text-accent-500" />
              <span>$ whoami</span>
              <span className="text-accent-400">
                builder<span className="animate-blink">_</span>
              </span>
            </div>
          </div>

          {/* avatar card */}
          <div
            className="animate-fade-in mx-auto w-full max-w-xs"
            style={{ animationDelay: '200ms' }}
          >
            <div className="card relative overflow-hidden p-1 shadow-2xl shadow-black/40">
              <div className="rounded-xl bg-gradient-to-b from-accent-500/15 to-transparent p-6">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="mx-auto h-36 w-36 rounded-full ring-4 ring-accent-500/30"
                />
                <div className="mt-5 text-center">
                  <p className="font-display text-lg font-semibold text-ink-50">
                    {profile.name}
                  </p>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block font-mono text-xs text-accent-400 hover:text-accent-300"
                  >
                    @{profile.handle}
                  </a>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {profile.location}
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 border-t border-ink-800 pt-5 text-center">
                  <div>
                    <p className="font-display text-xl font-bold text-accent-400">
                      {profile.publicRepos}
                    </p>
                    <p className="text-[11px] text-ink-400">Repositories</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-accent-400">
                      {profile.followers}
                    </p>
                    <p className="text-[11px] text-ink-400">Followers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* stats strip */}
        <div
          className="animate-fade-up mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4"
          style={{ animationDelay: '400ms' }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="card group px-6 py-5 text-center hover:border-accent-500/40"
            >
              <p className="font-display text-3xl font-bold text-ink-50 transition-colors group-hover:text-accent-400">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-ink-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
