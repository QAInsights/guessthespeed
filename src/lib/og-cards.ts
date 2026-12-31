export type OgCard = {
  path: string;
  group: "Play" | "Learn" | "Tools" | "About";
  kicker: string;
  line1: string;
  line2: string;
  subtitle: string;
  icon: `ph:${string}`;
};

export const ogCards: readonly OgCard[] = [
  {
    path: "/",
    group: "Play",
    kicker: "Family game night",
    line1: "Guess the Speed.",
    line2: "Beat the family.",
    subtitle: "Secret guesses. Real speed test. Game night starts here.",
    icon: "ph:lightning-fill",
  },
  {
    path: "/speed-test-game/",
    group: "Play",
    kicker: "Play",
    line1: "The speed test",
    line2: "game.",
    subtitle:
      "Everyone guesses the Wi-Fi speed. A real test reveals who was closest.",
    icon: "ph:gauge-fill",
  },
  {
    path: "/family-game-night-ideas/",
    group: "Play",
    kicker: "Game night",
    line1: "Game night ideas",
    line2: "with your Wi-Fi.",
    subtitle: "Nine free screen-friendly games. No board, no box, no setup.",
    icon: "ph:dice-five-fill",
  },
  {
    path: "/work/",
    group: "Play",
    kicker: "Team icebreaker",
    line1: "Guess the Wi-Fi.",
    line2: "Win the call.",
    subtitle:
      "A free icebreaker for remote teams. Each teammate runs the test in turn.",
    icon: "ph:briefcase-fill",
  },
  {
    path: "/classroom/",
    group: "Play",
    kicker: "Classroom mode",
    line1: "A speed game",
    line2: "for the classroom.",
    subtitle:
      "Free for teachers. Rosters stay in the browser, no student accounts.",
    icon: "ph:chalkboard-teacher-fill",
  },
  {
    path: "/internet-speed-lesson-for-kids/",
    group: "Learn",
    kicker: "Lesson plan",
    line1: "Internet speed",
    line2: "for kids.",
    subtitle: "A 30-minute classroom activity with a worksheet and answer key.",
    icon: "ph:student-fill",
  },
  {
    path: "/how-to-play/",
    group: "Learn",
    kicker: "How to play",
    line1: "How to play",
    line2: "in 60 seconds.",
    subtitle: "Rules, scoring, spot-on bonuses, ties and rounds.",
    icon: "ph:book-open-fill",
  },
  {
    path: "/how-it-works/",
    group: "Learn",
    kicker: "How it works",
    line1: "How the test",
    line2: "really works.",
    subtitle: "Download, upload and ping, measured live from Cloudflare.",
    icon: "ph:gear-six-fill",
  },
  {
    path: "/speed-school/",
    group: "Learn",
    kicker: "Speed School",
    line1: "Learn internet speed",
    line2: "the easy way.",
    subtitle: "Plain-English guides, tools and game night ideas in one place.",
    icon: "ph:graduation-cap-fill",
  },
  {
    path: "/internet-speed-101/",
    group: "Learn",
    kicker: "Guide",
    line1: "Internet speed",
    line2: "101.",
    subtitle: "Mbps, upload, ping and jitter, explained in plain English.",
    icon: "ph:graduation-cap-fill",
  },
  {
    path: "/what-is-a-good-internet-speed/",
    group: "Learn",
    kicker: "Guide",
    line1: "What is a good",
    line2: "internet speed?",
    subtitle: "Plain-English answers for every household size in 2026.",
    icon: "ph:wifi-high-bold",
  },
  {
    path: "/internet-speed-for-gaming/",
    group: "Learn",
    kicker: "Guide",
    line1: "Internet speed",
    line2: "for gaming",
    subtitle: "Mbps and ping for multiplayer, Remote Play and cloud gaming.",
    icon: "ph:game-controller-bold",
  },
  {
    path: "/fiber-vs-cable-vs-5g-home-internet/",
    group: "Learn",
    kicker: "Guide",
    line1: "Fiber vs cable",
    line2: "vs 5G home internet",
    subtitle: "Compare download, upload and latency before you switch.",
    icon: "ph:plugs-connected-bold",
  },
  {
    path: "/ethernet-speed-stuck-at-100-mbps/",
    group: "Learn",
    kicker: "Guide",
    line1: "Ethernet stuck",
    line2: "at 100 Mbps?",
    subtitle: "Find the slow link before you upgrade your plan.",
    icon: "ph:plugs-bold",
  },
  {
    path: "/mesh-wifi-vs-extender/",
    group: "Learn",
    kicker: "Guide",
    line1: "Mesh Wi-Fi vs",
    line2: "an extender",
    subtitle: "Which fixes a slow room? Test before you buy.",
    icon: "ph:broadcast-bold",
  },
  {
    path: "/wifi-6-vs-wifi-6e-vs-wifi-7/",
    group: "Learn",
    kicker: "Guide",
    line1: "Wi-Fi 6 vs 6E",
    line2: "vs Wi-Fi 7",
    subtitle: "What changes, what your devices support and when to upgrade.",
    icon: "ph:wifi-high-bold",
  },
  {
    path: "/2-4-ghz-vs-5-ghz-wifi/",
    group: "Learn",
    kicker: "Guide",
    line1: "2.4 GHz vs 5 GHz",
    line2: "Wi-Fi: which band?",
    subtitle: "Range, speed and 6 GHz, plus which devices belong on each band",
    icon: "ph:wifi-medium-bold",
  },
  {
    path: "/internet-speed-for-4k-streaming/",
    group: "Learn",
    kicker: "Guide",
    line1: "Internet speed",
    line2: "for 4K streaming",
    subtitle: "How many Mbps each 4K TV needs, and why 4K drops to HD",
    icon: "ph:television-bold",
  },
  {
    path: "/why-is-my-internet-slow-when-downloading/",
    group: "Learn",
    kicker: "Guide",
    line1: "Why is my internet",
    line2: "slow when downloading?",
    subtitle: "Loaded latency and bufferbloat, explained",
    icon: "ph:hourglass-medium-bold",
  },
  {
    path: "/upload-vs-download-speed/",
    group: "Learn",
    kicker: "Guide",
    line1: "Upload vs",
    line2: "Download Speed",
    subtitle:
      "What each speed means and how much upload calls and streams need",
    icon: "ph:arrows-down-up-bold",
  },
  {
    path: "/internet-speed-for-working-from-home/",
    group: "Learn",
    kicker: "Guide",
    line1: "Working from home?",
    line2: "Check your speed.",
    subtitle: "Calls, upload budgets, VPNs and a practical home-office check",
    icon: "ph:laptop-bold",
  },
  {
    path: "/how-many-mbps-per-device/",
    group: "Learn",
    kicker: "Guide",
    line1: "How many Mbps",
    line2: "per device?",
    subtitle: "Budget for overlapping streams, calls and downloads",
    icon: "ph:chart-line-bold",
  },
  {
    path: "/how-much-internet-speed-do-i-need/",
    group: "Tools",
    kicker: "Free tool",
    line1: "How much speed",
    line2: "do you need?",
    subtitle: "Add your streams, calls and gamers. Get a plan that fits.",
    icon: "ph:calculator-fill",
  },
  {
    path: "/mbps-to-mbs/",
    group: "Tools",
    kicker: "Free tool",
    line1: "Mbps to MB/s,",
    line2: "in one tap.",
    subtitle: "Convert speeds and see how long a download really takes.",
    icon: "ph:arrows-left-right-bold",
  },
  {
    path: "/am-i-getting-the-speed-i-pay-for/",
    group: "Tools",
    kicker: "Free tool",
    line1: "Getting the speed",
    line2: "you pay for?",
    subtitle: "Compare a real test with your internet plan in seconds.",
    icon: "ph:receipt-fill",
  },
  {
    path: "/story/",
    group: "About",
    kicker: "Our story",
    line1: "Kids win.",
    line2: "Dad loses on purpose.",
    subtitle: "The living-room ritual that became Guess the Speed.",
    icon: "ph:heart-fill",
  },
  {
    path: "/stats/",
    group: "About",
    kicker: "Live stats",
    line1: "Every round,",
    line2: "counted.",
    subtitle: "Rounds, guesses and spot-on calls. Totals only, never people.",
    icon: "ph:chart-line-up-bold",
  },
  {
    path: "/privacy/",
    group: "About",
    kicker: "Privacy",
    line1: "Totals only.",
    line2: "Never people.",
    subtitle: "No accounts, no game cookies. Scores stay on your device.",
    icon: "ph:shield-check-fill",
  },
];

export function ogSlug(pathname: string): string {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  return slug || "home";
}

export function ogCardFor(pathname: string): OgCard {
  const path = pathname.replace(/^\/+|\/+$/g, "");
  const normalizedPath = path ? `/${path}/` : "/";
  return (
    ogCards.find((card) => card.path === normalizedPath) ??
    ogCards
      .filter(
        (card) => card.path !== "/" && normalizedPath.startsWith(card.path),
      )
      .sort((a, b) => b.path.length - a.path.length)[0] ??
    ogCards[0]!
  );
}

export function ogImagePath(pathname: string): string {
  return `/og/${ogSlug(ogCardFor(pathname).path)}.png`;
}
