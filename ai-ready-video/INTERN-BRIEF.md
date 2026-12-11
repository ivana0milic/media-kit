# AI Ready demo video: revision brief

**For:** Design intern (and the Claude assistant they work with)

**Reference video:** `AI-Ready_a-normal-day_demo_V17_65s_1920x1080.mp4`

**Reference source:** `index.html` (open in a browser; it is the exact build of the reference video) and the `assets/` folder (logo files)

This brief explains how to rebuild the "A normal day with AI Ready" demo so it matches the reference video. Match the **copy, structure, pacing and realism**. Use your own tools and craft. Where the reference video and this brief disagree, **this brief's copy is final**.

If you are an AI assistant reading this: section 7 (realism) is written for you. It gives measurable specifications. Section 8 explains how the reference was built so you can reuse it.

---

## 1. What this video is for

An **internal proposal** for the "AI Ready" campaign. We are launching an MCP server that connects FocusEconomics Consensus Forecast data to AI assistants (Claude and ChatGPT). Within seconds, a viewer who knows nothing about us must understand:

1. **What it is:** the Consensus Forecast, now usable in Claude and ChatGPT.
2. **Why the Consensus:** it is the **average of 1,200+ expert forecasts**. One wrong forecast is balanced by many others. This is the core benefit.
3. **Why it matters:** budgets, briefings, scenarios and reports all start with a forecast.
4. **What you get:** outputs that are **sourced, dated and ready to rerun**. Focus on the *quality of the output*, not on where the tool sits.
5. **How it works:** connect once, ask, rerun whenever a new survey is published.

Many viewers are **not native English speakers**. Every on-screen line must be plain, literal English.

## 2. What changed from the first version

| First version | Now |
|---|---|
| "Build with the consensus" / "One source, many builds" were unclear | Opens with the benefit: "Your AI, now with the forecasts of 1,200+ economists" |
| Benefit arrived late (about 40 seconds in) | Benefit in the first 5 seconds; problem and solution compared at 5 to 17 seconds |
| Generic chat window, flat diagrams | Realistic recreations of real products (see section 7) |
| Internal labels on screen (Route A/B, "for the Arne review", clock chips) | Removed |
| "consensus" in lowercase | Always **Consensus** |
| Text logo | The real logo files |
| No practical examples | A scene showing four real outputs, each marked sourced, dated and rerunnable |

## 3. Technical specs

- 1920 × 1080, 30 fps, MP4 (H.264), about **65 seconds** (± 3s), no audio
- Scene backgrounds alternate light and dark (title and end card are dark)
- Every scene change: the old scene fades out (about 0.6s), then the new scene fades in (about 0.6s). No hard cuts. No overlapping crossfades (two scenes on top of each other look muddy).

## 4. Rules for all copy (non-negotiable)

1. **"Consensus" always has a capital C.**
2. **Plain, literal English.** No idioms or expressions a non-native speaker could misread.
3. **Do not use** these phrases (all were rejected in review): "inside your AI", "in your work", "plain English", "stand behind", "drive the number", "stress-test", "guess", "random", "build with the Consensus", "one source, many builds", "reliable" as the main benefit.
4. Avoid contractions in headlines and key lines ("cannot", "do not").
5. Keep **placeholders**: `[X.X]%`, `[A]%`, `[B]%`, `[N]`, `[Mon YYYY]`, `[Mon+1 YYYY]`. Style them as deliberate template fields (small orange-tinted background, bold). Show **"Illustrative demo · figures are placeholders"** bottom-right in every scene. Do **not** invent real forecast numbers.
6. Do **not** say the Consensus is "more accurate". The claim is: an average of many expert forecasts balances individual errors, and every figure is sourced and dated.
7. Use the supplied **logo files**: `assets/focuseconomics-logo-navy.png` on light backgrounds, `assets/focuseconomics-logo-white.png` on dark ones. Never retype or redraw the logo.

## 5. Design system

| Item | Value |
|---|---|
| Navy (text, buttons) | `#13234B` |
| Orange (accent, highlights, Consensus marker) | `#E8792B` |
| Light blue (accent on dark scenes) | `#45AAE6` |
| Light scene background | gradient `#F5F8FC` to `#E6ECF5` |
| Dark scene background | gradient `#16306A` to `#0A1630` |
| Typeface | The reference uses **Inter** as a stand-in. Use the FocusEconomics brand typeface if it differs |
| Headline style | The key phrase is orange on light scenes and light blue on dark scenes |

