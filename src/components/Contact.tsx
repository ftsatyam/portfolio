import { Github, Mail, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';

const channels = [
  {
    icon: Github,
    label: 'GitHub',
    value: `@${profile.handle}`,
    href: profile.profileUrl,
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@ImKrishana',
    href: 'https://t.me/ImKrishana',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'Open an issue instead',
    href: `${profile.profileUrl}#contact`,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="section-pad">
        <div className="relative overflow-hidden rounded-3xl border border-ink-800 bg-gradient-to-b from-ink-900/80 to-ink-900/40 px-8 py-14 text-center sm:px-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[420px] -translate-x-1/2 rounded-full bg-accent-500/10 blur-[80px]" />

          <p className="relative font-mono text-sm text-accent-400">04 / contact</p>
          <h2 className="relative mt-2 font-display text-3xl font-bold tracking-tight text-ink-50 sm:text-4xl">
            Let's build something
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-300">
            Have an idea for a bot, an API, or a tool that should exist? My
            inbox and issues tab are open — collaborations welcome.
          </p>

          <div className="relative mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="card group flex flex-col items-center gap-2 p-5 hover:border-accent-500/50"
              >
                <c.icon className="h-5 w-5 text-accent-400 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <p className="text-sm font-medium text-ink-100">{c.label}</p>
                <p className="font-mono text-[11px] text-ink-400">{c.value}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
