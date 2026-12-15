---
name: collection-reuse
description: Use when the user types /collection-reuse or asks to pull references from their collection (从收藏夹找参考) while designing, coding, making a video or writing a prompt: pick up to 3 saves, cite their links, apply them, mark them used.
---

# Collection Reuse · 收藏夹复用

The collection page handles **saving**. This skill handles **using**: it brings your own saves into whatever you're making, cites where each idea came from, and records that it was used.
收藏夹负责「存」，这个 skill 负责「用」：把你存过的参考带到正在做的作品里，标清每个想法的出处，并记下它被用过。

## Setup · 设置（do this once · 只需一次）
Replace the two placeholders below with your own collection page. Find both in the page's claude.ai link, or ask Claude: "What's the slug of my Collection artifact?"
把下面两个占位符换成你自己的收藏夹页面。

- Collection page · 收藏夹页面: `<YOUR_COLLECTION_URL>` (e.g. https://claude.ai/artifact/…)
- Artifact slug: `<YOUR_ARTIFACT_SLUG>`

## Where the data lives · 数据在哪
- `items`: one doc per save · 每条收藏。Fields 字段:
  - id, title / titleEn, note / noteEn, tags / tagsEn, category, refPoints (叙事 / 交互 / 视觉 / 技术 / 玩法/机制 / 商业), url, source, status (待看 / 看过 / 用过)
  - body: study notes, content only · 学习笔记，只写内容本身
  - p: takeaways · 借鉴点 `[{k: concepts 概念词, z: 中文, e: English, check: true if it has a number, CSS, named pattern or do/don't pair 可检查}]`
  - gaps: what's missing (video not seen, tool name unknown) · 缺什么
  - mine: the owner's private notes · 主人自己的用法。Read for context, never quote it into shared work or send it elsewhere · 可以参考，不引用、不外传
  - usedIn: `[{to, at, prev}]` where it was used, date, status before · 用在哪、日期、之前的状态
  - todo, install (install command when the save is itself a skill or MCP · 来源本身是 skill 时的安装命令), sameAs (fully covered by another save · 被哪条完全覆盖), archived (skip it · 跳过)
- `sites`: reference websites · 参考网站 (name, url, desc, group)
- Read with the claude-artifacts `db_list` tool (use `as_file` when large); write with `db_write`. If it can't be read, say so plainly. Never fill in from memory.
  用 db_list 读、db_write 写。读不到就直说，不凭记忆编。

## How to cite · 怎么标注出处
Every reference shown or used carries its links · 每条参考都带链接：
```
[title 标题] · #id
Source 原链接: <item.url>  (none → "uploaded file, no link · 上传的文件，无链接")
In collection 收藏夹: <YOUR_COLLECTION_URL>
```
When a reference ends up in the work, leave a trace there too · 用进作品时，作品里也留痕迹：
- code 代码: a short comment, e.g. `/* Ref: Agent status card #n09 — segmented progress + timer */`
- design / video / prompt: one line in the project's decision log · 决策日志里加一行: "Borrowed from [title] #id: [the idea] · 借鉴了 [标题]：[借鉴点]"

## Steps · 步骤

### 1. Understand the task · 弄清楚在做什么
From the conversation, work out what is being made (component, screen, motion, video, copy, prompt), for whom, and where it's stuck. Don't ask yet; uncertainty is handled in step 3.
从对话判断正在做什么、给谁用、卡在哪。先别问，不确定的情况在第 3 步处理。

### 2. Read everything, rank candidates · 读全部收藏，排候选
Judge each save on title + category + refPoints + tags + note + body + takeaways (`p`) together, never title alone. Prefer saves whose takeaways solve the **same kind of problem** (not just the same category), have concrete study notes, and haven't been used yet. Skip `archived`; when a save has `sameAs`, use the fuller one it points to.
用标题、分类、参考点、标签、备注、学习笔记和借鉴点一起判断。优先借鉴点「解决同一类问题」的、笔记具体的、还没用过的。跳过已归档的；有 sameAs 的用它指向的那条。

### 3. Decide how sure you are · 判断有多确定
Pick exactly one of three modes · 三种情况选一种：

**A. Clear match · 明确匹配** — the task is clear, and at least one save's notes describe a concrete technique for this exact problem.
→ Show up to 3 references (fewer if only 1–2 truly fit), each cited, then go to step 4.

**B. Not sure · 不确定** — any of these · 以下任一情况：
- the task is vague, or could go several directions · 任务模糊，或有好几个方向
- matches are only on category or tags, not on a concrete technique · 只在分类或标签上对得上，笔记里没有具体做法
- the best candidates have `gaps`, empty notes, or are videos judged only from notes · 最好的候选有「内容不全」、笔记为空，或是只能靠笔记判断的视频
- several saves fit equally well and point in different directions · 好几条差不多合适，但方向不同

→ Do **not** apply anything yet. Give · 先**不要**用进作品，而是给：
  1. the collection link, to browse yourself · 收藏夹链接
  2. the 3 best guesses, each cited, with one line on **why you're unsure** · 最看好的 3 条，每条说明**为什么不确定**
  3. one question that would settle it, e.g. "Calmer or more playful?" · 一个能帮你拿主意的问题
  Wait for the pick, then go to step 4.

**C. No match · 没有合适的** — nothing in the collection addresses this.
→ Say so plainly, give the collection link, suggest what kind of reference is worth saving next time, then continue the task without one.

### 4. Show each reference like this · 每条这样写
```
① [title 标题] · #id
Why it fits 为什么合适: one line, about this task
Borrow this 借鉴这一点: one concrete technique, starting from the save's takeaway `p` (e.g. "segmented progress bar + timer, past tense when done"), never "its overall style"
Where it goes 用在哪: which part of the current work
Source 原链接: <url> · In collection 收藏夹: <YOUR_COLLECTION_URL>
```

### 5. Apply it · 用进作品
Apply the chosen ideas in the actual design, code, video or prompt, and leave the citation trace. Borrow the technique, never the original's brand, copy or assets.
把借鉴点真正用进作品并留下出处。只借做法，不搬原作的品牌、文案和素材。

### 6. Write back · 写回收藏夹
Ask once: "Mark these as used? · 这几条记为用过吗？" After a yes, for each: append `{to: <the task>, at: <YYYY-MM-DD>, prev: <status before>}` to `usedIn` and set `status` to 用过 (the same format the page's 「用上了」 button writes). Then report "Used X / total · 用过 X / 共 N 条".

## Merge into a skill · 并进 skill
Some takeaways are rules, not just inspiration. When the collection holds **≥3 takeaways on the same concept, from ≥2 saves, with ≥2 of them checkable**, offer (don't do it unasked) to turn them into a skill:
有些借鉴点是规则，不只是灵感。同一个概念攒够 **≥3 个借鉴点、来自 ≥2 条收藏、其中 ≥2 个可检查** 时，主动提议（不要自己做）把它们写成 skill：

1. If an existing skill's description already covers the concept, add to it; only otherwise draft a new one. · 已有 skill 覆盖这个概念就追加，没有才新建。
2. Write each rule in your own words with its source `#id`; never copy paid or closed content (fan-group sheets, in-app downloads). · 每条规则自己的话写、带来源 #id；付费或封闭内容只记链接。
3. When two saves disagree on a number, list both and pick one with a reason. · 数值冲突时两条都列出来，选一条并写理由。
4. After the user confirms, write the skill and mark the sources used with `to: <skill name>`. · 确认后写入，来源条目记为用过，`to` 写 skill 名。

Inspiration-only saves (no checkable takeaway) stay in the collection for refinding. If a save is itself a skill or MCP, point to its `install` command instead of rewriting it.
只有灵感、没有可检查借鉴点的收藏留在收藏夹里等找回。来源本身就是 skill 的，给出 install 命令，不改写。

## Rules · 规则
- Only real saves from the collection; always cite title, #id and links. · 只用收藏夹里真实存在的条目。
- Never invent content, authors or numbers a save doesn't contain. · 不编造。
- Never more than 3. A list sends you back to scrolling. · 最多 3 条。
- When unsure, ask instead of applying a guess. · 不确定时先问。