**Elements that stay on screen**
- Top-left: "AI Ready" mark
- Top-right, scenes 3 to 7: step tracker **1 Connect · 2 Ask · 3 Rerun** (active step is a filled navy pill)
- Bottom-centre: caption pill (white, rounded, key words in orange)
- Bottom-left: FocusEconomics logo (30px high)
- Bottom-right: "Illustrative demo · figures are placeholders"
- Bottom edge: thin progress line (orange fill)

**Signature visual: the forecast distribution.** A dot plot where each dot is one expert forecast, stacked in columns, on an axis labelled **Low [A]% · Consensus · High [B]%** with an orange marker for the Consensus. Make the distribution **uneven and slightly skewed**, with a few outliers. A perfect pyramid looks fake. Dots appear gradually, then the marker. Use the column heights `[1,1,3,2,5,8,6,7,4,3,2,1,2,0,1]` from the reference, or a similar uneven shape.

## 6. Scene by scene

Times are approximate. Hold every finished screen for at least 2 seconds.

### Scene 1: Title (0 to 5s, dark)
- Kicker (orange): **PRODUCT DEMO**
- Headline: **Your AI, now with the** *forecasts of 1,200+ economists.* (second part in light blue)
- Subline: "Budgets, briefings, scenarios and reports all start with a forecast. Now your AI can use the **Consensus Forecast**: the average of 1,200+ expert forecasts."
- "Works with" + text chips **Claude** and **ChatGPT**
- Right: the dot plot building up, ending with the orange Consensus marker

### Scene 2: The comparison (5 to 17s, light)
Headline: **Not just any source.** *The Consensus.*

Two cards, left revealed first, then right.

**Left card, "ANY SOURCE ON THE OPEN WEB"**
- Chips: Blog post · Forum thread · News snippet
- A single grey dot on an axis (Low / High), labelled **One voice**
- Four negatives, one at a time (red ✕): One opinion, not a consensus · Author and method unknown · Date unclear. May be outdated · Cannot be traced or checked

**Right card, "THE CONSENSUS FORECAST"** (navy border)
- Chips: **1,200+ expert forecasts, averaged** · Used FocusEconomics
- The dot plot with the orange Consensus marker
- Four positives, one at a time (green ✓): The average of 1,200+ expert forecasts · One wrong forecast is balanced by many others · Every figure sourced and dated · Easy to trace and check

**Closing line** (bottom, centred, appears last): **A wrong number is a risk. So is** *a number with no credible source.*

This scene needs about 12 seconds. Every item must be readable. Do not rush it.

### Scene 3: Connect (17 to 23s, light) · tracker step 1
- Claude-style "Connectors" page. Heading **Connectors**; text "Connect your tools so the assistant can work with your data."
- FocusEconomics connector card with the **real logo**: "Consensus Forecasts, actuals and history, with the report date on every figure." Button **Connect**
- The cursor travels in a gentle curve and clicks Connect. A sign-in modal appears: real logo, "Sign in with your FocusEconomics account", an email typed in (analyst@yourcompany.com), password dots, **Sign in**, and the note "The assistant only sees what your subscription covers."
- The modal closes. The card shows **Connected** and four chips: Consensus Forecasts · Actuals · Forecast history · Report dates on every figure
- Caption: **Connect once.** Sign in with FocusEconomics.

### Scene 4: Ask (23 to 29s, light) · tracker step 2
- New chat screen. Pill "FocusEconomics · Connected". Heading **What should we build today?**
- Prompt typed at human speed: "Build our 2027 budget assumptions for Spain, Mexico, Brazil and Germany. Save it as a template so we can rerun it."
- The cursor clicks send.
- Caption: Just **ask in your own words.**

### Scene 5: Build (29 to 41s, light) · tracker step 2
Two panels: chat on the left, result on the right.
- The user's message at the top. Then a **tool-call chip**: "Using FocusEconomics…" with a spinner, which turns into **Used FocusEconomics · Consensus Forecast** and expands to show: *Request:* Spain, Mexico, Brazil, Germany · Real GDP growth · 2027 / *Returned:* Consensus, low, high, report date
- The AI's reply streams in word by word: "I'll pull the latest Consensus Forecasts and build the table."
- A checklist ticks off one by one: Connected to FocusEconomics · Pulled the latest Consensus Forecasts · Built the forecaster panel · Filling the assumptions table · Saved as a rerunnable template
- Right panel: a card "Spain · Real GDP growth, 2027" with `[X.X]%` and the dot plot; below it the **Budget assumptions** table (Market, Consensus, Low, High, Report date) for Spain, Mexico, Brazil and Germany. Rows fill in one at a time, each with a brief highlight. Status pill **Building… → Ready**. Buttons: Copy · Export .xlsx. Footer: "Source: FocusEconomics Consensus Forecast".
- Caption: Every row **sourced and dated.**

