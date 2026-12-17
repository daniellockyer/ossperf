export interface Sponsor {
  name: string;
  handle: string;
  url: string;
  avatarUrl: string;
}

/**
 * Active GitHub Sponsors (https://github.com/sponsors/daniellockyer).
 */
export const sponsors: Sponsor[] = [
  {
    name: "Neon Open Source Treasury",
    handle: "Neon-Open-Source-Treasury",
    url: "https://neon.com/programs/open-source",
    avatarUrl: "https://avatars.githubusercontent.com/u/240764688?s=96&v=4",
  },
  {
    name: "andy tran",
    handle: "aatran14",
    url: "https://andy-tran.org/",
    avatarUrl: "https://avatars.githubusercontent.com/u/137029042?s=96&v=4",
  },
  {
    name: "Leonie",
    handle: "spaceemotion",
    url: "https://spaceemotion.net",
    avatarUrl: "https://avatars.githubusercontent.com/u/429147?s=96&v=4",
  },
];
