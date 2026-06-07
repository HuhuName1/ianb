// Mock data — neskôr nahradí Supabase
export const siteData = {
  heroVideo: "https://www.som.com/wp-content/uploads/2026/04/Waldorf_Homepage_Banner_1080-1776372904.mp4",
  heroPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", // jej fotka
  name: "Ing. Arch. Natália Botťánková",
  quote: "Architektúra je tichý dialóg medzi priestorom, svetlom a človekom, ktorý v ňom žije.",
};

export const projects = [
  {
    id: "rodinny-dom-tatry",
    title: "Rodinný dom pod Tatrami",
    date: "2026-05-14",
    hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    excerpt: "Návrh moderného rodinného domu s dôrazom na napojenie na okolitú krajinu.",
    textTop: "Projekt vznikol s cieľom maximálne využiť výhľad na horský masív a zároveň zachovať intimitu obytných priestorov. Dispozícia je riešená tak, aby denné aktivity sledovali pohyb slnka počas dňa.",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=80",
    ],
    textBottom: "Materiálové riešenie kombinuje pohľadový betón, drevo a veľkoplošné zasklenie. Výsledkom je dom, ktorý pôsobí súčasne ako súčasť aj ako protiklad k svojmu okoliu.",
    specs: ["úžitková plocha 240 m²", "4 izby", "pozemok 1200 m²", "výška 2 podlažia", "2 parkovacie miesta"],
  },
  {
    id: "interier-byt-mesto",
    title: "Interiér mestského bytu",
    date: "2026-03-02",
    hero: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80",
    excerpt: "Kompletný redizajn interiéru s výberom materiálov a technológií.",
    textTop: "Cieľom bolo otvoriť dispozíciu a vpustiť do bytu viac svetla.",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=80",
    ],
    textBottom: "Neutrálna paleta s teplými akcentmi vytvára pokojné prostredie.",
    specs: ["plocha 95 m²", "3 izby", "rekonštrukcia 2026"],
  },
  {
    id: "vizualizacia-vila",
    title: "Vizualizácia vily pri jazere",
    date: "2026-04-15",
    hero: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80",
    excerpt: "Exteriérové a interiérové vizualizácie luxusnej vily.",
    textTop: "Vizualizácie slúžili na prezentáciu konceptu investorovi.",
    gallery: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80"],
    textBottom: "Dôraz na realistické svetlo a materiály.",
    specs: ["plocha 320 m²", "pozemok pri jazere", "5 izieb"],
  },
  {
    id: "dispozicia-kancelarie",
    title: "Dispozičné riešenie kancelárií",
    date: "2026-02-10",
    hero: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=80",
    excerpt: "Návrh dispozície open-space kancelárií.",
    textTop: "Flexibilný priestor pre 40 zamestnancov.",
    gallery: ["https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1600&q=80"],
    textBottom: "Akustické riešenie a zóny pre sústredenú prácu.",
    specs: ["plocha 450 m²", "40 pracovných miest", "3 meeting roomy"],
  },
  {
    id: "rekonstrukcia-podkrovie",
    title: "Rekonštrukcia podkrovia",
    date: "2026-01-20",
    hero: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80",
    excerpt: "Premena nevyužitého podkrovia na obytný priestor.",
    textTop: "Maximálne využitie šikmín a svetlíkov.",
    gallery: ["https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1600&q=80"],
    textBottom: "Vstavaný nábytok na mieru.",
    specs: ["plocha 70 m²", "2 izby", "5 strešných okien"],
  },
];

export const interestOptions = [
  "Návrh dispozičného riešenia",
  "Vizualizácie exteriéru a interiéru",
  "Výber materiálov a technológií",
];
