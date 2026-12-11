# AI Ready demo video: revision brief

**For:** Design intern
**Reference video:** `AI-Ready_a-normal-day_demo_V16_65s_1920x1080.mp4`
**Reference source:** `index.html` (open in a browser to inspect layout, colours and copy), `assets/` (logo files)

This brief describes how to rebuild your "A normal day with AI Ready" demo so it matches the reference video. The reference was built from the review feedback on your first version. Please match the **copy, structure, pacing and level of realism**. You can use your own tools and craft to get there. Where the reference and this brief disagree, the brief's copy is the final copy.

---

## 1. What this video is for

An **internal proposal** for the "AI Ready" campaign. We are launching an MCP server that connects FocusEconomics Consensus Forecast data to AI assistants (Claude and ChatGPT). The video needs to show a non-expert viewer, within seconds:

1. **What it is:** the Consensus Forecast, now usable in Claude and ChatGPT.
2. **Why the Consensus:** it is the **average of 1,200+ expert forecasts**, so one wrong forecast is balanced by many others. This is the core benefit. It is more than "reliable".
3. **Why it matters for their work:** budgets, briefings, scenarios and reports all start with a forecast of the economy.
4. **How they would use it:** connect once, ask, and rerun whenever a new survey is published.

Many viewers are **not native English speakers**. Every on-screen line must be plain, literal English.

## 2. What changed from your first version

| Your version | Now |
|---|---|
| Headline "Build with the consensus" and "One source, many builds" were unclear | Opens with the benefit: "Your AI, now with the forecasts of 1,200+ economists" |
| Value and benefit arrived late (about 40 seconds in) | Benefit in the first 5 seconds; the problem and the solution compared at 5 to 17 seconds |
| Placeholders only, generic chat window | Placeholders are kept (this is a proposal), but the UI looks like real products |
| Internal labels on screen (Route A/B, "for the Arne review", clock chips) | Removed from the video |
| "consensus" in lowercase | Always **Consensus** with a capital C |
| Text logo | The real FocusEconomics logo file |
| No practical examples | A "how people use it in their work" scene |

## 3. Technical specs

- 1920 × 1080, 30 fps, MP4 (H.264)
- Length: about **65 seconds** (± 3s)
- No audio for now
- Scenes alternate between a light background and a dark background (title and end card are dark)
- Every scene change: the old scene fades out (about 0.6s), then the new scene fades in (about 0.6s). No hard cuts, no overlapping crossfades (they look muddy).

## 4. Rules for all copy (non-negotiable)

1. **"Consensus" always has a capital C.**
2. **Plain, literal English.** No idioms or phrasal expressions that a non-native speaker could misread. Avoid: "stand behind", "drive the number", "stress-test", "guess", "random", "inside your AI", "plain English".
3. Avoid contractions in headline and key lines ("cannot", "do not").
4. Keep **placeholders**: `[X.X]%`, `[A]%`, `[B]%`, `[N]`, `[Mon YYYY]`, `[Mon+1 YYYY]`. Style them as deliberate template fields (small tinted background, bold). Show the label **"Illustrative demo · figures are placeholders"** bottom-right in every scene.
5. Do **not** invent real forecast figures.
6. Do **not** claim the Consensus is "more accurate". We say it is an average of many expert forecasts that balances individual errors, and that every figure is sourced and dated.
7. Use the supplied **logo files** (`assets/focuseconomics-logo-navy.png` on light backgrounds, `assets/focuseconomics-logo-white.png` on dark ones). Never retype or redraw the logo.

## 5. Design system

| Item | Value |
|---|---|
| Navy (text, buttons) | `#13234B` |
| Orange (accent, highlights, Consensus marker) | `#E8792B` |
| Light blue (accent on dark scenes) | `#45AAE6` |
| Light scene background | soft gradient `#F5F8FC` to `#E6ECF5` |
| Dark scene background | gradient `#16306A` to `#0A1630` |
| Typeface | The reference uses **Inter** as a stand-in. Use the FocusEconomics brand typeface if it differs |
| Highlight style | The key phrase of each headline is set in orange (light scenes) or light blue (dark scenes) |

**Elements that stay on screen**
- Top-left: "AI Ready" mark (your existing mark)
- Top-right, from scene 3 to scene 7: step tracker **1 Connect · 2 Ask · 3 Rerun**. The active step is a filled navy pill.
- Bottom-centre: caption pill (white, rounded, key words in orange)
- Bottom-left: FocusEconomics logo
- Bottom-right: "Illustrative demo · figures are placeholders"
- Bottom edge: thin progress line (orange fill)

**Signature visual: the forecast distribution.** A dot plot: each dot is one expert forecast, stacked in columns, with an axis labelled **Low [A]% · Consensus · High [B]%** and an orange marker for the Consensus. Make the distribution **uneven and slightly skewed**, with a few outliers. A perfect pyramid looks fake. Dots appear gradually, then the marker.

