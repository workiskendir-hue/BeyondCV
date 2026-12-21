# BeyondCV (instructions for Codex and other agents)

- To build someone's site, follow `.claude/skills/beyond-cv/SKILL.md` and its references, stage by stage.
- Personal content goes only to `me/` (profile, photo, logos, CV) and raw sources to `private/` (git-ignored). Never edit `example/` to make a personal site; it is the fictional demo.
- Never invent numbers, quotes or achievements. Ask, or leave it out.
- After changes: `node build.mjs && node scripts/check.mjs`; for engine changes also `npm test`.
- Publishing, pushing, DNS and search-engine submissions need an explicit go-ahead. The person types passwords and codes.
- No runtime dependencies. Keep the generator plain Node 20.