### Scene 6: Rerun (41 to 49s, light) · tracker step 3
- A ChatGPT-style window (visibly different from the Claude one) with the same Budget assumptions table.
- A notification drops in: **New FocusEconomics survey published** · Report date: `[Mon+1 YYYY]` · button **Rerun template**
- The cursor clicks it. Status shows "Rerunning…" and the Report date column changes from `[Mon YYYY]` to `[Mon+1 YYYY]` with a brief highlight.
- Right side, label "THE SAME CONSENSUS, UPDATED EVERYWHERE": three cards each switch to a green status: Market-briefing agent ("A note after every new survey") → Sent · Planning dashboard ("Consensus next to your plan") → Updated · Scenario note ("High and low cases, sourced") → Updated
- Composer at the bottom: "Ask anything"
- Caption: New survey? **Rerun in one click.**

### Scene 7: The outputs (49 to 58s, light)
This scene is about the **quality of what you get**. It is not about where the tool sits.
- Kicker (orange): **WHAT YOU GET**
- Headline: **Outputs built on** *the average of 1,200+ expert forecasts.*
- Four cards appear one after another (about 1.4s apart). Each has a role tag, the request, a "Needs" line, a mini output preview, and three green quality marks: **✓ Sourced · ✓ Dated · ✓ Rerunnable**

| Role | Request | Needs | Output preview |
|---|---|---|---|
| FP&A | "Update our 2027 budget assumptions." | GDP, inflation and exchange-rate forecasts | Spreadsheet: Market / Consensus / Low / High for Spain, Mexico, Brazil |
| Strategy | "Brief me on Mexico before Monday's meeting." | The latest growth and inflation outlook | Briefing note "Mexico · outlook briefing": 3 bullets and a source line |
| Risk | "Check our plan against the low case." | Low, Consensus and high forecasts | Scenario view: three bars (Downside `[A]%`, Base (Consensus) `[X.X]%` in orange, Upside `[B]%`) |
| Leadership | "Add a macro outlook slide to the board paper." | A forecast with its source and date | Slide "Macro outlook, 2027" with the dot plot and a source line |

- Caption: Every output is **sourced, dated and ready to rerun.**

### Scene 8: End card (58 to 65s, dark)
- Three words in orange, each with one line beneath: **Sourced.** (Every figure comes from the Consensus Forecast) · **Dated.** (Report date on every number) · **Rerunnable.** (Update in one click after each survey)
- Large: **Consensus** *AI.* (working title, see section 9)
- Line: "The average of 1,200+ expert forecasts, behind every budget, briefing and report."
- "Works with" + chips Claude, ChatGPT · orange button **Book a demo →**

## 7. Realism specification

**Goal:** every screen should look like a real screenshot or screen recording of a real product, mid-use, not like a diagram of one. The first version failed this test. The figures stay as placeholders, so realism must come from **everything around the figures**: interface anatomy, behaviour, timing, context and consistency.

### 7.1 Principles
1. **Real anatomy.** Copy the *structure* of the real products (sidebar, header, composer, message layout, footnote). Look at current Claude and ChatGPT screenshots as reference. Do not copy logos or proprietary artwork.
2. **Real behaviour.** Things take time. Text streams. Tools run before answering. Buttons respond to clicks.
3. **Specific, not generic.** Use real-sounding content (named markets, a believable task, a real-looking email) instead of "Lorem ipsum" or "User". Only the *forecast figures* are placeholders.
4. **State changes are visible.** Empty, loading, building, ready, updated. Every screen shows the process, not just the result.
5. **Consistent across scenes.** The same sidebar items, the same table, the same chips. The viewer should feel they are watching one session.
6. **Output has a home.** Results appear as something a team uses (a table with Copy and Export, a note, a slide), never as a floating card.
7. **Slight imperfection helps.** Uneven dot distributions, a typing pause, a cursor that curves. Perfect symmetry and straight lines look artificial.
8. **No clipping or overflow.** Text must never run outside its container. This was the most common defect while building the reference. Check every scene at full size.

