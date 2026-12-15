# How it works

A save counts as used in one of two ways: you refind it for a task and press **Used it**, or its takeaways get merged into a skill.

## User flow

```mermaid
flowchart LR
  A[See a reference<br/>Xiaohongshu, web, video] --> B[Save it<br/>＋ Add, or 处理收藏夹 in chat]
  B --> C[Auto-organise<br/>notes, takeaways, English]
  C --> D[(Collection)]
  T[Write what you're working on] --> R[3 references<br/>Claude or offline]
  D -- picks from --> R
  R --> Q{Used it?}
  Q -- no, show others --> R
  Q -- yes --> U[Record where it was used<br/>status → used, counter +1]
  K[Same concept: 3+ takeaways<br/>from 2+ saves] --> S[Merge into a skill<br/>after you confirm]
  S -- also counts as used --> U
```

1. **Save.** Click **＋ Add** and paste a link or drop a video or screenshot. For Xiaohongshu links, ask Claude in chat to "process the collection" (处理收藏夹); it fetches them with a browser.
2. **Organise.** Claude writes the title, category, study notes, 1–3 takeaways and the English fields. What it couldn't see goes into `gaps`; ideas for your own projects go into the private `mine` field.
3. **Refind.** When you're working on something, write one line at the top of the page. You get at most 3 saves, each with why it fits and one concrete thing to borrow. **Show others** skips ones you've seen; if nothing fits, it says so instead of padding the list.
4. **Use.** **Used it** records the task and date on the save and moves the **Used X / N** counter. Press again to undo.
5. **Reuse.** In Claude, `/collection-reuse` brings saves into the work with citations. Once one concept has 3+ takeaways from 2+ saves (2+ of them checkable), it offers to merge them into a skill.

With no task in mind, scroll down: every save is in an endless grid with search, tabs (All / Videos / Sites / To process) and filters by category and what to learn.

## Matching

Both paths return the same thing: up to 3 saves, a reason and a takeaway each. Only saves with takeaways that aren't archived are considered.

**Claude.** The page sends a one-line-per-save catalog (id, title, category, reference points, tags, first 110 characters of the note, takeaways) and asks for JSON only. Study notes and private notes are never sent. In English mode it writes the reason and takeaway in English. Timeout: 60 s.

**Offline** (no AI call):

1. **Tokens.** Chinese is split into two-character pieces, English into words; filler words (的, 了, for, the…) are dropped.
2. **Synonyms.** A built-in list of about 30 groups of general design words, Chinese and English. If the task mentions 加载 it also searches 进度, 等待, loading. The list isn't tied to anyone's saves.
3. **Field weights.** Takeaway concepts and tags ×2, title ×1.5, takeaways ×1, note ×0.7, in both languages.
4. **Coverage.** Each extra group of words a save matches adds 50%.
5. **Threshold.** Score ≥ 3 and ≥ 40% of the top score; otherwise it says nothing fits.

After changing the list or weights, run `node tools/offline-match-check.js`; it prints `checks ok` if the sample cases still pass.

| Task | Offline result on the 8 sample saves |
|---|---|
| 给 AI 功能设计加载状态 | Agent status component, Motion Lab |
| 给 App 做空状态和报错提示 | Empty states |
| 设计智能手表的心率提醒 | nothing fits (correct) |
| Design loading states for an AI feature | Interaction details, Agent status component |

## Data

Each save is one document in `items`.

| Field | What it holds |
|---|---|
| title / titleEn, note / noteEn, tags / tagsEn | title, one- or two-line summary, content tags, in Chinese and English |
| category | one of 12, e.g. 设计技巧, 视频风格, UI 组件库, 求职与比赛 |
| refPoints | what to learn from it: narrative, interaction, visual, tech, mechanics, business |
| status | 待看 to watch / 看过 seen / 用过 used |
| body | study notes in Markdown, content only |
| p | takeaways: `{k concepts, z Chinese, e English, check}` |
| mine | your private notes; never sent to a model or shared |
| gaps | what's missing |
| usedIn | `[{to, at, prev}]`: where it was used, date, status before |
| todo, install, sameAs, archived | to-dos, install command for saves that are skills, "fully covered by", left out of matching |
| url, source, media, createdAt, fetchStatus, fetchNote | link, source, covers and videos, date saved, fetch state |

## Decisions

| Decision | Why | Gave up |
|---|---|---|
| Show 3, not a ranked list | A list sends you back to scrolling; 3 is enough to decide | a full ranked list |
| The unit is a takeaway, not a save | "Useful reference" isn't actionable; "segmented progress bar + timer" is | listing many points per save |
| AI only matches and explains | Saving and notes already work; the missing step was "how does this relate to what I'm doing now" | having AI rewrite or reorganise the collection |
| Offline fallback with a general synonym list | Works for anyone's collection without Claude, and says when it's offline | a dictionary tuned to one person's saves |
| Count "used", not "saved" | Saving more says nothing; using says it worked | save counts, view counts |
| Private notes in their own field | Lets the collection be shared or sent to a model without your project notes | stripping them with regex at export |
