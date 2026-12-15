# Collection: save → refind → reuse

> Designers save taste on their phones, but create with AI on their laptops.
> This is the bridge: your saves become memory your AI tools can actually use.

I save design references on Xiaohongshu, TikTok and the web, meaning to use them later. In four weeks I saved 56 references and used **0** of them. They were scattered across platforms, hard to find without remembering a title, and never there when I was actually designing with AI. With this tool, 9 of them are now marked used, most of them merged into Claude skills I work with every day.

This repo has three layers:

| Layer | What it does | Where |
|---|---|---|
| **Save** | Paste a link or drop a video or screenshot. Claude titles it, files it, writes study notes and 1–3 **takeaways**: concrete things to borrow, each marked "checkable" when it has a number, a CSS rule or a named pattern. It also writes English fields, notes what's missing, and keeps your own "how I'd use it" notes in a private field. | `index.html`, the collection page |
| **Refind** | At the top of the page, describe what you're working on, e.g. "a loading state for an AI feature". It returns 3 saves, not a list, each with why it fits and one thing to borrow. "Used it" moves the **Used X / N** counter. Below that, all your saves scroll endlessly. | `index.html`, 找回参考 / Find a reference |
| **Reuse** | Inside Claude, type `/collection-reuse` while you're making something. It pulls up to 3 saves into the work, cites their links, applies the idea and marks them used. When it isn't sure, it hands you the collection link and 3 candidates, and asks. When enough takeaways agree on one concept, it offers to merge them into a skill. | `skills/collection-reuse/SKILL.md` |

The user flow, matching logic and data fields are in [`docs/how-it-works.md`](docs/how-it-works.md). The design process (pain points, what v1 got wrong, what changed in v2) is in [`docs/design-process.png`](docs/design-process.png).

## Install (about 5 minutes)

You need a [claude.ai](https://claude.ai) account that can publish artifacts.

1. **Download** this repo.
2. **Publish the page in your own Claude.** Follow [`INSTALL_PROMPT.md`](INSTALL_PROMPT.md): attach `index.html`, paste the prompt, and Claude publishes it with a private database that only you can write to. Attach `examples/seed.json` too if you want 8 sample references to try it.
3. **Add the skill.** Put your page's link and slug into `skills/collection-reuse/SKILL.md`, then add the folder as a skill in Claude. Type `/collection-reuse` while you work.

## Where it stops today

- **It runs on Claude.** The page uses Claude's artifact database, uploads and model calls, so it works only inside claude.ai. That's also why anyone can run it: it uses your Claude, not mine. When Claude isn't available, refinding falls back to offline keyword matching, and you can switch to offline-only to compare.
- **No API keys or local models in the page.** Artifact pages can't call other hosts, so a bring-your-own-key or Ollama version would need a separate static page. The skill route already works with whatever model your agent uses.
- **Capture still needs a laptop.** Xiaohongshu links can't be fetched from the page; you ask Claude in chat to "process the collection" (处理收藏夹), which uses a browser. Saving straight from a phone share sheet is the next thing I'd build.
- **Long study notes stay in the language they were written in.** The interface switches between 中文 and English, and titles, summaries, tags and takeaways have both.

## Files

```
index.html                        the collection page (save + refind), 中 / EN
skills/collection-reuse/SKILL.md  the reuse skill (中英双语)
examples/seed.json                8 sample references (public resources)
docs/how-it-works.md              user flow, matching logic, data fields
docs/design-process.png           design process board: pain points, v1 review, next steps
tools/offline-match-check.js      run with node after changing offline matching
INSTALL_PROMPT.md                 the prompt that publishes the page in your Claude
```

Built by me with Claude, as a personal tool, then extended for the Palantir Product Design Show & Tell.
