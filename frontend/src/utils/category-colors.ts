const KNOWN_CATEGORIES: Record<string, string> = {
  "enigma do medo": "#ff3333",
  "o segredo na floresta": "#ffaa00",
  "o segredo na ilha": "#ffeb3b",
  "ordem paranormal: calamidade": "#c6ff00",
  "ordem paranormal: desconjuração": "#00ff9d",
  "ordem paranormal: iniciação": "#00e5ff",
  "ordem paranormal: natal macabro": "#0088ff",
  "ordem paranormal: quarentena": "#651fff",
  "ordem paranormal rpg": "#d500f9",
  "sinais do outro lado": "#f50057",
};

const FALLBACK_COLORS = [
  "#ff3333", "#ffaa00", "#ffeb3b", "#c6ff00", "#00ff9d",
  "#00e5ff", "#0088ff", "#651fff", "#d500f9", "#f50057",
];

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function stripCategoryPrefix(category: string): string {
  const prefix = "categoria:";
  if (category.toLowerCase().startsWith(prefix)) {
    return category.substring(prefix.length).trim();
  }
  return category;
}

export function getCategoryColor(category: string): string {
  const clean = stripCategoryPrefix(category).toLowerCase();
  return KNOWN_CATEGORIES[clean] ?? FALLBACK_COLORS[hash(clean) % FALLBACK_COLORS.length];
}