## 6. Scene by scene

Times are approximate. Hold every final state for at least 2 seconds before moving on.

### Scene 1: Title (0 to 5s, dark)
- Kicker (orange): **PRODUCT DEMO**
- Headline: **Your AI, now with the** *forecasts of 1,200+ economists.* (second part in light blue)
- Subline: "Budgets, briefings, scenarios and reports all start with a forecast. Now your AI can use the **Consensus Forecast**: the average of 1,200+ expert forecasts."
- Row: "Works with" + chips **Claude** and **ChatGPT** (text chips, no official logos unless approved)
- Right side: the dot plot building up, ending with the orange Consensus marker

### Scene 2: The comparison (5 to 17s, light)
Headline: **Not just any source.** *The Consensus.*

Two cards side by side, revealed left first, then right.

**Left card: "ANY SOURCE ON THE OPEN WEB"**
- Chips: Blog post · Forum thread · News snippet
- Visual: a single grey dot on an axis (Low / High), labelled **One voice**
- Four negatives, one at a time (red ✕): One opinion, not a consensus · Author and method unknown · Date unclear. May be outdated · Cannot be traced or checked

**Right card: "THE CONSENSUS FORECAST"** (navy border)
- Chips: **1,200+ expert forecasts, averaged** · Used FocusEconomics
- Visual: the dot plot with the orange Consensus marker
- Four positives, one at a time (green ✓): The average of 1,200+ expert forecasts · One wrong forecast is balanced by many others · Every figure sourced and dated · Easy to trace and check

**Closing line** (bottom, centred, appears last): **A wrong number is a risk. So is** *a number with no credible source.*

Pacing: the whole scene needs about 12 seconds. Viewers must be able to read every item. Do not rush it.

### Scene 3: Connect (17 to 23s, light) · tracker step 1
- Window recreating a Claude-style "Connectors" page. Heading **Connectors**; text "Connect your tools so the assistant can work with your data."
- A FocusEconomics connector card with the **real logo** and the text "Consensus Forecasts, actuals and history, with the report date on every figure." Button: **Connect**
- Cursor moves along a gentle curve and clicks Connect. A sign-in modal appears: real logo, "Sign in with your FocusEconomics account", an email being typed (analyst@yourcompany.com), password dots, **Sign in**, and the note "The assistant only sees what your subscription covers."
- Modal closes; the card shows **Connected** and four chips: Consensus Forecasts · Actuals · Forecast history · Report dates on every figure
- Caption: **Connect once.** Sign in with FocusEconomics.

### Scene 4: Ask (23 to 29s, light) · tracker step 2
- New chat screen. Pill "FocusEconomics · Connected". Heading: **What should we build today?**
- Prompt typed at a human pace: "Build our 2027 budget assumptions for Spain, Mexico, Brazil and Germany. Save it as a template so we can rerun it."
- Cursor clicks the send button.
- Caption: Just **ask in your own words.**

### Scene 5: Build (29 to 41s, light) · tracker step 2
Two-panel layout: chat on the left, result on the right.
- The user's message at the top of the chat. Then a **tool-call chip**: "Using FocusEconomics…" with a spinner, which becomes **Used FocusEconomics · Consensus Forecast**. It expands to show: *Request:* Spain, Mexico, Brazil, Germany · Real GDP growth · 2027 / *Returned:* Consensus, low, high, report date
- The AI's reply streams in word by word: "I'll pull the latest Consensus Forecasts and build the table."
- Checklist ticks off one by one: Connected to FocusEconomics · Pulled the latest Consensus Forecasts · Built the forecaster panel · Filling the assumptions table · Saved as a rerunnable template
- Right panel: a card "Spain · Real GDP growth, 2027" with `[X.X]%` and the dot plot; below it the **Budget assumptions** table (Market, Consensus, Low, High, Report date) for Spain, Mexico, Brazil, Germany. Rows fill in one at a time, each with a brief highlight. Status pill changes **Building… → Ready**. Buttons: Copy · Export .xlsx. Footer line: "Source: FocusEconomics Consensus Forecast".
- Caption: Every row **sourced and dated.**

### Scene 6: Rerun (41 to 49s, light) · tracker step 3
- A ChatGPT-style window (different look from the Claude one), with the same Budget assumptions table.
- A notification drops in: **New FocusEconomics survey published** · Report date: `[Mon+1 YYYY]` · button **Rerun template**
- Cursor clicks it. Status shows "Rerunning…" and the Report date column changes from `[Mon YYYY]` to `[Mon+1 YYYY]` with a brief highlight.
- Right side, label "THE SAME CONSENSUS, UPDATED EVERYWHERE": three cards that each change to a green status: Market-briefing agent ("A note after every new survey") → Sent · Planning dashboard ("Consensus next to your plan") → Updated · Scenario note ("High and low cases, sourced") → Updated
- Composer bar at the bottom: "Ask anything"
- Caption: New survey? **Rerun in one click.**

