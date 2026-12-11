# AI Ready still assets: revision brief

For the design intern (and the Claude you work with). This brief tells you what to change in the 9 Dec still-asset package (`2026-12-09_AI-Ready_new-brief_routes`) so that it matches the final campaign copy, the demo video and the realism standard. A finished reference is attached: `AI-Ready_stills_revised.zip` (36 PNGs) and `AI-Ready_stills_overview.pdf`. Match it, then improve it where you can.

## 1. What these assets are for

FocusEconomics is launching an MCP server. It lets Claude and ChatGPT use the **Consensus Forecast** directly. These stills are **internal proposal assets** for the "AI Ready" campaign. All figures stay as placeholders.

The viewer must understand three things in about five seconds:
1. **What it is:** the Consensus Forecast, now available to their AI.
2. **Why it matters:** the Consensus is the **average of 1,200+ expert forecasts**, not one opinion from the open web.
3. **What they get:** outputs that are **Sourced, Dated and Rerunnable**: budgets, briefings, scenarios and reports.

## 2. What changes from the 9 Dec package

| 9 Dec package | Now |
|---|---|
| Two routes (A "One source, many builds", B "Build with the consensus") | **One concept. Delete both routes and their labels.** Do not use Route A or Route B anywhere. |
| Headline "Build with the consensus." (lowercase c, unclear purpose) | "Your AI, now with the forecasts of **1,200+ economists.**" and "Not just any source. **The Consensus.**" |
| Support line "Your agents, dashboards and models, built on consensus data." | "Budgets, briefings, scenarios and reports all start with a forecast. Now your AI can use the Consensus Forecast: the average of 1,200+ expert forecasts." |
| Benefit missing or unclear | Open-web source vs the Consensus comparison, and the four outputs with Sourced / Dated / Rerunnable marks |
| Diagram of "MCP connector · API" feeding four builds | Removed from the audience-facing assets. Show the **result**: a real-looking AI window with the Consensus table inside |
| Floating cards | Every output sits inside a window or document |
| Symmetric bell-shaped dot plot | Uneven, slightly skewed distribution (section 6) |
| Logo shown as an image of text | Use the supplied logo files only |
| 49 files | 36 files, same folders and sizes (section 7) |

## 3. Copy rules (non-negotiable)

1. **"Consensus" always has a capital C**, in headlines, body text, labels, filenames and alt text.
2. **Plain, literal English** that a non-native speaker understands. No idioms or expressions.
3. Avoid contractions in headlines and key lines ("cannot", "do not").
4. **Do not use** these phrases (all rejected in review): "inside your AI", "in your work", "plain English", "stand behind", "guess", "random web sources", "Build with the Consensus", "One source, many builds", "Ask AI. Get the Consensus.", "Put 1,200+ economists behind every AI answer", "Wherever the number goes, the source goes with it", "From budget to board paper, built on the Consensus", "reliable" as the main benefit, "Extreme views do not distort it", "Every one starts with an economic forecast", "One wrong forecast is balanced by many others".
5. Focus on **the quality of the output** and the possibilities it opens, not on where the tool sits.
6. Do **not** claim the Consensus is "more accurate". The claim is: many expert forecasts, averaged; every figure sourced and dated.
7. Keep **placeholders**: `[X.X]%`, `[A]%`, `[B]%`, `[N]`, `[Mon YYYY]`. Style them as template fields (soft orange tint `rgba(232,121,43,.14)`, bold, 6px radius). Show "Illustrative · figures are placeholders" on every asset. Never invent real forecast numbers.
8. Call to action: **"Book a demo →"** (orange button). The waitlist version is still to be decided.

## 4. Approved copy by asset

**Masters, LinkedIn, hero, email header**
- Headline: Your AI, now with the forecasts of *1,200+ economists.*
- Support: Budgets, briefings, scenarios and reports all start with a forecast. Now your AI can use the Consensus Forecast: the average of 1,200+ expert forecasts. (Square and mobile may use the short form: "The Consensus Forecast is the average of 1,200+ expert forecasts.")
- Chips: Works with Claude · ChatGPT
- Button: Book a demo →

**Link ad (1200×627), A4 sales cover, carousel card 1**
- Headline: Not just any source. *The Consensus.*
- Support: The average of 1,200+ expert forecasts, now in Claude and ChatGPT.

**The comparison block** (LinkedIn, carousel 2, sales cover, teaser 2)
- Left card, "ANY SOURCE ON THE OPEN WEB": one grey dot labelled "One voice". ✕ One opinion, not a consensus · ✕ Author and method unknown · ✕ Date unclear. May be outdated · ✕ Cannot be traced or checked
- Right card, "THE CONSENSUS FORECAST": pill "1,200+ expert forecasts, averaged", dot plot, ✓ Many experts, not one opinion · ✓ Every figure sourced and dated

