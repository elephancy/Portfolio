import type { MetadataRoute } from "next";

// Index public product pages across the elfeel.me domain.
const publicRoutes: ReadonlyArray<readonly [host: string, paths: readonly string[]]> = [
  ["https://academy.elfeel.me", ["/"]],
  ["https://anubis.elfeel.me", ["/", "/hints", "/leaderboard"]],
  ["https://manta.elfeel.me", ["/", "/demo"]],
  ["https://commit.elfeel.me", ["/"]],
  ["https://doompedia.elfeel.me", ["/"]],
  ["https://planora.elfeel.me", ["/", "/faq", "/privacy"]],
  ["https://rps.elfeel.me", ["/", "/rules", "/privacy", "/cookies"]],
  [
    "https://scenechain.elfeel.me",
    ["/", "/how-it-works", "/privacy"],
  ],
  ["https://systems.elfeel.me", ["/"]],
  [
    "https://typeshift.elfeel.me",
    [
      "/",
      "/games",
      "/boards",
      "/games/sprint",
      "/games/quote",
      "/games/elephant-run",
      "/games/flow",
      "/games/pulse",
      "/games/relay",
      "/games/cipher",
      "/games/drift",
      "/games/reverse",
      "/games/echo",
      "/games/rogue",
      "/games/rhythm-duel",
      "/games/code",
      "/games/coach",
      "/games/blackout",
      "/games/chain",
      "/games/gravity-flip",
      "/games/co-op-relay",
      "/games/infection",
      "/games/stealth",
      "/games/rhythm-chart",
      "/terms",
      "/privacy-policy",
      "/cookies",
    ],
  ],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://elfeel.me",
      changeFrequency: "weekly",
      priority: 1,
    },
    ...publicRoutes.flatMap(([host, paths]) =>
      paths.map((path) => ({ url: `${host}${path}` })),
    ),
  ];
}