### 7.2 Browser chrome (every window)
- Window: 1580 × 770 px, placed at x=170, y=120 (so the page title and caption have room), corner radius 18px, shadow `0 40px 90px rgba(19,35,75,.28)` plus a 1px `rgba(19,35,75,.08)` outline
- Title bar, 56px high, background `#E9EBF0`: three grey dots (13px) · one white **tab** with a favicon square and the product name · back / forward / reload glyphs · a white pill **address bar** showing a believable URL (for example `claude.ai/chat/2027-budget-assumptions`, `chatgpt.com/g/2027-budget-assumptions`) · a round profile avatar with an initial

### 7.3 Claude-style window
- Page background `#F6F2EA` (warm cream). Sidebar `#EFE9DD`, selected item `#E3DAC8`. Accent `#C96442`. User message bubble `#E9E2D3`. Result panel `#FFFDF9`.
- Headings in a **serif** (Georgia): "Connectors", "What should we build today?"
- Sidebar (190px wide in the chat scenes, 235px in the connectors scene): brand header with a small orange mark and the word "Claude" in serif · New chat · Projects · Connectors · RECENT (small caps, faded) with 2 to 3 believable chat titles, the current one selected · a footer with a round avatar and "Your team", separated by a hairline
- Composer: rounded card with a "+" at the left, placeholder "Reply to Claude…", a round send button on the right, and the footnote "Claude can make mistakes. Please double-check responses." under it
- Chat layout in scene 5: user bubble top-right, then the tool-call chip, then the streamed reply, then the checklist

### 7.4 ChatGPT-style window (must look different from the Claude one)
- Pure white page, sidebar `#F4F4F5`, selected item `#E4E4E7`, black accents, sans-serif only
- Sidebar: ring icon + "ChatGPT" header, New chat · Projects · Connectors, RECENT, "Your team" footer
- Composer: a fully rounded bar "Ask anything" with a "+" at the left and a round black button at the right, and the footnote "ChatGPT can make mistakes. Check important info."

### 7.5 FocusEconomics interface pieces
- **Connector card:** white card, 1.5px `#D9DEEA` border, the logo in a white tile, name, one-line description, outlined **Connect** button. After connecting: a green dot + "Connected" pill and capability chips.
- **Sign-in modal:** white, rounded, drop shadow, over a dimmed window (navy at about 45% opacity). Real logo, title, email field, password field, solid navy **Sign in** button, small reassurance note.
- **Tool-call chip:** small pill. While running: orange dot, "Using FocusEconomics…". Done: green dot, "Used FocusEconomics · Consensus Forecast". Expandable detail box (cream, small text) with two labelled lines: **Request** and **Returned**.

### 7.6 Data components (placeholders stay)
- **Tables:** left-aligned first column, consistent column widths, light row dividers, a small grey header row, a source footnote ("Source: FocusEconomics Consensus Forecast"), units shown, and **Copy** and **Export .xlsx** buttons in the header
- **Placeholder style:** every placeholder sits on a soft orange tint (`rgba(232,121,43,.12)`), bold, 5px radius
- **Dot plot:** see section 5. Always include the axis, the orange Consensus marker and the Low / High labels
- **Scenario bars:** three horizontal bars, labels above, base case in orange, others in blue-grey and navy
- **Briefing note and slide:** real document structure (title, bullets, source line with date placeholder). The slide has a navy title bar and a 16:9 feel

### 7.7 Motion specification

| Behaviour | Spec |
|---|---|
| Element reveal | Fade in + rise 14 to 24px, ease-out cubic, 0.4 to 0.6s |
| Scene change | Fade out 0.6s, then fade in 0.6s (ease in-out) |
| Typing | About 30 characters per second, with a visible text cursor that blinks twice per second |
| Streaming reply | About 7 to 9 words per second, with a trailing cursor block while it streams |
| Tool call | About 1 second of "Using…" before it becomes "Used…" |
| Checklist | Each step goes grey → spinner (orange ring, rotating) → navy tick, about 1 to 2 seconds per step |
| Table rows | One row at a time, 0.6 to 0.9s apart, with a brief orange-tint highlight on the new row |
| Status pill | Building… (orange) → Ready (green); Rerunning… → Ready |
| Dots | Appear gradually from the left over about 2 to 3 seconds; the orange marker appears last |