**Carousel (6 cards, 1080×1350)**
1. Not just any source. *The Consensus.* · The average of 1,200+ expert forecasts, now available in Claude and ChatGPT. · large dot plot
2. Many experts. *One number.* · Open-web sources give one opinion. The Consensus is the average of 1,200+ expert forecasts. · comparison block · navy line "The Consensus: the average of 1,200+ expert forecasts."
3. Ask for the budget. *Get the table.* · Describe what you need. The AI pulls the Consensus Forecast and builds it. · AI window, "building" state
4. Outputs built on *the average of 1,200+ expert forecasts.* · four output cards (below)
5. New survey? *Rerun in one click.* · The same template, updated with the latest Consensus. Every output stays sourced and dated. · toast "New FocusEconomics survey published" + button "Rerun template" + three updated outputs
6. Sourced. Dated. *Rerunnable.* · The average of 1,200+ expert forecasts, behind every budget, briefing and report. · chips · Book a demo →

**Four output cards** (each: role tag, request, output type, three ticks)
| Role | Request | Output |
|---|---|---|
| FP&A | "Update our 2027 budget assumptions." | Spreadsheet |
| Strategy | "Brief me on Mexico before Monday's meeting." | Briefing note |
| Risk | "Check our plan against the low case." | Scenario view |
| Leadership | "Add a macro outlook slide to the board paper." | Slide |

Each card ends with ✓ Sourced · ✓ Dated · ✓ Rerunnable.

**Teaser frames (1080×1080)**
1. The task: "Ask for the budget." · AI window with the prompt typed in the composer
2. The source: "Not just any source. The Consensus." · comparison block
3. The build: "The AI pulls the Consensus and builds." · window mid-build
4. The result: "Outputs that are sourced and dated." · finished window
5. End card: Sourced. Dated. *Rerunnable.* · The average of 1,200+ expert forecasts, behind every budget, briefing and report. · Book a demo →

The working title **"Consensus AI"** is not approved. Do not use it on any still.

## 5. Design system

| Item | Value |
|---|---|
| Navy (text, buttons, dark panels) | `#13234B` |
| Orange (accent, Consensus marker, button) | `#E8792B` |
| Light blue (highlights on dark) | `#45AAE6` / `#7CC4F0` |
| Light background | gradient `#F7F9FD` to `#E4EAF4` |
| Dark background | gradient `#16306A` to `#0A1630` |
| Typeface | The reference uses Inter as a stand-in. Use the FocusEconomics brand typeface if it differs |
| Headline highlight | The key phrase is blue (`#2B5A9C`) on light and light blue on dark. Weight 800, tight tracking |

**Always present:** "AI Ready" mark top-left (the dot-with-ticks symbol plus the words). FocusEconomics logo (navy on light, white on dark), top-right on square and portrait formats, bottom-left on 16:9. Use the supplied files `focuseconomics-logo-navy.png` and `focuseconomics-logo-white.png`. **Never retype or redraw the logo.** "Illustrative · figures are placeholders" in small grey text.

**Light and dark:** every format in folders 01 to 05 exists in both. The dark version swaps the logo to white, dots to light blue, and the AI window to a dark theme (section 6).

## 6. Realism specification

**Goal:** each still should look like a real screenshot of a real product in use, not a diagram. The figures stay as placeholders, so realism comes from everything around them.

