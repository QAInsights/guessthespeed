export const ARTICLE_CATEGORIES = [
  "Guides",
  "Tools",
  "Game night",
  "Classroom",
  "Behind the scenes",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export interface Article {
  path: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  /** First publish date, YYYY-MM-DD. */
  published: string;
  /** Last meaningful content update, YYYY-MM-DD. Defaults to published. */
  updated?: string;
  /** 3 or 4 standalone key points for the TL;DR box and answer engines. */
  tldr: string[];
}

/** Every Speed School article, newest first. New article pages must be added here. */
export const ARTICLES: Article[] = [
  {
    path: "/how-many-mbps-per-device/",
    title: "How Many Mbps Do I Need per Device? A Household Guide",
    excerpt:
      "Budget download and upload for what people do at the same time, not for the number of devices connected to your Wi-Fi.",
    category: "Guides",
    published: "2026-12-30",
    tldr: [
      "Do not divide your plan speed by the number of devices. Add the activities that overlap and budget download and upload separately.",
      "One TV showing a movie counts as one stream, regardless of how many people are watching.",
      "The calculator allows 1 Mbps down and 1 Mbps up for each smart-home or idle device. That is a planning allowance, not measured idle traffic.",
      "Compare a quiet baseline with what happens at your usual busy time before paying for a faster plan.",
    ],
  },
  {
    path: "/wifi-6-vs-wifi-6e-vs-wifi-7/",
    title: "Wi-Fi 6 vs Wi-Fi 6E vs Wi-Fi 7: Do You Need to Upgrade?",
    excerpt:
      "Compare bands, channel widths and device support, then test whether a router upgrade would fix the connection you actually use.",
    category: "Guides",
    published: "2026-12-23",
    tldr: [
      "Keep Wi-Fi 6 if it meets your needs. Wi-Fi 6E extends Wi-Fi 6 to 6 GHz for devices and routers that support it.",
      "Wi-Fi 7 adds Multi-Link Operation, 4K-QAM and support for 320 MHz channels in 6 GHz where available. Check the router and device before buying.",
      "Compare wired speed, Wi-Fi near the router and Wi-Fi in the slow room. A newer router does not raise the speed your internet provider delivers.",
    ],
  },
  {
    path: "/ethernet-speed-stuck-at-100-mbps/",
    title: "Ethernet Speed Stuck at 100 Mbps? How to Find the Limit",
    excerpt:
      "Check whether the cable, router port, dock or switch is limiting your wired connection before blaming your internet plan.",
    category: "Guides",
    published: "2026-12-09",
    tldr: [
      "A 100 Mbps Ethernet link is a local limit, not a measurement of your internet plan.",
      "Test with a known-good Cat 5e or Cat 6 cable directly into a gigabit LAN port. Change one part at a time.",
      "If your device links at 1 Gbps but the internet test is still slow, check the other wired links and compare results on another device.",
    ],
  },
  {
    path: "/mesh-wifi-vs-extender/",
    title: "Mesh Wi-Fi vs Extender: Which Fixes a Slow Room?",
    excerpt:
      "Choose an extender, mesh Wi-Fi or Ethernet based on where your internet slows down, then test whether the change actually helped.",
    category: "Guides",
    published: "2026-12-02",
    tldr: [
      "Try an extender for one weak spot if it can sit where the router still has a usable signal. Consider mesh if several rooms need coverage.",
      "A strong signal from your device to a mesh point does not rule out a weak link back to the router.",
      "Compare Ethernet, Wi-Fi near the router and Wi-Fi in the slow room before you replace hardware or upgrade the plan.",
    ],
  },
  {
    path: "/fiber-vs-cable-vs-5g-home-internet/",
    title: "Fiber vs Cable vs 5G Home Internet: Which Should You Choose?",
    excerpt:
      "Compare download, upload and latency across fiber, cable and 5G home internet, then test the plan that is available at your address.",
    category: "Guides",
    published: "2026-11-25",
    tldr: [
      "Start with full fiber if the price is close and the plan gives you better uploads or latency; cable can be better value if it meets your needs for less.",
      "For 5G home internet, check reception at the gateway and test during your household’s busy hours.",
      "Compare actual plan terms and download and upload rates, not just the connection technology.",
    ],
  },
  {
    path: "/internet-speed-for-working-from-home/",
    title: "Internet Speed for Working from Home: Calls and More",
    excerpt:
      "Teams bandwidth requirements, household upload budgets for simultaneous calls, VPN routing and practical home-office checks.",
    category: "Guides",
    published: "2026-11-11",
    tldr: [
      "Microsoft recommends 4 Mbps download and 2.5 Mbps upload per endpoint for a Teams video meeting.",
      "Our calculator starts at 25 Mbps down and 5 Mbps up for one HD call, with 25% headroom and a planning floor.",
      "Count simultaneous calls and transfers, and ask IT about corporate VPN routing before changing managed settings.",
      "Guess the Speed tests to a nearby Cloudflare server, not to your meeting service or employer.",
    ],
  },
  {
    path: "/2-4-ghz-vs-5-ghz-wifi/",
    title: "2.4 GHz vs 5 GHz Wi-Fi: Which Band Should You Use?",
    excerpt:
      "Which Wi-Fi band is faster, which reaches further, where 6 GHz and Wi-Fi 7 fit, which devices belong on each band and how to test them at home.",
    category: "Guides",
    published: "2026-11-04",
    tldr: [
      "Use 5 GHz for streaming, gaming and video calls; keep 2.4 GHz for far rooms and devices that only support it.",
      "Microsoft says 5 GHz generally gives faster throughput but does not go through walls as well as 2.4 GHz, which is more congested by Bluetooth, microwaves and cordless phones.",
      "6 GHz (Wi-Fi 6E and Wi-Fi 7) gives the best performance close to the router, but both router and device must support it.",
      "Test each band in a few rooms with Dev mode. Guess the Speed tests to a nearby Cloudflare server, so it compares your Wi-Fi, not a game or streaming service.",
    ],
  },
  {
    path: "/internet-speed-for-4k-streaming/",
    title: "Internet Speed for 4K Streaming: How Many Mbps Do You Need?",
    excerpt:
      "How much download speed 4K needs on Netflix and YouTube, how many 4K TVs a plan can carry, how much data 4K uses and why it drops to HD.",
    category: "Guides",
    published: "2026-10-28",
    tldr: [
      "One 4K stream needs about 15 to 25 Mbps: Netflix recommends 15 Mbps, YouTube a sustained 20 Mbps and the FCC 25 Mbps.",
      "Streams add up, so plan for roughly 25 Mbps per TV that plays 4K at the same time, plus headroom for the rest of the house.",
      "Netflix says 4K uses up to 7 GB per hour, per device, which matters on plans with a data cap.",
      "When 4K drops to HD, check the service plan, every device and cable in the chain, the quality setting and the Wi-Fi at the TV. Guess the Speed tests to a nearby Cloudflare server, not to the streaming service.",
    ],
  },
  {
    path: "/why-is-my-internet-slow-when-downloading/",
    title: "Why Is My Internet Slow When Someone Is Downloading?",
    excerpt:
      "Why calls and games lag while a download runs: loaded latency and bufferbloat explained, how to test it at home and what actually fixes it.",
    category: "Guides",
    published: "2026-10-14",
    tldr: [
      "A big download or upload fills the queue, so small, time-sensitive packets wait behind it and round trip time rises even when Mbps stays the same.",
      "Loaded latency is the round trip time while your connection is busy, and bufferbloat is the common name for latency that grows as queues fill.",
      "Cloudflare says an idle to loaded latency gap approaching 100 ms or more on a wired connection likely points to the ISP.",
      "Guess the Speed does not measure loaded latency or packet loss. Try SQM, scheduled transfers, Ethernet or avoiding VPNs before upgrading a plan.",
    ],
  },
  {
    path: "/upload-vs-download-speed/",
    title: "Upload vs Download Speed: What Is the Difference?",
    excerpt:
      "What upload and download speed mean, why most plans give you far less upload, and how much upload video calls, live streams and backups need.",
    category: "Guides",
    published: "2026-10-12",
    tldr: [
      "Download speed is how fast data reaches you, and upload speed is how fast you send data out. Most homes need far more download than upload.",
      "Video calls, live streams and cloud backups lean on upload: Microsoft recommends 2.5 Mbps up for a Teams video meeting and PlayStation recommends 15 Mbps both ways for Remote Play.",
      "For live streaming, YouTube lists 17 Mbps for 1080p at 60 fps with H.264 and advises leaving about 20% of your upload unused.",
      "Guess the Speed tests your line and Wi-Fi to a nearby Cloudflare server, not to Teams, YouTube or PlayStation, so treat it as a check on your own connection.",
    ],
  },
  {
    path: "/internet-speed-for-gaming/",
    title: "How Much Internet Speed Do You Need for Gaming?",
    excerpt:
      "The Mbps and ping that online multiplayer, PlayStation Remote Play, Xbox Cloud Gaming and GeForce NOW ask for, plus real game download times.",
    category: "Guides",
    published: "2026-10-12",
    tldr: [
      "For online multiplayer, a low and steady ping matters more than raw Mbps, and 25 Mbps or more is plenty for the match itself.",
      "Streaming a game needs more: PlayStation recommends 15 Mbps for Remote Play, Xbox Cloud Gaming about 20 Mbps and GeForce NOW 25 Mbps for 1080p at 60 FPS.",
      "Download speed mostly decides how long new games and patches take to arrive.",
      "Guess the Speed pings a nearby Cloudflare server, so check the game or streaming app for your real server latency.",
    ],
  },
  {
    path: "/am-i-getting-the-speed-i-pay-for/",
    title: "Am I Getting the Internet Speed I Pay For?",
    excerpt:
      "Compare your plan with real download results, test fairly, and learn when a repeated gap is worth raising with your provider.",
    category: "Tools",
    published: "2026-10-07",
    tldr: [
      "Test on a device close to the router, ideally wired, and compare download and upload with your plan.",
      "Repeat at different times of day. One low result is not proof of a problem, but a pattern is worth investigating.",
      "Our rule of thumb for close enough is 80% of the plan's download speed. It is not a regulator standard.",
      "Wi-Fi typically delivers less than a wired connection, so test fairly before you call your provider.",
    ],
  },
  {
    path: "/what-is-a-good-internet-speed/",
    title: "What Is a Good Internet Speed in 2026?",
    excerpt:
      "Sourced download, upload and ping recommendations for streaming, calls, games and busy households, in plain English.",
    category: "Guides",
    published: "2026-10-06",
    tldr: [
      "About 100 Mbps download and 20 Mbps upload is a useful starting point for many homes, matching the FCC's 2024 fixed broadband benchmark.",
      "Lighter households can use less, while busy homes, creators and large file transfers may benefit from more.",
      "For calls, Zoom says latency of 150 ms or less and jitter of 40 ms or less are typical recommendations.",
      "Plan on about 15 to 20 Mbps per 4K stream: Netflix recommends 15 Mbps for UHD and YouTube lists 20 Mbps.",
    ],
  },
  {
    path: "/internet-speed-101/",
    title: "Internet Speed 101",
    excerpt:
      "A friendly guide to Mbps, download and upload speed, ping, Wi-Fi, and how much internet a home may need.",
    category: "Guides",
    published: "2026-10-06",
    tldr: [
      "Eight bits make one byte, so divide Mbps by 8 to estimate MB/s: 100 Mbps is about 12.5 MB/s.",
      "Bandwidth is how much data can move at once. Latency, or ping, is how long one trip takes.",
      "Download brings data to you, while upload sends it out for calls, backups and posts.",
      "Ping and jitter explain why a fast plan can still feel laggy in calls and games.",
    ],
  },
  {
    path: "/how-much-internet-speed-do-i-need/",
    title: "How Much Internet Speed Do I Need?",
    excerpt:
      "Count the streams, calls, games and downloads running at once and get a download and upload plan estimate for your home.",
    category: "Tools",
    published: "2026-10-06",
    tldr: [
      "Add up the activities that happen at the same time, then leave 25% headroom.",
      "Two 4K streams and three HD group calls use about 51.4 Mbps down and 9 Mbps up before that buffer.",
      "With headroom, the calculator rounds that home to a 100 Mbps down and 25 Mbps up plan.",
      "Every activity rate comes from the service's own published guidance.",
    ],
  },
  {
    path: "/mbps-to-mbs/",
    title: "Mbps to MB/s Converter",
    excerpt:
      "100 Mbps is 12.5 MB/s. Convert any speed and see how long a file really takes to download at full and realistic speed.",
    category: "Tools",
    published: "2026-10-06",
    tldr: [
      "Divide Mbps by 8 to get MB/s: 100 Mbps is 12.5 MB/s and 300 Mbps is 37.5 MB/s.",
      "Internet plans use megabits (Mbps), while Steam and browsers show megabytes (MB/s).",
      "The download timer shows the full line rate and a realistic 90% estimate.",
      "1 MiB is 1,048,576 bytes, about 5% more than 1 MB.",
    ],
  },
  {
    path: "/how-it-works/",
    title: "How Does the Real Speed Test Work?",
    excerpt:
      "How the browser speed test measures ping, download and upload against Cloudflare, and how each guess is scored.",
    category: "Behind the scenes",
    published: "2026-10-06",
    tldr: [
      "The test runs in your browser against Cloudflare and measures ping, jitter, download and upload.",
      "Downloads and uploads ramp through larger files, so fast connections have time to reach full speed.",
      "The final speed is the 90th percentile of timed requests longer than 10 ms.",
      "Loaded latency and packet loss are not measured, which keeps a round quick.",
    ],
  },
  {
    path: "/family-game-night-ideas/",
    title: "Family Game Night Ideas That Use Your Wi-Fi",
    excerpt:
      "Nine low-prep family games built on your home Wi-Fi: guessing rounds, room hunts, download math and paper scorecards.",
    category: "Game night",
    published: "2026-10-06",
    tldr: [
      "Nine low-prep family game night ideas built on your home Wi-Fi, a speed test and a sheet of paper.",
      "Try a room-to-room speed hunt, a 5 GB download time guess or a ping race between rooms.",
      "No board game or purchase is needed.",
      "A week-long family speed log turns it into a weekly ritual.",
    ],
  },
  {
    path: "/speed-test-game/",
    title: "The Speed Test Guessing Game",
    excerpt:
      "Turn a real Cloudflare speed test into a free family game. Guess download and upload together, then see who came closest.",
    category: "Game night",
    published: "2026-10-06",
    tldr: [
      "Everyone guesses download and upload speed, then a real speed test reveals the numbers.",
      "The closest estimates win points, and you can learn the rules in about 60 seconds.",
      "Play on one TV, or bring separate phones together with a room code.",
      "It is a real speed test, so the result is also a quick check of your connection.",
    ],
  },
  {
    path: "/internet-speed-lesson-for-kids/",
    title: "Internet Speed Lesson for Kids",
    excerpt:
      "A 30-minute classroom activity for ages 8 to 14: estimation, bits and bytes, percent error and reading real data.",
    category: "Classroom",
    published: "2026-10-06",
    tldr: [
      "A 30-minute activity for ages 8 to 14 covering estimation, bits and bytes, percent error and reading real data.",
      "One shared screen is enough. Student phones are optional where school rules allow.",
      "It includes a minute-by-minute lesson plan, percent error worked by hand and a six-question worksheet.",
      "Extensions are ready for another class period.",
    ],
  },
  {
    path: "/story/",
    title: "How a Living-Room Speed Test Became a Family Game",
    excerpt:
      "Two kids who always guess right, a dad who loses on purpose, and how a TV speed test turned into guessthespeed.com.",
    category: "Behind the scenes",
    published: "2026-10-06",
    tldr: [
      "Guess the Speed started on a lazy evening with a speed test on the TV and two kids guessing the result.",
      "The kids kept guessing right, so the ritual became a game with points.",
      "It is built by a developer dad and played by kids on guessthespeed.com.",
    ],
  },
  {
    path: "/how-to-play/",
    title: "How Do You Play Guess the Speed?",
    excerpt:
      "Rules, scoring, spot-on bonuses, ties, rounds and themes, explained in about a minute.",
    category: "Game night",
    published: "2026-10-05",
    tldr: [
      "Everyone makes a secret download and upload guess, then a real speed test reveals the numbers.",
      "Your miss is the percentage difference from the real result, averaged across download and upload.",
      "First, second and third place earn 3, 2 and 1 points.",
      "Ties, the number of rounds and themes can all be changed.",
    ],
  },
];