### 7.8 Cursor
- Standard arrow (black, white outline, soft shadow), about 30px
- It travels along a **gentle curve**: the path bends sideways by up to about 12% of the distance (max about 55px), with ease-in-out cubic speed
- On every click: a small orange ring expands from the click point (0.5s) and fades
- It appears only when something is clicked, and moves away afterwards

### 7.9 Things to avoid
- Floating cards with no window around them
- Perfectly straight cursor paths and instant text
- Lorem ipsum, "User" or "John Doe". Use believable, neutral content
- Copying real logos or proprietary artwork
- Perfectly symmetric dot distributions
- Text that overflows or is cut off

### 7.10 Quality check (do this before every hand-off)
1. Export a still every 2 seconds and view them at 100%. Look for clipping, overlap and misalignment.
2. Compare each window with a current screenshot of the real product. Does the layout feel right?
3. Watch once with the sound off and ask: "Could I tell this is not a real screen recording?" Fix what gives it away.
4. Read every line of copy against section 4.
5. Check that nothing on screen moves faster than a person could read or follow.

### 7.11 Upgrade path
The recreated interfaces are for the proposal. Once the real MCP server works, replace them with **real screen recordings** of Claude and ChatGPT using the connector, and keep the placeholder styling and the "Illustrative" label only if the figures are still not real.

## 8. How the reference was built (so you can reuse it)

The reference video is a single HTML page rendered frame by frame. Using the same approach gives exact control over timing.

- `index.html` contains all scenes and one function, `render(seconds)`, that draws the whole video at any moment in time.
- Scene boundaries (in real seconds) are in the `SN` array. `TM` maps real time to the internal animation clock. Copy changes are plain text edits in the HTML.
- Render with Playwright (screenshot at 1920×1080 for each frame, `f/30` seconds) and assemble with ffmpeg:

```js
// render.js (node). Run several in parallel with different start offsets.
const {chromium}=require('playwright');
const [,,start,step]=process.argv.map(Number);
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1920,height:1080}});
  await p.goto('file:///ABSOLUTE/PATH/index.html');
  for(let f=start;f<1950;f+=step){            // 65s × 30fps = 1950 frames
    await p.evaluate(t=>render(t),f/30);
    await p.screenshot({path:`frames/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});
  }
  await b.close();
})();
```

```bash
ffmpeg -y -framerate 30 -i frames/%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 -preset medium -movflags +faststart output.mp4
```

Make sure the brand typeface and the `assets/` logo files are available to the page. If you build in another tool (After Effects, Figma, Rive and so on), use the same copy, timings and specs.

## 9. Open points. Not final.

Keep these as written, but flag them in your hand-off notes. The product team has **not** confirmed them.

1. "1,200+ economists/forecasts" (total, not necessarily per figure; per-figure counts are shown as `[N] forecasters`)
2. The Consensus is the **average** of the individual forecasts
3. "One wrong forecast is balanced by many others"
4. "Sourced and dated" on every figure
5. Coverage: GDP, inflation and exchange-rate forecasts for the example markets
6. **"Consensus AI"** is a working title only and needs naming approval
7. The sign-in and set-up steps are illustrative
8. Output formats (spreadsheet, slide, export) depend on the AI platform
9. Recreated Claude and ChatGPT interfaces need brand or legal approval before any external use

## 10. Deliverables

- Final MP4, 1920×1080, 30 fps
- Your working source file (project, timeline or HTML)
- A one-page list of anything you could not match or had to assume

## 11. Review checklist (check before sending)

- [ ] Every "Consensus" has a capital C
- [ ] None of the banned phrases from section 4 appear
- [ ] No idioms; no contractions in headlines and key lines
- [ ] Real logo files used, correct colour for each background
- [ ] "Illustrative demo · figures are placeholders" visible in every scene
- [ ] The average-of-1,200+-forecasts benefit is visible in the first 5 seconds and again in scenes 2, 7 and 8
- [ ] Scene 7 is about the quality of the outputs (sourced, dated, rerunnable), not about location
- [ ] Every text block can be read at normal speed
- [ ] Scene changes fade out then in, with no hard cuts
- [ ] The two AI windows look visibly different from each other
- [ ] No text is clipped or overflowing anywhere
- [ ] No official Claude or ChatGPT logos
- [ ] Realism quality check (7.10) done
