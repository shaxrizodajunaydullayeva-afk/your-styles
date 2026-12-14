/* data/gallery.js — Ilhom galereyasi (24 ta interyer).
   px = Pexels rasm raqami. style = kategoriya kaliti. trending = bosh sahifadagi "Trending" bo'limi uchun.
   KEYINROQ: bu massiv Supabase'dagi "gallery_items" jadvali bilan almashtiriladi (maydon nomlari shunga mos). */
(window.YS = window.YS || {}).gallery = [
  /* ===== ROYAL / DARK LUXURY ===== */
  { id: "royal-velvet-lounge", px: 30666576, style: "royal", room: "living", featured: true, trending: true, title: "Dark Velvet Lounge", desc: "Deep, dark tones and a plush velvet sofa create an intimate, powerful atmosphere. Warm accent light keeps the drama from feeling heavy." },
  { id: "royal-purple-bedroom", px: 31728400, style: "royal", room: "bedroom", trending: true, title: "Purple-Lit Royal Bedroom", desc: "Soft purple light over dark furnishings turns a bedroom into a private suite. Rich colors work best when textures stay calm and layered." },
  { id: "dark-palace-chandeliers", px: 17028566, style: "royal", room: "space", featured: true, title: "Dark Palace Hall", desc: "Towering ceilings, ornate details and glittering chandeliers show how scale and light create a sense of power." },
  { id: "palace-dining-room", px: 32863722, style: "royal", room: "dining", title: "Palace Dining Room", desc: "A long table, crystal chandeliers and formal symmetry. A reminder that grand dining rooms are built around light and proportion." },
  { id: "grand-staircase-crystal", px: 30803381, style: "royal", room: "space", title: "Grand Staircase and Crystal Chandelier", desc: "A sweeping staircase beneath a crystal chandelier makes the entrance the most memorable room of the house." },
  { id: "black-accent-wall-lounge", px: 38975400, style: "royal", room: "living", title: "Black Accent Wall Lounge", desc: "A single black wall adds depth and confidence. Pair it with warm metals and soft textiles to keep the room inviting." },
  { id: "grand-hall-chandeliers", px: 29927890, style: "royal", room: "space", title: "Grand Hall with Crystal Chandeliers", desc: "Repeated chandeliers create rhythm along a long hall. Formal, ceremonial and unmistakably royal." },

  { id: "warm-modern-lounge", px: 29149090, style: "modern", room: "living", featured: true, trending: true, title: "Warm Modern Lounge", desc: "A beige sofa, soft textures and clean lines create a calm, welcoming living room. Wood accents keep the modern shape from feeling cold." },
  { id: "sunlit-modern-sofa", px: 34558078, style: "modern", room: "living", title: "Sunlit Sofa Corner", desc: "Generous daylight and a low, wide sofa make this corner the natural place to settle in. A neutral base lets one or two accents stand out." },
  { id: "spacious-modern-living", px: 7533755, style: "modern", room: "living", title: "Spacious Open Living Room", desc: "Open floor space and a restrained palette let the furniture breathe. The layout shows how empty areas can be a design choice, not a gap." },

  { id: "white-room-calm", px: 7587368, style: "minimalist", room: "space", featured: true, title: "The Quiet White Room", desc: "Almost nothing, and that is the point. Pale walls, simple geometry and soft light turn the room itself into the main decoration." },
  { id: "minimal-white-bedroom", px: 39338471, style: "minimalist", room: "bedroom", trending: true, title: "Minimal White Bedroom", desc: "A bedroom built around rest: a low bed, pale linens and no visual noise. Texture does the work that color usually would." },
  { id: "minimalist-kitchen", px: 8146334, style: "minimalist", room: "kitchen", title: "Minimalist Kitchen", desc: "Flat fronts, hidden handles and clear counters keep the kitchen calm even when it is in use." },

  { id: "scandi-living-light", px: 9565782, style: "scandinavian", room: "living", featured: true, title: "Scandinavian Living Room", desc: "Light walls, pale wood and soft textiles make a room that feels bright even on a grey day." },
  { id: "scandi-dining-room", px: 29559675, style: "scandinavian", room: "dining", trending: true, title: "Elegant Scandinavian Dining", desc: "A simple wooden table, light chairs and a single statement lamp. Everyday dining that still feels a little special." },
  { id: "scandi-cozy-setup", px: 41387393, style: "scandinavian", room: "living", title: "Cozy Nordic Setup", desc: "Layers of wool, linen and wood show how Scandinavian rooms stay warm without adding color." },

  { id: "marble-luxury-living", px: 33685850, style: "luxury", room: "living", featured: true, trending: true, title: "Marble Accent Living Room", desc: "Polished stone and warm metal details give this room a quiet kind of luxury, confident rather than loud." },
  { id: "marble-feature-wall", px: 36601407, style: "luxury", room: "living", title: "Marble Feature Wall", desc: "One bold surface does the talking. A veined marble wall becomes the artwork, so the furniture can stay simple." },
  { id: "marble-bathroom", px: 28479469, style: "luxury", room: "bathroom", title: "White Marble Bathroom", desc: "Large-format stone, clean fixtures and soft light turn an everyday bathroom into a private spa." },

  { id: "fireplace-classic-room", px: 29021436, style: "classic", room: "living", featured: true, title: "Classic Room with Fireplace", desc: "A fireplace as the focal point, symmetrical furniture and tall windows. A timeless way to arrange a formal room." },
  { id: "vintage-chandelier-lounge", px: 39337565, style: "classic", room: "living", title: "Vintage Chandelier Lounge", desc: "A chandelier and traditional furniture bring height and drama. Layered, warm lighting is the key to the mood." },
  { id: "classic-furniture-room", px: 6987730, style: "classic", room: "living", title: "Traditional Furniture, Modern Calm", desc: "Classic shapes in a restrained setting. Proof that traditional pieces work well with a lighter palette." },

  { id: "japandi-wood-calm", px: 8251293, style: "japandi", room: "living", featured: true, title: "Japandi Wood and Calm", desc: "Low, simple wooden furniture and a muted palette. Japandi balances Japanese restraint with Scandinavian warmth." },
  { id: "japandi-vase-detail", px: 8251592, style: "japandi", room: "space", trending: true, title: "Japandi Vase Detail", desc: "A single vase and one soft artwork. In Japandi rooms, a small detail is given room to matter." },
  { id: "japandi-dining-chairs", px: 7401883, style: "japandi", room: "dining", title: "Light Dining Table and Wooden Chairs", desc: "Pale tables and simple wooden chairs, a calm setup for everyday meals and slow evenings." },

  { id: "loft-hammock-space", px: 29252604, style: "industrial", room: "space", featured: true, title: "Industrial Loft with Hammock", desc: "High ceilings, raw surfaces and a playful hammock show that industrial design can be relaxed, not only rough." },
  { id: "industrial-loft-interior", px: 30956887, style: "industrial", room: "dining", title: "Industrial Loft Interior", desc: "Exposed structure, dark metal and warm bulbs. The mix of rough and cozy is what makes industrial spaces feel alive." },

  { id: "boho-wicker-decor", px: 30947443, style: "bohemian", room: "space", featured: true, title: "Bohemian Wicker Decor", desc: "Baskets, woven shapes and natural fibers bring an easy, collected feel." },
  { id: "boho-rattan-furniture", px: 30947452, style: "bohemian", room: "space", trending: true, title: "Rattan Furniture Corner", desc: "Rattan and cane add lightness and texture. A simple way to make a room feel relaxed and lived in." },
  { id: "boho-wicker-display", px: 30947455, style: "bohemian", room: "space", title: "Wicker and Rattan Display", desc: "A shelf of woven pieces shows how repeating one material can make a varied collection look intentional." },
  { id: "boho-cafe-interior", px: 36931203, style: "bohemian", room: "space", title: "Bohemian Cafe Interior", desc: "Plants, natural fibers and mismatched seating. A good model for bringing a bohemian mood into a home café corner." }
];
