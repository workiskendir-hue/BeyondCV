# BeyondCV (instructions for Codex and other agents)

This is Nurkhan Iskendir's live site (nurkhan-iskendir.pages.dev), open-sourced as a template.
- To make it someone else's site, follow `.claude/skills/beyond-cv/SKILL.md` stage by stage; `references/file-map.md` says where each piece of content lives.
- Raw sources go to `private/` (git-ignored). Never invent numbers, quotes or achievements: ask or leave out.
- Keep the design unless asked. After edits run `node build.mjs` and check the pages; before publishing `npm run check:leftovers` must be clean.
- Publishing, pushing, DNS and search-engine submissions need an explicit go-ahead. The person types passwords and codes.
- No runtime dependencies; plain Node 20.
