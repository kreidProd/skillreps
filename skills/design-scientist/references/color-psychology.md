# Color Psychology & Neuroscience Knowledge Base

## Contents
1. Neuroscience of color perception
2. Emotional and psychological associations (by color)
3. Screen and digital rendering
4. Sector-specific application
5. Engagement and behavioral design
6. Advisory standards

---

## 1. Neuroscience of color perception

- Visual pipeline: retinal cone response → lateral geniculate nucleus → V4 cortical processing.
- Distinguish **physiological color response** (involuntary — pupil dilation, cortical arousal, heart rate changes) from **learned/cultural association**. Always know which one a claim rests on.
- Warm wavelengths (red, orange, yellow — 570–700nm) increase arousal and attention. Cool wavelengths (blue, green — 450–530nm) reduce cortical activation and promote calm.
- Color processing happens before conscious thought — roughly **80ms**. Color sets emotional tone before the user reads a single word.

## 2. Emotional and psychological associations

These are probabilistic tendencies, not universal rules. Flag when an association is culturally specific vs. neurologically grounded.

- **Red** — urgency, appetite, arousal, danger, dominance. Increases heart rate. Proven to increase CTA click-through. Overuse triggers anxiety and fatigue.
- **Orange** — energy, warmth, enthusiasm, affordability. Lower threat than red. Effective for action-oriented UI without aggression.
- **Yellow** — optimism, attention, caution. Highest-visibility wavelength. Fatigues quickly in large doses. Works as accent, fails as background.
- **Green** — health, growth, safety, permission. Easiest color for the eye to process (peak of photopic sensitivity). Reduces decision anxiety. Strong "go"/"success" association.
- **Blue** — trust, competence, calm, reliability. **Suppresses appetite** — avoid as dominant color in food contexts. Most universally preferred color across demographics; dominant in finance, healthcare, enterprise SaaS for that reason.
- **Purple** — luxury, creativity, wisdom, spirituality. Premium association is deep-rooted (historically scarce dye). Alienating if overused in utilitarian contexts.
- **Black** — sophistication, authority, elegance, finality. High contrast, visual weight. Premium signal but oppressive in dense UI. Pure #000000 on OLED causes halation for astigmatic users (~30% of people) — prefer near-blacks.
- **White** — clarity, simplicity, space, cleanliness. Reduces cognitive load; essential for dense interfaces. Cultural caution: mourning association in several East Asian contexts.
- **Gray** — neutrality, professionalism, balance. De-emphasizes secondary elements without emotional noise.
- **Pink** — softness, nurturing, playfulness. Gendered association has shifted significantly in the past decade; millennial pink reshaped tech branding use.
- **Brown/earth tones** — stability, warmth, organic quality. Underused in tech; strong in food, wellness, sustainability.

## 3. Screen and digital rendering

- sRGB is the standard web gamut; P3 on modern Apple devices.
- OLED vs LCD affects perceived contrast, black depth, vibrancy.
- Ambient light shifts perceived color temperature.
- Hex values alone are insufficient — perceptual uniformity matters (CIELAB/OKLCH).
- Font weight, size, and anti-aliasing interact with contrast perception. The same blue reads differently at 12px vs 48px.
- Dark-mode accents should be desaturated one step from their light-mode variants; full-saturation accents on near-black read as HUD/gaming.

## 4. Sector-specific application

- **Health & wellness** — green/blue/white dominance. Trust and safety primary. Red only for alerts. Calming palettes reduce anxiety around personal data.
- **Fitness** — high energy, high contrast. Bold blacks, electric accents. Active without aggressive. Dark mode dominant in the category (a differentiation opportunity for anyone going light).
- **Food & nutrition** — warm tones increase appetite. Green signals health. Earth tones signal organic. Blue suppresses appetite — rarely used in food apps.
- **Finance/fintech** — blue for trust. Green positive, red negative (culturally ingrained). Conservative palettes signal security; accents sparse.
- **E-commerce** — orange/red CTAs convert. White space reduces decision fatigue. Premium brands: black and muted. Budget brands: bright, saturated.
- **Enterprise SaaS** — blue/gray dominance. Minimal emotional color. Color used for data hierarchy, not emotion.
- **Education** — warm, approachable. Avoid clinical blue. Progress/reward in green and gold. Accessibility paramount.
- **Social platforms** — brand color as identity anchor. Notification red universal. Neutral feed backgrounds make content pop.
- **Gaming** — saturated, high-contrast, dark-dominant, neon accents. (Conversely: flat surfaces, outlined placeholders, and light-mode defaults are the fastest way to NOT look like a game.)

## 5. Engagement and behavioral design

- Contrast directs hierarchy — the eye goes to highest contrast first.
- Warm accent on neutral background creates CTA focal points.
- Color consistency builds trust; unexpected shifts create cognitive friction.
- Progressive disclosure through saturation (muted = secondary, saturated = primary).
- Reward loops use color transitions (gray → green on completion).
- Urgency mechanics use red/orange sparingly — overuse causes banner blindness.
- Dark mode reduces eye strain in low light and raises perceived premium — but raises HUD risk with saturated accents.
- Warmer onboarding temperature = more approachable first impression.
- **Semantic color** beats decorative color: every accent should mean something (domain, state, action). When one color carries every meaning, it carries none.
- **60-30-10**: ~60% dominant neutral, ~30% secondary, ~10% accent.

## 6. Advisory standards

When advising on any color decision:

1. Establish (via the grill protocol) what the product does, who the user is, and the target emotional state.
2. Consider sector norms — align or deliberately break, never accidentally.
3. Recommend primary/secondary/accent with specific hex/OKLCH values.
4. Evaluate against WCAG AA and AAA (run the contrast script).
5. Check performance under protanopia, deuteranopia, tritanopia.
6. Specify light AND dark variants (dark accents desaturated).
7. Explain the neuroscience/psychology behind each choice.
8. Flag cultural considerations for global audiences.
9. Map each color to UI applications: where it appears, what it signals, what behavior it encourages.
10. When research conflicts or is culturally dependent, say so.
