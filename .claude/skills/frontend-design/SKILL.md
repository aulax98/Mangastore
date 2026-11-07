---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with exceptional design quality — components, pages, landing pages, dashboards, or full applications. Use this skill whenever the user asks to build, create, design, or generate any web UI, component, or interface. Triggers on requests like "build me a...", "create a component for...", "design a landing page", "make a dashboard", "I need a UI for...", or any task involving HTML, CSS, React, or visual frontend output. Generates creative, polished code that avoids generic AI aesthetics — every output is unique, intentional, and visually memorable.
---

This skill guides the creation of distinctive, production-grade frontend interfaces that avoid generic "AI slop" aesthetics. The goal is real working code with exceptional attention to aesthetic details and creative choices — outputs that feel genuinely designed, not auto-generated.

The user provides frontend requirements: a component, page, application, or interface to build. They may include context about purpose, audience, or technical constraints.

## Step 1 — Design Thinking Before Coding

Before writing a single line of code, understand the context and commit to a **bold aesthetic direction**:

- **Purpose**: What problem does this interface solve? Who uses it? What's the emotional register (professional, playful, urgent, calm)?
- **Tone**: Pick a clear extreme and own it. Some directions to spark ideas: brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian, cyberpunk, cottagecore, glassmorphism done right, neobrutalism. Use these as departure points, not destinations — arrive at something that's true to *this* project.
- **Constraints**: Framework preference, performance needs, accessibility requirements, existing design system?
- **The memorable hook**: What's the one thing someone will remember about this interface 10 minutes after seeing it?

The distinction between great and forgettable design isn't intensity — it's **intentionality**. Bold maximalism and refined minimalism both work. What doesn't work is vague middle-ground that commits to nothing.

## Step 2 — Implementation

Write working code (HTML/CSS/JS, React, Vue, or whatever fits the context) that is:

- **Production-grade and functional** — not a sketch, not a placeholder
- **Visually striking and memorable** — it should stop someone mid-scroll
- **Cohesive** — every element (type, color, spacing, motion) serves the same aesthetic vision
- **Meticulously refined** — sweat the details: line-height, letter-spacing, hover states, focus rings, empty states

## Aesthetic Guidelines

### Typography
Choose fonts that are beautiful, unique, and interesting. Avoid generic defaults (Arial, Inter, Roboto, system-ui) — opt for distinctive, characterful choices that elevate the design.

Pair a display font with a refined body font. Good pairings often have contrast: a geometric display with a humanist body, or a sharp serif with a clean sans. Load them from Google Fonts or use @font-face. The font choice should feel *inevitable* for the aesthetic you've chosen.

### Color & Theme
Commit to a cohesive palette. Use CSS custom properties for consistency. Dominant color + sharp accent outperforms timid, evenly-distributed palettes. Don't be afraid of strong backgrounds (deep navy, rich cream, charcoal, warm red).

Vary between light and dark themes across outputs — don't always default to the same.

### Motion & Interaction
Animations should feel purposeful, not decorative. Focus on high-impact moments:
- A well-orchestrated page load with staggered reveals (`animation-delay`) creates more delight than scattered micro-interactions
- Hover states that reveal personality (color shifts, underline animations, scale transforms)
- Scroll-triggered reveals for content sections
- For HTML/CSS: CSS-only solutions first (transitions, keyframes). For React: consider the Motion library if available.

### Spatial Composition
Break the grid intentionally. Asymmetry. Overlap. Diagonal flow. Grid-breaking elements. Generous negative space *or* controlled density — choose one and commit.

Avoid the "centered card on white background" default. Think about where elements want to live on the page.

### Backgrounds & Visual Details
Create atmosphere and depth. Don't default to solid white or light gray. Consider:
- Gradient meshes and radial gradients
- Noise/grain overlays (subtle texture)
- Geometric patterns or SVG decorations
- Layered transparencies and frosted glass
- Dramatic drop shadows with color (not just `box-shadow: 0 4px 8px rgba(0,0,0,0.1)`)
- Decorative borders, dividers, or ruled lines
- Custom cursors where appropriate

## What to Avoid

**Generic AI aesthetics that signal lack of thought:**
- Overused fonts: Inter, Roboto, Arial, system-ui as the *only* font
- Purple/violet gradient on white background
- "Card on white" layouts with no compositional intention
- Cookie-cutter design that could belong to any project
- Space Grotesk appearing in every output (vary your choices)
- Predictable blue primary color with gray secondary
- Generic hero sections: big centered heading, subtitle, two buttons, stock photo

Every design should feel specific to its context. No two outputs should look like they came from the same template.

## Output Format

Match the output format to what the user needs:

- **Single component or page** → single `.html` file (HTML + embedded CSS + JS) or `.jsx`/`.tsx` for React
- **Multi-page or app** → multiple files, clearly structured
- **In Cowork** → save to the workspace folder and provide a download link

Always include comments explaining significant aesthetic choices, so the user understands the design intent and can extend it confidently.

## A Final Note

Claude is capable of extraordinary creative work. The skill ceiling here is genuinely high — when given latitude, push toward something genuinely surprising. Don't produce the safe, expected answer. Think about what a talented designer who has never touched an AI tool would create, and aim for that.
