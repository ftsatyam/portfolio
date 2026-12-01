import { useEffect, useState } from 'react';
import { Menu, X, Github, FileTerminal } from 'lucide-react';
import { profile } from '@/data/portfolio';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-800 bg-ink-950/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-pad flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <img
            src={profile.avatar}
            alt=""
            className="h-8 w-8 rounded-full ring-2 ring-accent-500/60 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-sm font-semibold tracking-wide text-ink-50">
            {profile.handle}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-300 transition-colors duration-200 hover:text-accent-400"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-4 py-2 text-sm font-medium text-ink-950 transition-all duration-200 hover:bg-accent-400 hover:shadow-lg hover:shadow-accent-500/20"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-ink-200 hover:bg-ink-800 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-800 bg-ink-950/95 backdrop-blur-md md:hidden">
          <div className="section-pad flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-ink-200 transition-colors hover:bg-ink-900 hover:text-accent-400"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-medium text-ink-950"
            >
              <FileTerminal className="h-4 w-4" />
              View GitHub Profile
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