1. **Real anatomy.** Show the AI as a **window**: browser chrome (three dots, address pill such as `claude.ai/new`), a title row ("2027 budget assumptions"), a user message bubble, a **tool-call chip**, the assistant reply, a result card, and a **composer bar** ("Reply to Claude…" with a round send button). Copy the structure of the real products. Do **not** use Claude or ChatGPT logos or artwork. Recreations only, until brand and legal approve.
2. **Claude-style theme (light):** page `#F6F2EA`, chrome `#EFE9DD`, result panel `#FFFDF9`, user bubble `#ECE5D6`, accent `#C96442`, serif for "What should we build today?". **Dark:** page `#262624`, panel `#30302E`, text `#F1EFE9`, accent `#E0825F`.
3. **ChatGPT-style variant** (use for at least one carousel card or mockup so both products are shown): white page, grey sidebar, black accents, sans-serif only, rounded "Ask anything" composer. It must look clearly different from the Claude-style window.
4. **The prompt is specific and believable:** "Build our 2027 budget assumptions for Spain, Mexico, Brazil and Germany. Save it as a template so we can rerun it." Do not use "User", "John Doe" or lorem ipsum.
5. **Tool-call chip:** green tick + "**FocusEconomics** · Consensus Forecast · 4 markets returned". While building: spinner ring (orange) + "getting 4 markets…".
6. **Reply line:** "Here are the 2027 assumptions. Every row uses the Consensus Forecast and shows its report date."
7. **Result card:** Spain forecast panel (label CONSENSUS, big `[X.X]%`, "Spain · Real GDP growth, 2027", `[N]` forecasters, dot plot) above the **Budget assumptions** table: Market · Consensus · Low · High · Report date; rows Spain, Mexico, Brazil, Germany; header buttons **Copy** and **Export .xlsx**; footer "Source: FocusEconomics Consensus Forecast · sourced and dated".
8. **Show process, not only the result.** The "build" stage has the spinner chip, a typing cursor after the reply, two rows filled and two rows as grey skeleton bars. The "ask" stage shows the empty-state title and the prompt in the composer with a cursor.
9. **Dot plot (signature visual):** each dot is one expert forecast. Use uneven column heights `[1,1,3,2,5,8,6,7,4,3,2,1,2,0,1]`, an axis, an **orange Consensus marker**, and labels Low [A]% · Consensus · High [B]%. Never a perfect pyramid. Keep the three labels from touching.
10. **Output has a home.** Results appear as a table, note, slide or dashboard inside a window or document, never as a floating card.
11. **In-context mockups (folder 07):** show the assets where they will live: website landing page (use the real site-header capture), LinkedIn post, carousel and sponsored ad, email in an inbox, A4 one-pager in a PDF viewer, deck cover. Believable context text, simplified interfaces, placeholder follower counts.
12. **Consistent across assets:** same prompt, same table, same markets, same chips everywhere, so the set feels like one session.
13. **Light imperfection helps:** uneven dots, a cursor in the composer, a half-built table. Perfect symmetry looks fake.

**Never:** floating cards without a window; clipped or overflowing text (check every asset at 100%); symmetric dot plots; real logos of Claude or ChatGPT; invented numbers.

## 7. Deliverables

Same folders and sizes as the 9 Dec package. Filenames: `YYYY-MM-DD_AI-Ready_<asset>_<light|dark>_<WxH>.png`.

| Folder | Content | Files |
|---|---|---|
| 01_masters_1920x1080 | master key visual, light and dark | 2 |
| 02_linkedin_1200x1200 | LinkedIn post, light and dark | 2 |
| 03_landing-hero | desktop 1920×800 and mobile 768×1024, light and dark | 4 |
| 04_carousel_1080x1350 | 6 cards, light and dark | 12 |
| 05_ad-email-sales | link ad 1200×627, email header 1200×400, A4 sales cover 1240×1754, light and dark | 6 |
| 06_teaser-storyboard | 5 frames 1080×1080 and one storyboard sheet 2980×900 | 6 |
| 07_mockups_in-use | website, LinkedIn, email, sales (1920×1080) | 4 |

Also deliver an overview PDF (all stills, labelled) and a short README listing the open points.

## 8. How the reference was built

All stills come from one HTML file (`source/kit.html`) with components: `win()` for the AI window (stages ask, build, result), `compare()` for the open-web comparison, `outputs()` for the four cards and `dots()` for the dot plot. Each format is a layout that places the components. Playwright screenshots each layout at its exact size (`kit.html?f=<format>&t=<light|dark>`). The mockups come from `source/mock.html`, which reuses the rendered stills. You can reuse this, or rebuild it in Figma. Change the copy in one place and re-render every format.

## 9. Open points (not final)

1. "1,200+" as the number behind the average, and that the Consensus is that average (Product to confirm).
2. "Sourced and dated" on every figure.
3. Which indicators the connector returns (GDP, inflation, exchange rates).
4. Wording "Many experts, not one opinion" and "Many experts. One number." (approved direction, not final).
5. Brand and legal approval for the recreated Claude and ChatGPT interfaces and the "Works with" chips.
6. Call to action: "Book a demo" or early-access waitlist.
7. The "Consensus AI" name.

## 10. Checklist before you send

- [ ] "Consensus" has a capital C everywhere
- [ ] No banned phrase (section 3)
- [ ] No Route A / Route B labels, no "Build with the consensus"
- [ ] Real logo files used, correct colour for the background
- [ ] Placeholders styled, "Illustrative" line present
- [ ] Every AI window has chrome, prompt, tool chip, reply, table and composer
- [ ] Dot plot uneven, labels do not touch
- [ ] Nothing clipped at 100%
- [ ] Light and dark both delivered, sizes exact
- [ ] Same prompt, table and markets across all assets
