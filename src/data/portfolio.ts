export interface Repo {
  name: string;
  description: string;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  url: string;
  homepage: string | null;
}

export interface Profile {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location: string;
  followers: number;
  publicRepos: number;
  profileUrl: string;
}

export const profile: Profile = {
  name: 'K R I $ H A N A',
  handle: 'ImKrishana',
  avatar: 'https://avatars.githubusercontent.com/u/223059471?v=4',
  bio: 'Self-taught developer building Python and JavaScript tools — Telegram bots, APIs, and automation that people actually use.',
  location: 'India',
  followers: 21,
  publicRepos: 10,
  profileUrl: 'https://github.com/ImKrishana',
};

export const repos: Repo[] = [
  {
    name: 'Poster-Scraper-Bot',
    description:
      'Powerful Telegram bot that fetches posters from TMDB/IMDb and multiple OTT platforms, and bypasses direct links from cloud sites.',
    language: 'Python',
    stars: 17,
    forks: 52,
    topics: ['bypass', 'poster-scraper', 'scraper', 'telegrambot'],
    url: 'https://github.com/ImKrishana/Poster-Scraper-Bot',
    homepage: null,
  },
  {
    name: 'Mega-Links-Checker',
    description:
      'Telegram bot to check MEGA.nz links — displays file/folder names, sizes, and lists files and folders.',
    language: 'Python',
    stars: 10,
    forks: 9,
    topics: ['telegram', 'mega', 'bot'],
    url: 'https://github.com/ImKrishana/Mega-Links-Checker',
    homepage: 'https://t.me/MegaLinksCheckBot',
  },
  {
    name: 'Mega-Downloader',
    description:
      'Simple API to generate direct download links from MEGA files and folders.',
    language: 'JavaScript',
    stars: 7,
    forks: 12,
    topics: ['api', 'mega', 'downloader'],
    url: 'https://github.com/ImKrishana/Mega-Downloader',
    homepage: null,
  },
  {
    name: 'thezake-API',
    description:
      'Lightweight API that fetches posters from TMDB, IMDb, AniList and multiple OTT platforms, and bypasses direct links from cloud sites.',
    language: 'Python',
    stars: 5,
    forks: 5,
    topics: ['bypasser', 'ott', 'poster'],
    url: 'https://github.com/ImKrishana/thezake-API',
    homepage: null,
  },
  {
    name: 'Auto-Reaction-Bot',
    description: 'Auto Reaction Telegram Bot. No hosting required.',
    language: null,
    stars: 6,
    forks: 6,
    topics: ['telegram', 'bot'],
    url: 'https://github.com/ImKrishana/Auto-Reaction-Bot',
    homepage: null,
  },
  {
    name: 'UpTimeRobot',
    description:
      'Lightweight uptime and keep-alive service that prevents free-tier apps on Render, Koyeb, Heroku and other hosts from going idle.',
    language: 'Python',
    stars: 3,
    forks: 1,
    topics: ['uptime', 'keep-alive'],
    url: 'https://github.com/ImKrishana/UpTimeRobot',
    homepage: null,
  },
  {
    name: 'CoverForwordBot',
    description: 'Forward Cover Telegram Bot. No hosting required.',
    language: 'JavaScript',
    stars: 3,
    forks: 3,
    topics: ['telegram', 'bot'],
    url: 'https://github.com/ImKrishana/CoverForwordBot',
    homepage: null,
  },
  {
    name: 'marvel',
    description:
      'A complete Marvel Cinematic Universe chronological re-watch checklist with progress tracking, search, filters, and auto-save.',
    language: 'HTML',
    stars: 0,
    forks: 0,
    topics: ['marvel', 'checklist', 'web-app'],
    url: 'https://github.com/ImKrishana/marvel',
    homepage: null,
  },
  {
    name: 'WZML-X',
    description:
      'Enhanced Telegram bot that downloads from torrents, MEGA, Google Drive, Telegram, direct links and all yt-dlp sites — uploads to Google Drive, Telegram, rclone clouds or DDL servers.',
    language: 'Python',
    stars: 0,
    forks: 0,
    topics: ['telegram', 'downloader', 'yt-dlp'],
    url: 'https://github.com/ImKrishana/WZML-X',
    homepage: null,
  },
];

export const skills = [
  { name: 'Python', area: 'Language' },
  { name: 'JavaScript', area: 'Language' },
  { name: 'HTML / CSS', area: 'Web' },
  { name: 'Telegram Bot API', area: 'Bots' },
  { name: 'REST APIs', area: 'Backend' },
  { name: 'Web Scraping', area: 'Data' },
  { name: 'MongoDB', area: 'Database' },
  { name: 'Git & GitHub', area: 'Tools' },
  { name: 'Linux / Shell', area: 'Tools' },
  { name: 'Cloud Deploy', area: 'DevOps' },
];

export const stats = [
  { label: 'Public Repositories', value: profile.publicRepos },
  { label: 'Stars Earned', value: 54 },
  { label: 'Forks of My Work', value: 88 },
  { label: 'Followers', value: profile.followers },
];
