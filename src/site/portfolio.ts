import data from "@/data/projects.json";

export interface CardImage {
  src: string;
  alt: string;
}

export interface Card {
  name: string;
  url: string;
  desc: string;
  tag: string | null;
  badges: string[];
  image: CardImage | null;
}

// The shape site-gen writes; scripts/fetch-projects.mjs checks it before every build.
export interface Portfolio {
  owner: string;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  featured: Card[];
  home_assistant: Card[];
  more: Card[];
  built: string;
}

export const portfolio: Portfolio = data;

const allCards = [...portfolio.featured, ...portfolio.home_assistant, ...portfolio.more];

// A featured card names its kind in `tag` rather than `badges`, so both count.
function countKind(kind: string) {
  return allCards.filter((card) => card.badges.includes(kind) || card.tag === kind).length;
}

export const stats = [
  { label: "Home Assistant integrations", value: countKind("Integration") },
  { label: "Home Assistant add-ons", value: countKind("Add-on") },
  { label: "public projects", value: allCards.length },
];

export function imageUrl(image: CardImage) {
  return `${import.meta.env.BASE_URL}${image.src}`;
}
