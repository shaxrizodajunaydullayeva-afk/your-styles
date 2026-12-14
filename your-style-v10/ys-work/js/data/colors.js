/* data/colors.js — Ranglar psixologiyasi (o'quv kontenti, inglizcha).
   Eslatma: rangning ta'siri odamdan odamga va madaniyatdan madaniyatga o'zgaradi — bular umumiy tendensiyalar. */
(window.YS = window.YS || {}).colors = [
  { id: "white", name: "White & Cream", hex: "#f1e7d6", mood: "Clean, open, fresh",
    effect: "Reflects light and makes spaces feel larger and calmer. Pure white can feel cold; cream and warm white are softer.",
    rooms: "Small rooms, kitchens, bathrooms, ceilings", pairs: ["#c9b79c", "#8a6a4f", "#6f7d62"],
    tip: "Choose a warm white if the room gets little daylight." },
  { id: "beige", name: "Beige & Sand", hex: "#c9b79c", mood: "Calm, warm, elegant",
    effect: "A versatile base that feels welcoming and rarely goes out of style. It works well as a background for wood and natural textures.",
    rooms: "Living rooms, bedrooms, hallways", pairs: ["#f1e7d6", "#8a6a4f", "#2b2623"],
    tip: "Layer several beige tones so the room does not look flat." },
  { id: "grey", name: "Soft Grey", hex: "#8d8880", mood: "Neutral, composed, modern",
    effect: "Gives a quiet, modern background. Cooler greys can feel formal or cold, warmer greys (greige) feel gentler.",
    rooms: "Offices, living rooms, bathrooms", pairs: ["#f1e7d6", "#2f6f7a", "#d28b3c"],
    tip: "Add warm wood and soft lighting to keep grey from feeling cold." },
  { id: "charcoal", name: "Charcoal & Black", hex: "#2b2623", mood: "Dramatic, sophisticated, cozy",
    effect: "Adds depth and drama. In small amounts it sharpens details; on walls it can make a room feel intimate and enclosed.",
    rooms: "Media rooms, libraries, accents everywhere", pairs: ["#c9b79c", "#d8a878", "#f1e7d6"],
    tip: "Use black in thin details such as frames and lamp bases for contrast." },
  { id: "brown", name: "Brown & Wood Tones", hex: "#8a6a4f", mood: "Grounded, secure, natural",
    effect: "Connects a room to nature and creates a feeling of stability. Often appears through wood, leather and earth tones.",
    rooms: "Living rooms, studies, dining rooms", pairs: ["#f1e7d6", "#6f7d62", "#d28b3c"],
    tip: "Mix light and dark wood tones to avoid a heavy look." },
  { id: "green", name: "Green & Sage", hex: "#6f7d62", mood: "Fresh, balanced, restful",
    effect: "Often associated with nature and renewal. Soft sage tones support relaxation, deep greens feel rich and protective.",
    rooms: "Bedrooms, kitchens, home offices", pairs: ["#f1e7d6", "#8a6a4f", "#c9b79c"],
    tip: "Add real plants so the color feels alive, not only painted." },
  { id: "blue", name: "Blue & Teal", hex: "#2f6f7a", mood: "Calm, focused, cool",
    effect: "Tends to feel calm and orderly. Lighter blues feel airy, deep blues and teals feel rich and serious.",
    rooms: "Bedrooms, bathrooms, studies", pairs: ["#f1e7d6", "#d28b3c", "#c9b79c"],
    tip: "Balance cooler blues with warm lighting or wood." },
  { id: "yellow", name: "Soft Yellow", hex: "#e3c27a", mood: "Cheerful, sunny, optimistic",
    effect: "Brings light and energy. Bright yellow can be tiring in large amounts, while buttery or mustard tones feel welcoming.",
    rooms: "Kitchens, hallways, breakfast areas", pairs: ["#6f7d62", "#f1e7d6", "#2f6f7a"],
    tip: "Try yellow in a single wall, a chair or accessories." },
  { id: "terracotta", name: "Terracotta & Amber", hex: "#d28b3c", mood: "Warm, social, energetic",
    effect: "Earthy warm tones encourage conversation and feel inviting. Stronger reds are stimulating and best used sparingly.",
    rooms: "Dining rooms, living rooms, entrances", pairs: ["#f1e7d6", "#6f7d62", "#2b2623"],
    tip: "Terracotta pots, cushions and ceramics are an easy way to try it." },
  { id: "purple", name: "Deep Purple & Plum", hex: "#4b2a5c", mood: "Royal, creative, mysterious",
    effect: "Historically linked with royalty and luxury. Deep plum and aubergine feel rich and dramatic, while lighter lilac feels softer and calmer.",
    rooms: "Bedrooms, lounges, dressing rooms, accent walls", pairs: ["#b9985a", "#1b1020", "#efe3cc"],
    tip: "Use deep purple with gold or brass and warm lighting for a royal mood." },
  { id: "gold", name: "Antique Gold & Brass", hex: "#b9985a", mood: "Rich, confident, celebratory",
    effect: "Metallic gold and brass add warmth and a sense of status. Used in small doses, they make dark colors glow.",
    rooms: "Lighting, frames, hardware, dining rooms", pairs: ["#4b2a5c", "#2b2623", "#f1e7d6"],
    tip: "Choose brushed or antique finishes, they look more refined than very shiny gold." },
  { id: "blush", name: "Blush & Dusty Rose", hex: "#d9b3a5", mood: "Gentle, soft, comforting",
    effect: "A muted pink feels gentle and reassuring without being childish when combined with grown-up neutrals.",
    rooms: "Bedrooms, dressing rooms, nurseries", pairs: ["#6f7d62", "#c9b79c", "#2b2623"],
    tip: "Pair with olive, brass or charcoal to keep it sophisticated." }
];

(window.YS).palettes = [
  { name: "Warm Neutral", note: "Calm and welcoming. Ideal for living rooms and bedrooms.", colors: ["#f1e7d6", "#c9b79c", "#8a6a4f", "#2b2623"] },
  { name: "Soft Nature", note: "Fresh and restful, with natural green and wood.", colors: ["#f1e7d6", "#6f7d62", "#c9b79c", "#8a6a4f"] },
  { name: "Royal Evening", note: "Deep purple, black and gold for rooms with presence and power.", colors: ["#1b1020", "#4b2a5c", "#b9985a", "#efe3cc"] },
  { name: "Moody Evening", note: "Deep and dramatic for rooms used mostly after dark.", colors: ["#2b2623", "#2f6f7a", "#d8a878", "#f1e7d6"] }
];

(window.YS).colorTips = [
  { t: "The 60-30-10 idea", d: "Use a main color for around 60 percent of the room, a secondary color for 30 percent and an accent for 10 percent. It keeps palettes balanced." },
  { t: "Test in your own light", d: "Paint a large sample and look at it in the morning, afternoon and evening. Daylight direction changes how a color looks." },
  { t: "Start with the mood", d: "Decide whether the room should feel calm, energetic, cozy or fresh, then choose colors that support that feeling." },
  { t: "Use undertones", d: "Check whether neutrals lean warm (yellow, red) or cool (blue, green). Matching undertones makes a palette look intentional." },
  { t: "Repeat colors", d: "Repeat each color in at least two places in the room, so the palette feels connected." }
];
