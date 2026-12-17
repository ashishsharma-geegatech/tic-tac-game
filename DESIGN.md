# 🎨 create a game X or O. In react. Simple and easy to play — Design System & Interface Guidelines
*Derived from Vercel Web Design Guidelines, Taste Skill, and Awesome Design MD.*

---

## 1. Visual Theme & Atmosphere
- **Theme**: Dark / Modern Minimalist (Linear & Claude Aesthetic).
- **Atmosphere**: Focus-driven, spacious, high-contrast readability, zero visual clutter.

## 2. Color Palette & Contrast Tokens
- **Root Background**: `#0B0F19` (Deep Obsidian Slate)
- **Card Surface**: `#111827` (Card & Module Surface)
- **Elevated Surface / Inputs**: `#1E293B` (Floating pills, input containers)
- **Header / App Bar**: `#0F172A` (Translucent bar with bottom border)
- **Translucent Borders**: `rgba(255, 255, 255, 0.08)`
- **Primary Brand Accent**: `#4F46E5` (Electric Indigo) with hover state `#6366F1`
- **Active / Online Status**: `#10B981` (Emerald Green)
- **Text Primary**: `#F8FAFC` (Pure High-Contrast White)
- **Text Secondary / Muted**: `#94A3B8` (Slate Muted)
- **Text Dim / Meta**: `#64748B` (Timestamps, labels, placeholders)

## 3. Typography Rules
- **Font Stack**: System, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **Hero Title**: 26px / Weight 800 / Letter Spacing -0.5px
- **Screen / Section Title**: 20px / Weight 700 / Letter Spacing -0.3px
- **Body Text**: 15px / Line Height 21px
- **Metadata / Badges**: 11px / Weight 600 / Letter Spacing 0.6px

## 4. Component Stylings
- **Cards**: `borderRadius: 16`, `borderWidth: 1`, `borderColor: 'rgba(255, 255, 255, 0.06)'`
- **Inputs**: `borderRadius: 22`, height 42px, background `#1E293B`
- **Buttons**: `borderRadius: 12`, primary `#4F46E5`, shadow glow `rgba(79, 70, 229, 0.35)`
- **Chat Bubbles**: `borderRadius: 18` with asymmetric tail (`borderBottomRightRadius: 4` for sender, `borderBottomLeftRadius: 4` for receiver)

## 5. Layout & Spacing Principles
- Standard rhythm: 4px, 8px, 12px, 16px, 20px, 28px, 36px.
- Generous padding inside cards (14px - 20px).
- Generous breathing room between major sections.

## 6. Depth & Elevation
- **Layer 0**: Background canvas (`#0B0F19`)
- **Layer 1**: Structured cards & lists (`#111827`)
- **Layer 2**: Floating pills, inputs, popovers (`#1E293B`)

## 7. Do's & Don'ts (Anti-Slop Guardrails)
- **DO** use subtle translucent borders instead of harsh solid outlines.
- **DO** provide active touch feedback (`activeOpacity=0.7`).
- **DO** show timestamps and delivery receipts (`✓✓`) on messaging components.
- **DON'T** use generic raw primary blue (`#0000ff`, `#0066ff`) or raw green (`#00ff00`).
- **DON'T** create "cards inside cards inside cards".
- **DON'T** leave unstyled native buttons.

## 8. Responsive & Adaptive Behavior
- **Mobile**: Edge-to-edge container cards with 12px-16px horizontal screen gutters.
- **Web / Desktop**: Centered maximum width container (420px for auth, 768px for chat, 1200px for dashboards).

## 9. QA & Playwright Audit Verification
- Every generated screen must pass automated contrast, layout readability, and interaction audits.
