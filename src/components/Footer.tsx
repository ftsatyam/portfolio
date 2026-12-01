import { Github, Heart } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 py-8">
      <div className="section-pad flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="flex items-center gap-1.5 text-sm text-ink-400">
          Built with
          <Heart className="h-3.5 w-3.5 fill-accent-500 text-accent-500" />
          by{' '}
          <a
            href={profile.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="text-ink-200 transition-colors hover:text-accent-400"
          >
            {profile.handle}
          </a>
        </p>
        <a
          href={profile.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-accent-400"
        >
          <Github className="h-4 w-4" />
          <span className="font-mono text-xs">github.com/{profile.handle}</span>
        </a>
      </div>
    </footer>
  );
}
