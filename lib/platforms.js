export const PLATFORMS = [
  { slug: "youtube", name: "YouTube", label: "YouTube Shorts & videos", domains: ["youtube.com", "youtu.be"] },
  { slug: "instagram", name: "Instagram", label: "Instagram Reels & posts", domains: ["instagram.com"] },
  { slug: "tiktok", name: "TikTok", label: "TikTok videos", domains: ["tiktok.com"] },
  { slug: "snapchat", name: "Snapchat", label: "Snapchat Spotlight", domains: ["snapchat.com"] },
  { slug: "facebook", name: "Facebook", label: "Facebook videos & reels", domains: ["facebook.com", "fb.watch"] },
  { slug: "twitter", name: "X", label: "X (Twitter) videos", domains: ["twitter.com", "x.com"] },
  { slug: "pinterest", name: "Pinterest", label: "Pinterest videos", domains: ["pinterest.com", "pin.it"] },
  { slug: "reddit", name: "Reddit", label: "Reddit videos", domains: ["reddit.com", "redd.it"] },
];

export function detectPlatform(input) {
  try {
    const u = new URL(input.trim());
    if (!["http:", "https:"].includes(u.protocol)) return null;
    const host = u.hostname.toLowerCase();
    return PLATFORMS.find((p) => p.domains.some((d) => host === d || host.endsWith("." + d))) || null;
  } catch {
    return null;
  }
}
