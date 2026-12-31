export const corporateTiers = ["platinum", "gold", "silver", "company"] as const;

// Use a company website and a wordmark suitable for a white background.
export const companies: {
  tier: (typeof corporateTiers)[number];
  name: string;
  url: string;
  logoUrl: string;
}[] = [
  {
    tier: "company",
    name: "Synteq",
    url: "https://synteq.com/",
    logoUrl: "/logos/synteq.svg",
  },
];

interface Supporter {
  name: string;
  url: string;
  avatarUrl: string;
}

export const partners: (Supporter & { note: string })[] = [
  {
    name: "OpenAI",
    note: "Codex for OSS",
    url: "https://openai.com/form/codex-for-oss/",
    avatarUrl: "/logos/openai.svg",
  },
  {
    name: "Grok",
    note: "Grok Builders",
    url: "https://grok.com/builders",
    avatarUrl: "/logos/grok.svg",
  },
];

// Team, Backer, Supporter and legacy members share one public placement.
export const sponsors: Supporter[] = [
  // Companies
  {
    name: "VictoriaMetrics",
    url: "https://github.com/VictoriaMetrics",
    avatarUrl: "https://avatars.githubusercontent.com/u/43720803?s=96&v=4",
  },
  {
    name: "Databricks Neon",
    url: "https://github.com/Neon-Open-Source-Treasury",
    avatarUrl: "https://avatars.githubusercontent.com/u/240764688?s=96&v=4",
  },
  {
    name: "Coreload",
    url: "https://github.com/coreloadhq",
    avatarUrl: "https://avatars.githubusercontent.com/u/347063220?s=96&v=4",
  },
  {
    name: "HTML/CSS to Image API",
    url: "https://github.com/htmlcsstoimage",
    avatarUrl: "https://avatars.githubusercontent.com/u/44075716?s=96&v=4",
  },
  {
    name: "Unkey",
    url: "https://github.com/unkeyed",
    avatarUrl: "https://avatars.githubusercontent.com/u/138932600?s=96&v=4",
  },
  {
    name: "Notra",
    url: "https://github.com/usenotra",
    avatarUrl: "https://avatars.githubusercontent.com/u/250950776?s=96&v=4",
  },
  // Individuals
  {
    name: "andy tran",
    url: "https://github.com/aatran14",
    avatarUrl: "https://avatars.githubusercontent.com/u/137029042?s=96&v=4",
  },
  {
    name: "Leonie",
    url: "https://github.com/spaceemotion",
    avatarUrl: "https://avatars.githubusercontent.com/u/429147?s=96&v=4",
  },
  {
    name: "Flo",
    url: "https://github.com/Flo4604",
    avatarUrl: "https://avatars.githubusercontent.com/u/53355483?s=96&v=4",
  },
  {
    name: "naaiyy",
    url: "https://github.com/naaiyy",
    avatarUrl: "https://avatars.githubusercontent.com/u/187523093?s=96&v=4",
  },
  {
    name: "Erick Jesus",
    url: "https://github.com/ErickJ3",
    avatarUrl: "https://avatars.githubusercontent.com/u/87315913?s=96&v=4",
  },
  {
    name: "Ido Shamun",
    url: "https://github.com/idoshamun",
    avatarUrl: "https://avatars.githubusercontent.com/u/1993245?s=96&v=4",
  },
  {
    name: "Aniket Pawar",
    url: "https://github.com/Aniket-508",
    avatarUrl: "https://avatars.githubusercontent.com/u/71957423?s=96&v=4",
  },
  {
    name: "Parth Jadhav",
    url: "https://github.com/ParthJadhav",
    avatarUrl: "https://avatars.githubusercontent.com/u/42001064?s=96&v=4",
  },
  {
    name: "Will Slattum",
    url: "https://github.com/wrslatz",
    avatarUrl: "https://avatars.githubusercontent.com/u/20246633?s=96&v=4",
  },
  {
    name: "Santosh Yadav",
    url: "https://github.com/santoshyadavdev",
    avatarUrl: "https://avatars.githubusercontent.com/u/11923975?s=96&v=4",
  },
];
