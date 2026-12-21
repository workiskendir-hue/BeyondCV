# BeyondCV

[Русская версия](README.ru.md) · [Download ZIP](https://github.com/workiskendir-hue/BeyondCV/archive/refs/heads/main.zip) · [Interview guide](skills/beyond-cv/references/interview.md)

**Give hiring teams a way to explore the decisions behind your CV.** BeyondCV turns a single profile file into a static portfolio with individual case studies and a print layout. A guided interview skill helps you write it in Claude Code or Codex.

> **CV** · Improved application completion by five percentage points.
>
> **Case** · People stopped at the upload screen. Four out of six opened a calculator before choosing a file. We postponed the upload redesign and showed total borrowing costs first. Completion rose from 46% to 51% in a four-week test. We still needed to check repayment quality.
>
> Fictional example from the included portfolio.

## Try it

Get [Node.js](https://nodejs.org/) 20 or later. Download and unzip this project, then open the folder containing package.json in your coding assistant. No npm install, database or API key is needed for the generator. Your AI tool has its own access requirements.

**Prefer plain language?** Paste this prompt into the assistant:

> Read skills/beyond-cv/SKILL.md. Run the fictional demo and show me the result. Then run npm run setup. Interview me about one decision from my redacted CV, up to three questions at a time. Draft an English profile, flag anything unverified, and build a local preview. Do not publish or commit my data.

**Prefer a terminal?**

~~~sh
git clone https://github.com/workiskendir-hue/BeyondCV.git
cd BeyondCV
node build.mjs
~~~

Open **dist/index.html** locally. Or run **npm start** and visit http://127.0.0.1:4173/ (Ctrl+C stops it). Rebuild after editing. The demo includes two fictional cases in English and Russian.

## Make it yours

1. Run **npm run setup**. It creates a blank profile.json, private/ and project-local skill copies under .claude/skills and .agents/skills. Existing files are kept. Start a new assistant session in this folder if necessary.
2. Put a redacted CV or plain text in private/. Ask Claude Code to use **/beyond-cv** or Codex to use **$beyond-cv**. If a shortcut is unavailable, ask it to read [SKILL.md](skills/beyond-cv/SKILL.md) directly.
3. Review the facts and write only approved content to profile.json. You can also edit it manually using [the field guide](docs/profile.md) and [example.json](example.json). Choose blue, paper or ink. Keep flow off unless the example lending animation fits your work.
4. Run **node build.mjs** again. Open dist/index.html and check the links. Choose Save CV and select Save as PDF in the browser print dialog.
5. Check [privacy](docs/privacy.md) and [publish only dist/](docs/deploy.md). A deploy straight from this public repository will show the demo.

The skill is a set of instructions for an existing assistant. The static site never sends your CV to an AI service. Review your assistant's data settings before sharing source material.

## Contributing

Run **npm test**. Include a fictional example and explain the hiring question your change helps answer. Please keep real CVs, customer data and internal numbers out of issues and pull requests.

[MIT](LICENSE)