### Scene 7: How people use it (49 to 58s, light)
- Kicker (orange): **IN YOUR WORK**
- Headline: **One forecast can be wrong.** *The average of 1,200+ is safer.*
- Four cards appear one after another (about 1.4s apart). Each has a role tag, a prompt, a "Needs" line and a mini output preview:

| Role | Prompt | Needs | Output preview |
|---|---|---|---|
| FP&A | "Update our 2027 budget assumptions." | GDP, inflation and exchange-rate forecasts | Spreadsheet: Market / Consensus / Low / High for Spain, Mexico, Brazil |
| Strategy | "Brief me on Mexico before Monday's meeting." | The latest growth and inflation outlook | Briefing note "Mexico · outlook briefing" with 3 bullets and a source line |
| Risk | "Check our plan against the low case." | Low, Consensus and high forecasts | Scenario view: three bars (Downside `[A]%`, Base (Consensus) `[X.X]%` in orange, Upside `[B]%`) |
| Leadership | "Add a macro outlook slide to the board paper." | A forecast with its source and date | Slide "Macro outlook, 2027" with the dot plot and source line |

- Caption: Each one is built on **the average of 1,200+ expert forecasts.**

### Scene 8: End card (58 to 65s, dark)
- Three words in orange, each with one line underneath: **Sourced.** (Every figure comes from the Consensus Forecast) · **Dated.** (Report date on every number) · **Rerunnable.** (Update in one click after each survey)
- Large: **Consensus** *AI.* (working title, see section 8)
- Line: "The average of 1,200+ expert forecasts, behind every budget, briefing and report."
- "Works with" + chips Claude, ChatGPT · orange button **Book a demo →**

## 7. Realism guide

The first version looked like flat diagrams. The reference looks like real products being used.

- **Browser chrome:** window with tab (favicon + title), back/forward/reload, address bar, profile avatar.
- **Claude-style window:** warm cream background, serif headings, sidebar with brand header, recent chats, "Your team" footer, and a composer bar with the note "Claude can make mistakes. Please double-check responses."
- **ChatGPT-style window:** clean white, sans-serif, sidebar with brand header, composer "Ask anything" with the note "ChatGPT can make mistakes. Check important info."
- These are **recreations**. Do not use the official Claude or ChatGPT logos until brand or legal approves.
- **Motion that feels real:** typing at human speed with small pauses; the AI reply streaming in word by word; a short loading state before results (about 1 to 2 seconds); table rows filling in one at a time; spinners; the cursor moving along a gentle curve (not a straight line), with a small ripple on every click; hover and focus states on buttons.
- **Where the output lands:** show the result as something a team uses (Copy, Export .xlsx, a spreadsheet, a note, a slide), not as a floating card.

## 8. Pacing rules (this was the most common feedback)

- Our reviewers said scenes felt "too fast" several times. When in doubt, **slow down**.
- Rule of thumb: allow about **one second for every three words** of on-screen text, and hold finished screens for at least **2 seconds**.
- Typing should be readable, not a blur.
- The comparison scene (scene 2) needs the most time (about 12 seconds).
- The title frame needs a full 5 seconds.

## 9. Open points. Do not treat these as final

These claims have **not** been confirmed by the product team. Keep them in the video as written, but flag them in your hand-off notes.

1. "1,200+ economists/forecasts" (total, not necessarily per figure; per-figure counts are shown as `[N] forecasters`)
2. The Consensus is the **average** of the individual forecasts
3. "One wrong forecast is balanced by many others"
4. "Sourced and dated" on every figure
5. Coverage: GDP, inflation and exchange-rate forecasts for the example markets
6. **"Consensus AI"** is a working title only. It needs naming approval.
7. The sign-in and set-up steps are illustrative
8. Output formats (spreadsheet, slide, export) depend on the AI platform
9. Recreated Claude and ChatGPT interfaces: brand or legal approval needed before external use

## 10. Deliverables

- Final MP4, 1920×1080, 30 fps
- Your working source file (project or timeline)
- A one-page list of anything you could not match or had to assume

## 11. Review checklist (please check before sending)

- [ ] Every "Consensus" has a capital C
- [ ] No idioms or contractions in headlines and key lines
- [ ] Real logo files used, correct colour for each background
- [ ] "Illustrative demo · figures are placeholders" visible in every scene
- [ ] The benefit (average of 1,200+ expert forecasts) is visible within the first 5 seconds and again in scenes 2, 7 and 8
- [ ] Every text block is readable at normal speed
- [ ] Scene changes fade out, then in, with no hard cuts
- [ ] No official Claude or ChatGPT logos
