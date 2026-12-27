// All of the site's content lives here. Edit this file to update the page.

export const profile = {
  name: "Ares",
  role: "Software Engineer & DJ",
  email: "ares[at]xueyuan.dev",
  bio: "Hey, I'm a developer who is passionate about programming and new tech. I love coding by day and djing by night.",
  description:
    "Ares — software engineer and DJ. Coding by day and djing by night.",
  quote: "I code, therefore I am.",
};

export const links = [
  { label: "GitHub", href: "https://github.com/xue-yuan", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/denon9527", icon: "linkedin" },
  { label: "Blog", href: "https://blog.xueyuan.dev", icon: "article" },
  { label: "SoundCloud", href: "https://soundcloud.com/ares-138069229", icon: "soundcloud" },
  { label: "Spotify", href: "https://open.spotify.com/user/uisuell", icon: "spotify" },
  { label: "Instagram", href: "https://www.instagram.com/___xueyuan/", icon: "instagram" },
] as const;

export const engineering = {
  label: "Software engineer",
  items: [
    "Full-stack",
    "Kubernetes",
    "Cloud native",
    "System architecture",
    "Observability",
    "Databases",
    "AI / ML",
  ],
};

export const dj = {
  label: "DJ",
  genres: ["Afro / Tech / Bass House", "Techno", "Trance", "Bass Music"],
  gear: ["CDJ-3000", "DJM-S11", "Technics SL-1200 MK5", "DDJ-1000 SRT"],
};

export type Project = {
  name: string;
  description: string;
  category: (typeof categories)[number];
  url: string;
};

export const projects: Project[] = [
  {
    name: "Okareer",
    description:
      "AI reports for smarter career decisions — insights into your professional path, driven by custom pipelines.",
    category: "Apps",
    url: "https://okareer.com",
  },
  {
    name: "Dionysus",
    description: "Cocktail recipes for the bottles you have.",
    category: "Apps",
    url: "https://bar.xueyuan.dev",
  },
  {
    name: "Amaterasu",
    description:
      "A macOS notch panel for Serato DJ",
    category: "Music",
    url: "https://github.com/xue-yuan/amaterasu",
  },
  {
    name: "Gomodoro",
    description: "A terminal-based Pomodoro timer for macOS, with optional Spotify playback controls.",
    category: "Tools",
    url: "https://github.com/xue-yuan/gomodoro",
  },
  {
    name: "Fermenter",
    description: "A macOS menu bar app for managing Homebrew services.",
    category: "Tools",
    url: "https://github.com/xue-yuan/fermenter",
  },
  {
    name: "Lofi Radio",
    description:
      "A personal focus companion. Curated lofi beats to relax, code, or produce music to.",
    category: "Music",
    url: "https://lofi.tw",
  },
  {
    name: "Chronos",
    description: "Plan and manage your time with a sleek time tracker and planner.",
    category: "Tools",
    url: "https://chronos.xueyuan.dev",
  },
  {
    name: "Vega",
    description: "A URL shortener with click tracking.",
    category: "Tools",
    url: "https://vega.lofi.tw",
  },
  {
    name: "Cratify",
    description: "A Mac app for organising a Serato DJ 4 library.",
    category: "Music",
    url: "https://xueyuan.dev/cratify/",
  },
  {
    name: "Tunesync",
    description: "A local web UI for gamdl, the Apple Music downloader, with Spotify playlist sync.",
    category: "Music",
    url: "https://github.com/xue-yuan/tunesync",
  },
  {
    name: "Warp Pack",
    description: "A self-hosted Telegram bot that turns LINE sticker packs into Telegram sticker sets.",
    category: "Tools",
    url: "https://github.com/xue-yuan/warp-pack",
  },
  {
    name: "Hermes",
    description: "Taiwan stock analysis: strategy signals, daily screening, backtesting and machine learning.",
    category: "Tools",
    url: "https://github.com/xue-yuan/hermes",
  },
];

export type Mix = {
  title: string;
  url: string;
  genres: string[];
};

// The first mix is loaded onto the turntable.
export const mixes: Mix[] = [
  {
    title: "Tech House & Bass House Mix Vol. 1",
    url: "https://soundcloud.com/ares-138069229/tech-house-and-bass-house-mix-vol-1",
    genres: ["Tech House", "Bass House"],
  },
];

export type Writing = {
  title: string;
  lang?: string;
  source: string;
  sourceIcon: "medium" | "article";
  kind: string;
  url: string;
};

export const writings: Writing[] = [
  {
    title: "利用 openSSL 自簽憑證",
    lang: "zh-Hant",
    source: "Medium",
    sourceIcon: "medium",
    kind: "Technical guide",
    url: "https://medium.com/code-bar/self-signed-certificate-by-using-openssl-ec22a0257a28",
  },
];

export const blogUrl = "https://blog.xueyuan.dev";

/** "https://www.github.com/xue-yuan/phorm" → "github.com" */
export const displayHost = (url: string) => new URL(url).host.replace(/^www\./, "");

/**
 * Address shown beside a project. Just the host, except for pages on this site itself,
 * which keep their path so they don't read as a link back home:
 * "https://xueyuan.dev/cratify/" → "xueyuan.dev/cratify"
 */
export const displayUrl = (url: string) => {
  const { host, pathname } = new URL(url);
  const path = pathname.replace(/\/+$/, "");
  return host === new URL(import.meta.env.SITE).host && path ? host + path : displayHost(url);
};

/** Icon shown next to a project's host: repos get the GitHub mark, everything else a globe. */
export const hostIcon = (url: string): "github" | "world" =>
  displayHost(url) === "github.com" ? "github" : "world";

export const categories = ["Apps", "Tools", "Music"] as const;
