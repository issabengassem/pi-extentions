# Pi Workspace Starter

A project-local setup for the [Pi coding agent](https://pi.dev/). It keeps the terminal theme, TypeScript extensions, and workflows together without changing your global Pi settings or choosing a model for you.

## Start here

You'll need **Node.js 24+**, **npm**, and **Pi** on your PATH. The setup was tested with Pi **1.12.0**. Git is needed for code undo and redo.

From the directory containing this README:

```sh
npm ci
npm run setup
npm run check
npm start
```

When Pi asks whether to trust the project, approve it if you've reviewed the local extensions. They run with your user permissions. If Pi is already open in this folder, use `/reload` after setup, or restart if this session hasn't trusted the project. Your existing logins still work: use `/model` to switch between providers, or `/login openai-codex` to connect Codex for the first time.

## Where to make changes

| Location | What to edit |
| --- | --- |
| [`.pi/settings.json`](.pi/settings.json) | Startup defaults. Set `theme` to `system` to follow your terminal, change `defaultThinkingLevel` to adjust reasoning, or set `hideThinkingBlock` to `false` to show thinking blocks. |
| [`.pi/extensions/`](.pi/extensions/) | TypeScript extensions. Each folder's `index.ts` is its entry point. To disable one, move its folder outside `.pi/extensions/` and run `/reload`. |
| [`.pi/themes/`](.pi/themes/) | Theme JSON. To make your own, copy `hypr-waves.json`, give the file and its `name` the same new name, and select it in `.pi/settings.json`. |
| [`.pi/workflows/`](.pi/workflows/) | Runnable YAML workflows, named by filename. Start with `orient.yaml`. The upstream pipeline sample is in the workflow extension folder for reference only. |
| [`tools/`](tools/) and [`package.json`](package.json) | Local npm tools and scripts. `npm run check` type-checks the setup tools and checks the settings, selected theme, and workflow dependency. |

## Try it in Pi

| Command | What it does |
| --- | --- |
| `/btw Where do I change the theme?` | Opens a temporary side chat using the current model and conversation context. It has read-only tools and doesn't add the answer to the main conversation. `/side` is an alias. |
| `/memory show` | Shows persistent notes. The extension stores notes under `~/.pi/memory/` and adds them to the model prompt. Don't put secrets there. Use `pi --no-memory` to disable injection and automatic review for a run. |
| `/undo` and `/redo` | Restore code and conversation state for a Pi-recorded turn. Requires a Git worktree. Conflicting files are skipped by default, and ignored files are not snapshotted. |
| `/workflow` | Lists workflows. Try `/workflow orient Where are the editor settings?`, or ask the agent to run `orient` using `workflow_run`. Running a workflow uses your selected model unless the workflow specifies another. |
| `/fast status` | Checks priority mode. `/fast on` only affects the GPT‑5 models explicitly listed in [`fast-mode/state.ts`](.pi/extensions/fast-mode/state.ts); it doesn't affect GPT‑6.2 Sol or DeepSeek. |

Run `/reload` after editing local extensions, themes, or workflows. Restart Pi if a change to startup defaults doesn't show up in the current session. Commit both npm lockfiles when intentionally updating dependencies: the root one covers the setup tools, and the workflow extension has its own runtime lockfile.

## What's deliberately left out

- **Subagents:** the upstream implementation needs Linux cgroups and Bubblewrap; it doesn't run on native Windows.
- **Firecrawl:** the upstream default points to the author's private LAN. Only enable it with an endpoint you control or trust.
- **Image generation and usage UI:** these read the Codex OAuth token and call ChatGPT backend endpoints. This starter leaves both out, along with the separate tool-display plugin, so the default setup doesn't add those integrations.

The bundled extensions and Hypr Waves palette are based on [h4ni0/pi](https://github.com/h4ni0/pi/tree/610ae5690ff7578f49f6d460a20287955d1beabb). See [the upstream MIT license](LICENSES/h4ni0-pi.txt).
