# AI Ready campaign: revised copy and realism spec

Internal proposal. Covers the two intern videos:
- **Brief walkthrough** (70s): key visual, Route A and B, formats, in-use mock-ups
- **A normal day with AI Ready** (59s): product demo

Figures stay as placeholders (`[X.X]%`, `[A]%`, `[Mon YYYY]`) because these are proposal assets. The placeholders are fixed. The realism work is in the UI, motion and context.

---

## 1. Copy rules for every frame

1. **Lead with the benefit and name the platforms in the first 3 seconds.** The viewer must learn that Claude and ChatGPT can now use FocusEconomics forecasts.
2. **Define the Consensus before using it.** Headline in plain language, then define "Consensus Forecast" in the subline, then use "the Consensus" as a brand term.
3. **Always capitalise "Consensus"** (headlines, end cards, captions, LinkedIn and web mock-ups).
4. **Cut "One source, many builds".** If the idea is needed, say it concretely: *briefings, dashboards, scenarios and reports, all from the same Consensus data.*
5. **No unexplained jargon on screen.** "Route A/B", "Arne review", "data block" and "builds" stay in internal slide tags only, never in audience-facing headlines.

### Core copy

| Element | Copy |
|---|---|
| Headline | **Your AI, now with the forecasts of 1,200+ economists.** |
| Subline | The FocusEconomics MCP server connects Claude and ChatGPT to the **Consensus Forecast**, the combined view of 1,200+ economists across 198 economies. Every figure is sourced and dated. |
| Hook (short formats, social) | Stop guessing where your AI's numbers come from. |
| Demo intro | From opening FocusEconomics to a budget table your team can rerun. |
| Tagline (end card) | Build with the Consensus. |
| Platform line | Works with Claude and ChatGPT. |

To verify before sign-off: "1,200+ economists" and "198 economies" come from the intern's website mock-up, and "sourced and dated" is inferred from the report-date field in the UI. Check both with the product team.

---

## 2. Demo video (59s): revised storyboard

| Time | On screen | Caption / copy | Change from current |
|---|---|---|---|
| 0–4s | Title card | **Your AI, now with the forecasts of 1,200+ economists.** Sub: *From opening FocusEconomics to a budget table your team can rerun.* | Benefit is stated up front. Claude and ChatGPT logos appear. |
| 4–9s | Split frame: an AI answer with no source, then the same question answered from the Consensus Forecast | *Stop guessing where your AI's numbers come from.* | New. Shows the value before any set-up. |
| 9–17s | Connector set-up, sped up | *Connect once. Sign in with your FocusEconomics account.* | Condenses today's site visit, connector and sign-in (about 20s) into one beat. The site-visit scene is cut. |
| 17–25s | Prompt typed into the AI workspace | *Build our 2027 budget assumptions for Spain, Mexico, Brazil and Germany.* | Same prompt, earlier. |
| 25–40s | Agent steps tick off, the Consensus distribution graphic appears, the table fills row by row | *Sourced from the Consensus Forecast. Every row dated.* | The payoff arrives at about 25s instead of about 40s. |
| 40–50s | "New survey published", the table reruns, the date changes | *A new survey is published. Rerun the same table.* | Kept, with the benefit line made explicit. |
| 50–59s | End card | **Build with the Consensus.** *Works with Claude and ChatGPT.* CTA | The "1 Connect / 2 Build / 3 Rerun" row becomes "Connect. Ask. Rerun." The end card now closes on a message. |

Drop the "09:00 / 09:05" clock chips. They add nothing for the viewer. If a time cue is wanted, use the step labels (Connect, Ask, Rerun).

---

## 3. Brief walkthrough (70s): revised copy per section

| Section | Current | Revised |
|---|---|---|
| Key visual | Build with the consensus. / From asking AI for a number to building on the data. | **Your AI, now with the forecasts of 1,200+ economists.** / The FocusEconomics MCP server connects Claude and ChatGPT to the Consensus Forecast. |
| Route A (internal tag stays) | One source, many builds. / One FocusEconomics data block feeds everything a team builds with AI. | **One Consensus. Briefings, dashboards, scenarios and reports.** / Everything your team builds with AI starts from the same sourced, dated Consensus Forecast. |
| Route A steps | The data block / The connector / The builds | **The Consensus Forecast / The connection / What your team builds** |
| Route B (internal tag stays) | Built with the consensus. / A team's AI workspace, mid-build. | **Built with the Consensus.** / Your team's AI workspace, building from the Consensus Forecast. |
| Route B steps | Connect / Pull the forecasts / Build the work | **Connect / Pull the Consensus / Build the work** |
| Formats and Proposal slides | Internal inventory | Keep as internal slides. Fix capitalisation, and use the revised headline in every thumbnail. |
| In-use: website, LinkedIn, sales | Headlines use lowercase "consensus" | Replace with the revised headline and subline. The LinkedIn post copy should open with the hook line. |
| Stats end card | 2 routes / 9 formats / 40 pieces, then tagline | Fine for the internal review, but end on **Build with the Consensus.** plus **Works with Claude and ChatGPT.** |

Smaller changes:
- Every "consensus" becomes "Consensus" (key visual, end cards, page copy, LinkedIn and sales mock-ups).
- The Route A "MCP connector · API" tag should read "Connected through the FocusEconomics MCP server."

---

## 4. Realism spec

### UI
- **Recognisable Claude and ChatGPT screens**, not a generic chat. Make two versions (one per platform) and show both in the campaign, because the pitch is that it works in either.
- **Show the connector working**: a tool-call chip such as "Used FocusEconomics", expandable, then a short loading state before results. This is what a real session looks like.
- **Real window chrome**: browser tabs, address bar, favicon, a plausible side panel and conversation history.
- **Use the actual focus-economics.com UI** for the website scenes. The intern's recreation drifts from the live site.
- **Show the output where it lands**: the table pasted into Excel or Google Sheets, a slide in a deck, a message in Slack. A team "rerunning" a table should look like real work, not a floating card.

### Data visuals (placeholders stay)
- Keep `[X.X]%`, `[A]%` and `[Mon YYYY]` but style them consistently, for example in brackets with a subtle tint, so they read as deliberate template fields rather than blanks.
- Add a persistent label: **"Illustrative. Figures are placeholders."**
- **Make the Consensus distribution graphic irregular.** The current dot plot is a perfect pyramid, which looks synthetic. Real forecaster distributions are lumpy and sometimes skewed, so a slightly uneven spread will read as real.
- Include source and date footnotes, units, and a "low / consensus / high" structure on every table. Real tables carry these.

### Motion
- Typing at human speed with small pauses, and a cursor that eases rather than snapping.
- Text streaming into the response, not appearing instantly.
- A realistic tool-call delay of 1–2s, with skeleton loaders, so the speed feels earned rather than instant.
- Table rows filling in sequentially, with a checkmark animation per agent step.
- Hover and focus states on buttons and inputs.

### Context for the social and sales assets
- Mock the LinkedIn post, sales one-pager and landing page inside real-looking surroundings (feed, email client, browser) rather than floating on a flat background.
- Optional: one human-context image, such as an analyst at a desk with the AI workspace open. Helps the key visual feel less abstract.

---

## 5. Open items

1. Confirm "1,200+ economists", "198 economies" and "sourced and dated" with the product team.
2. Confirm the set-up claim ("connect once, sign in with your FocusEconomics account") and whether to say how long it takes.
3. Confirm whether both Claude and ChatGPT are live at launch, since the videos show them as equals.
4. Decide whether the Claude and ChatGPT UI recreations need brand or legal sign-off before the proposal circulates.
