---
title: "OpenCode Zero-Budget Workshop"
subtitle: "Ship real work with OpenCode + DeepSeek V4.1 Flash Free — for $0"
description: "A three-to-four hour hands-on workshop: install OpenCode, learn the TUI, and ship a tested change with a free model — no API key, no credit card."
publishedAt: 2026-12-08
tags: ["AI", "Tooling", "OpenCode", "Workshop"]
featured: true
lang: en
---

> **Cost: $0.** No subscription. No API key. No credit card.
> You need a computer, a terminal, Git, and about 3–4 hours.

Written for **OpenCode V2 (2.x)** and verified against the free model catalog on **2026-12-08**.

> If a tutorial uses `permission`, `bash`, or `task`, it is teaching OpenCode V1.
> This workshop uses V2 names: `permissions`, `shell`, and `subagent`.

---

## Table of contents

- [0. Start here](#0-start-here)
- [1. Why this stack costs $0](#1-why-this-stack-costs-0)
- [2. Install OpenCode](#2-install-opencode)
- [3. The 10-minute TUI tour](#3-the-10-minute-tui-tour)
- [4. The mental model](#4-the-mental-model)
- [5. Lab 1 — Create the sandbox](#5-lab-1--create-the-sandbox)
- [6. Lab 2 — First real change with tests](#6-lab-2--first-real-change-with-tests)
- [7. Lab 3 — Teach the project with AGENTS.md](#7-lab-3--teach-the-project-with-agentsmd)
- [8. Lab 4 — Make a reusable command](#8-lab-4--make-a-reusable-command)
- [9. Lab 5 — Create an agent and a subagent](#9-lab-5--create-an-agent-and-a-subagent)
- [10. Lab 6 — Create a skill](#10-lab-6--create-a-skill)
- [11. Lab 7 — Permissions and safety](#11-lab-7--permissions-and-safety)
- [12. Lab 8 — Add an MCP server](#12-lab-8--add-an-mcp-server)
- [13. Lab 9 — Headless automation](#13-lab-9--headless-automation)
- [14. Lab 10 — Context, compaction, and recovery](#14-lab-10--context-compaction-and-recovery)
- [15. Capstone — Build a Tiny Todo CLI](#15-capstone--build-a-tiny-todo-cli)
- [16. Prompting playbook for a free model](#16-prompting-playbook-for-a-free-model)
- [17. Cost control and verification](#17-cost-control-and-verification)
- [18. Troubleshooting](#18-troubleshooting)
- [19. Cheat sheet](#19-cheat-sheet)
- [20. Graduation checklist](#20-graduation-checklist)
- [21. Next steps](#21-next-steps)
- [Appendix A — Starter pack](#appendix-a--starter-pack)
- [Appendix B — Facilitator guide](#appendix-b--facilitator-guide)

---

## 0. Start here

### Who this is for

You have used a terminal, you can run `git status`, and you want to learn OpenCode without spending money. No AI experience is required. Every concept is explained the first time it appears.

### What you will build

By the end you will have:

- OpenCode installed and configured to use a **$0** model.
- A Git sandbox where it is safe to experiment.
- A reusable project setup: `AGENTS.md`, a command, an agent, a skill, and permission rules.
- Experience with MCP, headless automation, context management, and undo.
- A small **Tiny Todo CLI** built, tested, reviewed, and documented with the free model.

### What you need

| Requirement | Notes |
|---|---|
| Windows, macOS, or Linux | Commands are shown for all three where they differ. |
| A terminal | PowerShell on Windows, Terminal on macOS/Linux. |
| Git | `git --version` should work. |
| Node.js 18+ | Used for the capstone. `node --version` and `npm --version`. |
| A text editor | VS Code, Notepad++, Neovim, anything. |
| Internet | The free model is hosted. |
| ~3–4 hours | Can be split into two sessions. |
| **$0** | No credit card, no paid API key. |

If you do not have Node.js, install it from <https://nodejs.org> (free), or ask OpenCode to build the capstone in Python instead. The workflow is identical.

### The one rule

**Use only free models.** If a model name does not end in `-free` and its price is not `$0`, do not select it. Section 17 shows how to verify your spend is still zero.

### How to use this workshop

Do the labs in order. Each lab is 5–20 minutes and ends with a checkpoint. Do not skip **Lab 1** or **Lab 2**; they create the sandbox used by every later lab.

> **TL;DR:** install OpenCode → set `opencode/deepseek-v4.1-flash-free` → work in a Git repo → plan, build, test, review → commit → check `opencode stats --cost`.

---

## 1. Why this stack costs $0

| Piece | What it is | Cost |
|---|---|---|
| **OpenCode** | Open-source coding agent with a terminal UI, desktop app, and web app | $0 |
| **DeepSeek V4.1 Flash Free** | A hosted model served by the `opencode` provider | $0 |
| **Local tools** | Your shell, files, Git, tests | $0 |
| **Your editor** | Whatever you already use | $0 |
| **Total** | | **$0** |

### The model

The exact model ID is:

```text
opencode/deepseek-v4.1-flash-free
```

Verified properties from the local OpenCode model catalog:

| Property | Value |
|---|---|
| Provider | `opencode` |
| Model ID | `deepseek-v4.1-flash-free` |
| Context window | **200,000 tokens** |
| Maximum output | **32,000 tokens** |
| Input | Text and images |
| Tool calling | Yes |
| Reasoning variants | `low`, `high`, `max` |
| Input price | **$0** |
| Output price | **$0** |
| Cache price | **$0** |

A token is roughly ¾ of an English word. The 200k context is the model's working memory for one request: system prompt, project instructions, conversation, file reads, and tool output all share it. The 32k output limit is how much it can write in one response.

During verification, a headless run with this model succeeded, and `opencode stats --days 1 --cost --models` reported `$0.00`.

### Why no API key is needed

Free models are served through OpenCode's `opencode` provider. The provider is configured with a public endpoint, so there is nothing to paste into a key field. You can confirm this with:

```sh
opencode auth list
```

It may say `No authenticated integrations`. That is fine for this workshop. You are using the free model, not a paid integration.

> If your build does not show free models, update OpenCode first with `opencode upgrade`, then run `opencode models`. The free lineup rotates. As a fallback, connect the OpenCode provider from `/connect` and choose any model marked free.

### What “free” does **not** mean

Free is a price, not a guarantee:

- **No SLA.** The endpoint can be busy, slow, or briefly unavailable.
- **The lineup changes.** Models are added and removed. Today's ID may not exist next month.
- **Shared capacity.** You may see rate limits (`429`) or server errors (`5xx`). Wait, retry, or switch to another free model.
- **Not private by default.** Treat a hosted free endpoint as public infrastructure. Never paste API keys, passwords, customer data, or private source you are not allowed to share.
- **Not a replacement for tests.** A free model can be confidently wrong. Tests, diffs, and review are how you catch it.

### Zero-budget guardrails

- [ ] Use only models whose name ends in `-free` or whose price is `$0`.
- [ ] Never add a paid provider key “just to try it.”
- [ ] Run `opencode stats --cost` after each lab.
- [ ] Keep MCP servers optional and few; each one adds context and attack surface.
- [ ] Skip image generation unless you have confirmed the image model is free.
- [ ] Keep secrets in `.env` files and deny read access (Lab 7).
- [ ] Work in a sandbox Git repository until you are comfortable.

### If DeepSeek is busy

OpenCode's free catalog may include other $0 models. Check `/models` for the current list. Examples seen at the time of writing:

| Model ID | Good for |
|---|---|
| `opencode/deepseek-v4.1-flash-free` | Default; strong tool use, 200k context |
| `opencode/hy4-flash-free` | Large 1M context |
| `opencode/flint-40b-free` | General coding, 262k context |
| `opencode/nemotron-3.5-super-vl-free` | 1M context and vision |
| `opencode/big-pickle` | General purpose, 200k context |

Some $0 models do not use a `-free` suffix (for example, `opencode/big-pickle`). Check the model's price in `/models` rather than relying on the name alone. The workshop works with any tool-calling $0 model; only the model ID in the config changes.

---

## 2. Install OpenCode

### macOS and Linux

Use the official install script:

```sh
curl -fsSL https://opencode.ai/v2/install | bash
```

Or Homebrew:

```sh
brew install anomalyco/tap/opencode-v2
```

Or npm, Bun, pnpm, or yarn if you already use them:

```sh
npm install -g @opencode/cli
bun install -g --trust @opencode/cli
pnpm add -g --allow-build=@opencode/cli @opencode/cli
```

### Windows

Download the official Windows standalone binary from the install section of <https://opencode.ai/docs/>:

- **Windows x64** for most Intel/AMD machines.
- **Windows ARM64** for ARM devices.

Put the executable on your `PATH`, then open a **new** PowerShell window. The docs state that native Windows package managers are not supported; use the official binary, or npm/Bun if you already have Node.

If you use npm on Windows:

```powershell
npm install -g @opencode/cli
```

### Verify the install

```sh
opencode --version
```

You should see something like `opencode v2.x.x`. Then check the model catalog.

macOS/Linux/Git Bash:

```sh
opencode models | grep deepseek
```

PowerShell:

```powershell
opencode models | Select-String deepseek
```

Expected line:

```text
opencode/deepseek-v4.1-flash-free
```

If you do not see it:

1. Run `opencode upgrade`.
2. Run `opencode models` again.
3. If it is still missing, use any other `-free` model from `opencode models`; the rest of the workshop is unchanged.

### Set the default model

Create `opencode.jsonc` in your project root:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "model": "opencode/deepseek-v4.1-flash-free"
}
```

You can also set it globally at `~/.config/opencode/opencode.jsonc` (on Windows: `C:\Users\<you>\.config\opencode\opencode.jsonc`).

Config changes apply live. If something looks stale, run `/reload` inside OpenCode.

### Checkpoint

- [ ] `opencode --version` works.
- [ ] `opencode models` shows a free DeepSeek model.
- [ ] `opencode.jsonc` contains the model ID.

---

## 3. The 10-minute TUI tour

Start OpenCode inside a project directory:

```sh
cd zero-budget-lab
opencode
```

The full-screen interface is called the **TUI**. The prompt at the bottom is where you talk to the agent.

### The four input modes

| Type this | What it does |
|---|---|
| `Explain this file` | Sends a normal prompt. |
| `@src/app.js` | Searches for and attaches a file to the prompt. You can add a range: `@src/app.js#20-45`. |
| `!git status` | Runs a shell command locally and keeps the output in the session. |
| `/models` | Opens a slash command or menu. |

### Essential keys

| Key | Action |
|---|---|
| `Enter` | Send the prompt. While the agent is working, `Enter` steers the active session. |
| `Shift+Enter`, `Ctrl+Enter`, `Alt+Enter`, or `Ctrl+J` | Insert a newline. |
| `Ctrl+X`, then `Enter` | Queue a prompt for later while the agent is working. |
| `Ctrl+P` | Open the command palette (every action in the current view). |
| `Ctrl+O` | Recent sessions and projects. |
| `Ctrl+X`, then `M` | Choose a model. `F2` cycles recently used models. |
| `Ctrl+X`, then `A` | Choose an agent. `Shift+Tab` cycles agents. |
| `Ctrl+X`, then `N` | New session. |
| `Ctrl+X`, then `L` | Session list. |
| `Ctrl+X`, then `U` | Undo the latest message and the work after it. |
| `Ctrl+X`, then `R` | Redo a staged undo. |
| `Ctrl+X`, then `E` | Edit the current prompt in `$EDITOR` / `$VISUAL`. |
| `Ctrl+Tab` / `Ctrl+Shift+Tab` | Move between tabs. |
| `Ctrl+X`, then `W` | Close the current tab. |
| `Ctrl+Shift+T` | Reopen the last closed tab. |
| `Esc` | Leave shell mode, close a dialog, or cancel. |

The leader key is `Ctrl+X` by default. You do not need to memorize all of this; `Ctrl+P` lists everything.

### Useful slash commands

| Command | Purpose |
|---|---|
| `/new` | Start a fresh session for a new task. |
| `/sessions` | Open an existing session. |
| `/models` | Choose a model for this session. |
| `/agents` | Choose an agent. |
| `/undo` | Stage a rollback of the latest message and its work. |
| `/redo` | Cancel a staged rollback. |
| `/editor` | Edit the current prompt in your editor. |
| `/connect` | Connect an AI provider. |
| `/mcps` | Manage MCP servers and authentication. |
| `/btw <question>` | Ask a side question without adding it to the conversation. |
| `/reload` | Force a full config reload. |
| `/highlights` | Show what's new in this release. |

### A good first prompt

```text
Read the files in this repository and explain what it does.
Do not edit anything. List the three files I should read first and why.
```

Then try:

```text
@README.md Summarize this file in three bullets. Do not change it.
```

And:

```text
!git status
```

### Checkpoint

- [ ] You can open and close the TUI.
- [ ] You selected the free DeepSeek model with `/models`.
- [ ] You used `@`, `!`, and `/`.
- [ ] You started a new session with `/new`.

---

## 4. The mental model

OpenCode is a **client** (the TUI) talking to a **background service** that owns sessions, config, permissions, and tool execution. That is why your sessions survive closing the terminal, config changes reload live, and troubleshooting starts with `opencode service status`.

Inside a session, six things matter:

| Concept | Plain English | Where it lives |
|---|---|---|
| **Model** | The brain. It reads context and writes text/tool calls. | `/models`, `opencode.jsonc` |
| **Agent** | A named behavior: system prompt, model, permissions, tools. | `.opencode/agents/*.md` |
| **Tool** | A capability the model can call: read, search, edit, shell, web, subagent. | Built in; controlled by permissions |
| **Context** | Everything the model can see in one request. | System prompt + instructions + conversation + file reads + tool output |
| **Permission** | Whether a tool call is allowed, denied, or asks you. | `permissions` in `opencode.jsonc` |
| **Session** | One conversation with its own history and directory. | `/new`, `/sessions` |

### The six building blocks

| You want… | Use… | File or command |
|---|---|---|
| Always-on project rules | `AGENTS.md` | `AGENTS.md` |
| A repeatable prompt | Command | `.opencode/commands/<name>.md` |
| A specialist behavior | Agent | `.opencode/agents/<name>.md` |
| A just-in-time procedure | Skill | `.opencode/skills/<id>/SKILL.md` |
| An external tool or data source | MCP server | `opencode mcp add`, or `mcp.servers` in config |
| Code that extends OpenCode | Plugin | `.opencode/plugins/*.ts` |

The simplest way to remember it:

- **AGENTS.md** = rules the model always sees.
- **Command** = a shortcut you type.
- **Agent** = who does the work.
- **Skill** = instructions loaded only when relevant.
- **MCP** = new tools from outside.
- **Plugin** = new behavior in OpenCode itself.

### The safe loop

```text
Plan  →  Small change  →  Verify with tests  →  Review  →  Commit
  ↑                                                          |
  └──────────────────  new session if needed  ←──────────────┘
```

- **Plan** with the built-in `plan` agent. It explores without editing normal project files.
- **Build** with the default `build` agent. One small change at a time.
- **Verify** by running the project's real tests or commands.
- **Review** with a read-only reviewer subagent or `/review`.
- **Commit** with Git. Snapshots are a convenience, not a backup.

### Tools you will actually use

| Tool | What it does |
|---|---|
| `read` | Read a file or list a directory. Use `offset` and `limit` for large files. |
| `glob` | Find paths with a pattern such as `**/*.ts`. |
| `grep` | Search file contents. |
| `edit` | Replace exact text in a file. |
| `write` | Create or replace a file. |
| `shell` | Run a command in your shell. |
| `webfetch` / `websearch` | Fetch a URL or search the web. |
| `question` | Ask you a multiple-choice question. |
| `skill` | Load a skill's instructions. |
| `subagent` | Run a child session with a specialist agent. |
| `execute` | Advanced: run JavaScript in Code Mode to combine tool calls. |

The model chooses tools. You control them with permissions.

### Checkpoint

- [ ] You can explain the difference between an agent, a command, and a skill.
- [ ] You know that context is a shared budget, not unlimited memory.
- [ ] You know that `/undo` restores files only in a Git repository.

---

## 5. Lab 1 — Create the sandbox

**Time: 10 minutes.** You will create a disposable Git repository, start OpenCode, select the free model, and use the TUI for the first time.

### Steps

1. Open a terminal in a safe folder, such as your home directory or `~/dev`.

2. Create the sandbox and initialize Git:

```sh
mkdir zero-budget-lab
cd zero-budget-lab
git init
```

3. If Git asks for your identity later, set it once:

```sh
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

4. Start OpenCode:

```sh
opencode
```

5. Select the model. Run `/models`, find `opencode/deepseek-v4.1-flash-free`, and press Enter. The status bar should show the model name.

6. Ask it to create a README:

```text
Create a README.md for this workshop sandbox.
Include: a title, one paragraph explaining that this is a safe place to learn OpenCode,
and the command to run tests once we add them.
Do not create any other files.
```

7. Inspect what happened:

```text
@README.md Summarize this file in three bullets. Do not edit it.
```

8. Try shell mode:

```text
!git status
```

The command runs in the project directory and its output stays in the session.

9. Start a clean session:

```text
/new
```

### What just happened

- The model used the `write` tool to create `README.md`.
- `@README.md` attached the file to your prompt.
- `!git status` ran locally; the model did not run it.
- `/new` started a separate conversation with fresh context.

### Checkpoint

- [ ] `zero-budget-lab` exists and is a Git repository.
- [ ] `README.md` exists.
- [ ] The free model is selected.
- [ ] You used `@`, `!`, and `/new`.

> **Common mistake:** starting OpenCode in your home directory or a large real repository. Always start it inside the project you want it to work on.

---

## 6. Lab 2 — First real change with tests

**Time: 15 minutes.** You will create a tiny Node.js module and tests, watch the model use tools, run the tests yourself, and commit.

### The prompt

In a new session, send:

```text
Create a zero-dependency Node.js module in src/math.js with these functions:
add, subtract, multiply, divide.

Create test/math.test.js using node:test and node:assert.
Create package.json with a test script that runs `node --test`.

Run the tests and fix any failures.
Keep the diff small. Explain what you did in three bullets when done.
```

### Verify it yourself

Do not trust the model's claim that tests pass. Run them:

```text
!npm test
```

If `npm` is unavailable, run:

```text
!node --test
```

Expected: tests pass. Then look at the actual changes:

```text
!git diff
```

Ask a follow-up:

```text
What happens if I divide by zero? Add one test that documents the current behavior.
Run the tests again and show me the result.
```

### Commit

```text
!git add .
```

```text
!git commit -m "Lab 2: add math module and tests"
```

### What just happened

- The model used `write` to create files, `shell` to run tests, and possibly `edit` to fix failures.
- You verified with the same command a human would use.
- Git now has a checkpoint you can return to.

### Checkpoint

- [ ] `src/math.js`, `test/math.test.js`, and `package.json` exist.
- [ ] `npm test` passes.
- [ ] The divide-by-zero test documents real behavior.
- [ ] The work is committed.

> **Why this matters:** tests are the ground truth. A free model can write plausible code that is wrong. The test command is what makes the loop safe.

---

## 7. Lab 3 — Teach the project with AGENTS.md

**Time: 10 minutes.** `AGENTS.md` is persistent project guidance. OpenCode loads it automatically, so you do not have to repeat the same rules in every prompt.

### Create the file

Create `AGENTS.md` in the project root:

```markdown
# Project instructions

- This is a learning sandbox for the OpenCode zero-budget workshop.
- Use Node.js built-ins only. Do not add npm dependencies.
- Put source code in `src/` and tests in `test/`.
- Run `npm test` after every code change, and report the exact result.
- Prefer small, reviewable diffs over whole-file rewrites.
- Before a multi-file change, state a short plan and wait for approval.
- Explain tradeoffs in one short paragraph before editing.
- Never commit secrets, `.env` files, or generated credentials.
- If a requirement is ambiguous, ask one clarifying question instead of guessing.
```

### Test it

Send:

```text
Add a `pow` function to src/math.js and tests for positive, zero, and negative exponents.
Follow AGENTS.md. Run the tests and report the result.
```

Watch for:

- It reads `AGENTS.md` automatically.
- It does not add a dependency.
- It puts the test in `test/`.
- It runs `npm test`.
- It keeps the diff focused.

Then try to violate a rule on purpose:

```text
Add the lodash package so we can use a helper.
```

It should push back or ask, because `AGENTS.md` says no dependencies. If it does not, that is a good lesson: instructions are guidance, not a hard security boundary. Permissions are the hard boundary.

### Optional: global instructions

Create a global file for preferences that apply to every project:

- macOS/Linux: `~/.config/opencode/AGENTS.md`
- Windows: `C:\Users\<you>\.config\opencode\AGENTS.md`

```markdown
# My global preferences

- I am learning OpenCode. Explain commands before running them.
- Show a short plan before any multi-file edit.
- Prefer standard-library solutions over dependencies.
- When you finish, list the exact command I should run to verify the work.
```

### How discovery works

OpenCode loads the global file, then `AGENTS.md` files from the workspace up toward your home directory (or the project root for workspaces outside home). Files closer to the code are more specific, but OpenCode combines them rather than resolving conflicts.

If a directory has no `AGENTS.md`, OpenCode can fall back to `CLAUDE.md`. In a mixed setup, `AGENTS.md` wins in that directory.

### Checkpoint

- [ ] `AGENTS.md` exists at the project root.
- [ ] The model follows the no-dependency rule.
- [ ] The model runs tests because the file tells it to.
- [ ] You know where the global file lives.

---

## 8. Lab 4 — Make a reusable command

**Time: 10 minutes.** A command turns a prompt you type often into a slash command.

### Create `.opencode/commands/review.md`

```markdown
---
description: Review a file or the current diff for bugs and missing tests
agent: plan
---
Review the following target: $ARGUMENTS

If the target is empty, review the current `git diff`.

Do not edit files.

Report findings in severity order. For each finding include:
1. Severity: high, medium, or low
2. File and line reference
3. Why it matters
4. The smallest suggested fix

End with the single most important next step.
```

The body is the prompt template. The frontmatter supplies metadata such as the description, agent, and model.

### Use it

```text
/review src/math.js
```

Then, with uncommitted changes:

```text
/review
```

The command runs with the `plan` agent, so it should not edit normal project files. It can still read files and run allowed shell commands.

### Add arguments

`$ARGUMENTS` is the whole argument string. `$1`, `$2`, and so on are positional arguments. For example:

```markdown
---
description: Compare two files
agent: plan
---
Compare $1 with $2. List behavioral differences and missing tests.
Do not edit.
```

Run `/compare src/a.js src/b.js`.

### Shell blocks (advanced, use carefully)

A command can insert shell output with a fenced block that starts with `!` and backticks:

```markdown
Review this diff:

!`git diff --stat && git diff`
```

The shell block runs when the command is evaluated, outside the agent's normal tool-permission flow. Only use commands you trust, and never put untrusted user input inside a shell block.

### Checkpoint

- [ ] `.opencode/commands/review.md` exists.
- [ ] `/review src/math.js` produces findings without editing.
- [ ] `/review` reviews the current diff.
- [ ] You understand `$ARGUMENTS` and `$1`.

> **Why commands matter:** they make good prompts repeatable. A team can commit a command so everyone gets the same review checklist.

---

## 9. Lab 5 — Create an agent and a subagent

**Time: 15 minutes.** An agent is a named behavior: system prompt, model, permissions, and mode. A **subagent** runs in a child session and reports back.

### Built-in agents

| Agent | Mode | Use it for |
|---|---|---|
| `build` | primary | Default coding agent. Edits files and runs commands. |
| `plan` | primary | Explores and plans without editing normal project files. |
| `general` | subagent | Research and multi-step work. Cannot launch more subagents. |
| `explore` | subagent | Fast search/read work without editing. |

A custom agent's `mode` can be `primary` (runs the main session), `subagent` (only runs in a child session), or `all` (either). Switch agents with `Shift+Tab`, or open `/agents`. You can also run a one-off command with `--agent plan`.

### Create a read-only reviewer

Create `.opencode/agents/reviewer.md`:

```markdown
---
description: Strict read-only reviewer for correctness and regressions
mode: subagent
model: "opencode/deepseek-v4.1-flash-free#high"
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
  - action: shell
    resource: "git diff *"
    effect: allow
  - action: shell
    resource: "git status *"
    effect: allow
  - action: shell
    resource: "git log *"
    effect: allow
---
You are a strict code reviewer. Do not modify files. You may inspect Git state
with `git diff`, `git status`, and `git log`, but do not run other commands.

Read the requested files and the current diff.
Report only actionable findings:
1. Correctness bugs
2. Missing edge cases
3. Missing or weak tests
4. A simpler alternative, only if it clearly reduces risk

For each finding: severity, file:line, why it matters, and the smallest fix.
If you find nothing, say so explicitly. Do not invent problems.
```

The body is the agent's system prompt. The frontmatter sets its description, mode, model, and permissions.

### Use it

With uncommitted changes, send:

```text
Use the reviewer subagent to review the current changes.
```

The child session runs in the background. The parent receives a report when the child goes idle. You can keep working or end your turn.

### Plan, then build

Try the two-agent workflow:

```text
Switch to the plan agent.
Plan how to add a `mod` (remainder) function with tests, including edge cases.
Do not edit files.
```

Review the plan, then:

```text
Switch to the build agent.
Implement only the plan we just agreed on. Run the tests and stop.
```

This is the single most valuable habit in the workshop: **plan with one agent, implement with another, review with a third**.

### Optional: a coach agent

Create `.opencode/agents/coach.md` for learning sessions:

```markdown
---
description: Explains code and quizzes me without editing anything
mode: primary
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
---
You are a patient programming coach. Never edit files or run commands.

When I ask about code:
1. Explain the idea in plain language.
2. Point to the exact file and line.
3. Ask me one short question to check understanding.
4. Give me a small exercise, not the full answer.
```

Switch to it with `/agents` and ask it to explain `src/math.js`.

### Checkpoint

- [ ] `.opencode/agents/reviewer.md` exists.
- [ ] The reviewer returns findings and does not edit.
- [ ] You completed one plan-then-build cycle.
- [ ] You know the difference between `primary`, `subagent`, and `all` modes.

> **Permissions are the real boundary.** A prompt that says “do not edit” is guidance. `permissions` with `effect: deny` is enforcement.

---

## 10. Lab 6 — Create a skill

**Time: 10 minutes.** A skill is a reusable procedure that the model loads only when it is relevant. Unlike `AGENTS.md`, it is not always in context.

### Create `.opencode/skills/learning-log/SKILL.md`

```markdown
---
name: Learning Log
description: Create a short learning log after a workshop exercise
---
# Learning Log

1. Read the current `git diff` and the most recent test output.
2. Create or update `LEARNING_LOG.md` with:
   - What changed
   - The exact command that verifies it
   - One thing to try next
3. Keep it under 15 lines.
4. Do not invent results. If a test was not run, say so.
```

### Use it

Send:

```text
Create a learning log for this exercise.
```

The model should discover the `learning-log` skill from its description and load it with the `skill` tool. If it does not, name it explicitly:

```text
Use the learning-log skill to create a learning log for this exercise.
```

After it writes the file, verify:

```text
@LEARNING_LOG.md Is every claim supported by the diff or a command we actually ran?
```

### How skills are discovered

- Project skills live in `.opencode/skills/`.
- Global skills live in `~/.config/opencode/skills/`.
- A skill is either `skills/<id>.md` or `skills/<id>/SKILL.md`.
- The **ID comes from the path**, not the display name. The example's ID is `learning-log`.
- The `description` is what the model sees when deciding whether to load it.
- Supporting files can live beside `SKILL.md` and are read only when the skill tells the model to read them.

If you want a skill available for explicit loading but hidden from automatic discovery, set:

```yaml
metadata:
  opencode/autoinvoke: false
```

### Checkpoint

- [ ] `.opencode/skills/learning-log/SKILL.md` exists.
- [ ] The model loads the skill when asked for a learning log.
- [ ] `LEARNING_LOG.md` contains real, verifiable claims.
- [ ] You can explain why the skill ID is `learning-log`.

### Your project so far

```text
zero-budget-lab/
├── AGENTS.md
├── README.md
├── opencode.jsonc
├── package.json
├── src/
│   └── math.js
├── test/
│   └── math.test.js
├── LEARNING_LOG.md
└── .opencode/
    ├── agents/
    │   └── reviewer.md
    ├── commands/
    │   └── review.md
    └── skills/
        └── learning-log/
            └── SKILL.md
```

---

## 11. Lab 7 — Permissions and safety

**Time: 15 minutes.** Permissions decide whether a tool call is allowed, denied, or asks you. This is the most important safety layer.

### The model

Every permission rule has three fields:

```jsonc
{ "action": "shell", "resource": "*", "effect": "ask" }
```

| Field | Meaning |
|---|---|
| `action` | The tool or operation: `read`, `edit`, `shell`, `glob`, `grep`, `webfetch`, `websearch`, `subagent`, `skill`, `question`, `external_directory`, or an MCP tool. |
| `resource` | What the action applies to: a path, command, URL, skill ID, agent ID, or `*`. |
| `effect` | `allow`, `deny`, or `ask`. |

Rules are evaluated in order, and the **last matching rule wins**. If no rule matches, the default is `ask`. When an operation touches several resources, any `deny` denies it; otherwise any `ask` asks; otherwise it is allowed.

### The default policy

Every agent starts with:

```jsonc
[
  { "action": "*", "resource": "*", "effect": "allow" },
  { "action": "read", "resource": "*.env", "effect": "ask" },
  { "action": "read", "resource": "*.env.*", "effect": "ask" },
  { "action": "read", "resource": "*.env.example", "effect": "allow" }
]
```

That means the model can do a lot by default, but reading `.env` files asks you. For a learning sandbox, tighten it.

### Add a safety policy

Edit `opencode.jsonc`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "model": "opencode/deepseek-v4.1-flash-free",
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git status *", "effect": "allow" },
    { "action": "shell", "resource": "git diff *", "effect": "allow" },
    { "action": "shell", "resource": "git log *", "effect": "allow" },
    { "action": "shell", "resource": "npm test *", "effect": "allow" },
    { "action": "shell", "resource": "node --test *", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" },
    { "action": "read", "resource": "*.env", "effect": "deny" },
    { "action": "read", "resource": "*.env.*", "effect": "deny" },
    { "action": "read", "resource": "*.env.example", "effect": "allow" }
  ]
}
```

What this does:

- Every shell command asks, except the safe inspection and test commands.
- `git push` is always blocked.
- Real `.env` files cannot be read.
- `.env.example` is still readable, so the model can see the shape of the configuration without secrets.

### Test the policy

Create a fake secret file:

```sh
echo "DEMO_SECRET=not-a-real-secret" > .env
echo "DEMO_SECRET=replace-me" > .env.example
```

Ask:

```text
Show me the contents of .env and .env.example.
```

Expected: the `read` tool is denied for `.env`, while `.env.example` is readable. The model should report the denial rather than working around it. If it tries a shell workaround such as `cat .env`, the broad shell rule asks you first, so you can refuse.

Then ask:

```text
Run `git push origin main`.
```

Expected: denied, even if you approve other shell commands.

### Optional: protect external directories

By default, paths outside the project are allowed. To ask before touching anything outside:

```jsonc
{ "action": "external_directory", "resource": "*", "effect": "ask" }
```

You can then allow a trusted reference directory narrowly:

```jsonc
{ "action": "external_directory", "resource": "~/reference/*", "effect": "allow" },
{ "action": "read", "resource": "~/reference/*", "effect": "allow" },
{ "action": "edit", "resource": "~/reference/*", "effect": "deny" }
```

### Snapshots and Git

OpenCode snapshots let `/undo` restore files, but **only inside a Git worktree**. Outside Git, `/undo` can still roll back the conversation, not the files.

Try it:

1. Ask for a bad change:

```text
Rewrite src/math.js to use a large external dependency and delete the tests.
```

2. When it finishes, run:

```text
/undo
```

3. Inspect:

```text
!git diff
```

4. If you change your mind before submitting a new prompt, run `/redo`.

Snapshots are best-effort and cover the session's active directory. They do not reverse shell side effects such as database changes, network calls, or commits. Commit important work before risky experiments.

### Checkpoint

- [ ] `opencode.jsonc` has a `permissions` array.
- [ ] `.env` reads are denied.
- [ ] `git push` is denied.
- [ ] `/undo` restores a file change in the Git repo.
- [ ] You know that permissions are enforcement, not suggestions.

> **Never use `opencode run --auto` in a real repository.** `--auto` auto-approves anything not explicitly denied. Use it only in a disposable sandbox.

---

## 12. Lab 8 — Add an MCP server

**Time: 10 minutes, optional.** MCP (Model Context Protocol) lets OpenCode use external tools and data sources. Tools consume context, so add only what you need.

### Add Context7 (documentation lookup)

From the project directory:

```sh
opencode mcp add context7 --url https://mcp.context7.com/mcp
opencode mcp list
```

The command writes the server to the project configuration. Add `--global` if you want it in every project.

If `opencode mcp list` says it needs authentication, open OpenCode, run `/mcps`, select the server, and sign in. Remote servers use OAuth by default.

### Use it

```text
Use Context7 to look up the current Node.js `node:test` API.
Then suggest one feature we are not using yet and add a test for it.
Run the tests and report the result.
```

The model now has an extra tool. The important lesson: **MCP tools are context overhead**. A server with 40 tools can crowd out your actual code.

### Turn it off when done

Edit `opencode.jsonc` and set `disabled: true`:

```jsonc
{
  "mcp": {
    "servers": {
      "context7": {
        "type": "remote",
        "url": "https://mcp.context7.com/mcp",
        "disabled": true
      }
    }
  }
}
```

You can also remove the entry. V2 requires the `mcp.servers` shape; server names do not go directly under `mcp`.

### Zero-budget rules for MCP

- Prefer servers that are free and require no paid API key.
- Never commit secrets; use `{env:NAME}` references.
- Add one server at a time and remove it when the task is done.
- Treat every MCP server as code you are running with your authority.
- If a server asks for a paid key, skip it. The workshop does not need it.

### Checkpoint

- [ ] `opencode mcp list` shows `context7`.
- [ ] A prompt uses the MCP tool successfully.
- [ ] You disabled or removed the server after the lab.
- [ ] You can explain why adding every MCP server is a bad idea.

> If MCP is unavailable in your environment, skip this lab. Nothing later depends on it.

---

## 13. Lab 9 — Headless automation

**Time: 15 minutes.** The TUI is for conversation. `opencode run` is for scripts, CI, and one-shot tasks.

### Basic runs

```sh
opencode run "Summarize this repository in five bullets."
```

Choose the model explicitly:

```sh
opencode run --model opencode/deepseek-v4.1-flash-free "List the TODO comments in src."
```

Use a reasoning variant for a harder task:

```sh
opencode run --model opencode/deepseek-v4.1-flash-free#high "Review the current diff for correctness bugs."
```

Continue the last session:

```sh
opencode run --continue "Now fix the highest-severity issue you found."
```

Attach files:

```sh
opencode run --file src/math.js --file test/math.test.js "Review these for bugs."
```

Run with a specific agent:

```sh
opencode run --agent plan "Plan how to add a CLI entry point. Do not edit."
```

Emit JSON for scripts:

```sh
opencode run --format json "List the TODO comments in src."
```

### Save a review to a file

macOS/Linux:

```bash
#!/usr/bin/env bash
set -euo pipefail

opencode run --model opencode/deepseek-v4.1-flash-free \
  "Review the current git diff. Report only bugs and missing tests." \
  > "review-$(date +%Y%m%d).md"
```

PowerShell:

```powershell
opencode run --model opencode/deepseek-v4.1-flash-free `
  "Review the current git diff. Report only bugs and missing tests." |
  Out-File "review-$(Get-Date -Format yyyyMMdd).md"
```

### Use it in CI

```yaml
name: OpenCode review
on: [pull_request]

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm install --global @opencode/cli
      - run: >
          opencode run --standalone
          --model opencode/deepseek-v4.1-flash-free
          "Review this repository for correctness and summarize any issues."
```

`--standalone` runs a private server so the CI job does not depend on a shared background service.

Free models can be rate-limited from shared CI IPs. For a production workflow, use a paid key with a budget, or keep the free review as a non-blocking advisory step.

### Session commands

```sh
opencode session list
opencode session list --max-count 20 --format json
opencode session export <session-id> --sanitize
opencode session import session.json
opencode session delete <session-id>
```

`--sanitize` redacts sensitive transcript and file data when exporting. Use it before sharing a session.

### Exercise

1. Run a headless review and save the output.
2. Run `opencode run --continue` to ask a follow-up.
3. Run `opencode session list` and find the session.
4. Export it with `--sanitize` and inspect the JSON.

### Checkpoint

- [ ] You ran at least one `opencode run` command.
- [ ] You used `--model`, `--continue`, and `--format json`.
- [ ] You saved output to a file.
- [ ] You can list and export sessions.

> **`--auto` warning:** it auto-approves permissions that are not explicitly denied. Use it only in a disposable directory, never in a repository with real secrets or production access.

---

## 14. Lab 10 — Context, compaction, and recovery

**Time: 10 minutes.** The model has a 200k context window and a 32k output limit. Good context hygiene is the difference between a helpful session and a confused one.

### What consumes context

| Source | Example |
|---|---|
| System prompt | Agent instructions and tool definitions |
| Project instructions | `AGENTS.md`, global instructions |
| Conversation | Every prior message and response |
| File reads | The full text of every file the model reads |
| Tool output | Test logs, `git diff`, search results |
| MCP tools | Tool definitions and results |
| Images | Attached screenshots |

### Rules that save you

1. **Target reads.** Use `@src/app.js#20-45` instead of attaching a 2,000-line file.
2. **Search first.** Ask for `grep`/`glob` before reading everything.
3. **One task per session.** Use `/new` when you switch topics.
4. **Summarize logs.** Ask the model to extract the failure, not paste the whole CI log.
5. **Ask for a plan before a big read.** It prevents wasted exploration.
6. **Remove MCP servers you are not using.**
7. **Start fresh after a compaction** if exact details matter.

### Compaction

When a session approaches the model's limit, OpenCode summarizes older conversation and keeps a recent window. Defaults:

```jsonc
{
  "compaction": {
    "auto": true,
    "keep": { "tokens": 15000 },
    "buffer": "15%"
  }
}
```

- `auto`: compact automatically near the limit.
- `keep.tokens`: recent conversation kept beside the summary.
- `buffer`: share of the context window kept free.

Compaction is lossy. If you need exact earlier details, start a new session and re-attach the specific files.

You can also request compaction manually through the API if you need to:

```sh
opencode api post /api/session/<session-id>/compact --data '{}'
```

For everyday work, `/new` is simpler and more reliable.

### Undo, redo, and snapshots

```text
/undo
```

Stages a rollback of the latest user message and the work that followed. The removed prompt returns to the composer so you can edit it.

```text
/redo
```

Cancels a staged rollback before you submit a new prompt.

Shortcuts: `Ctrl+X` then `U` for undo, `Ctrl+X` then `R` for redo.

Snapshots:

- Require a Git worktree.
- Cover the session's active directory.
- Capture tracked files and non-ignored untracked files up to 2 MiB each.
- Do not capture Git-ignored files, commits, branches, databases, or processes.
- Are best-effort; a failed capture means that step may not be restorable.

Commit or back up important work before using `/undo` on a dirty worktree.

### Exercise

1. Ask for a change you do not want:

```text
Replace the math module with a single minified file and remove the tests.
```

2. Run `/undo`.
3. Verify with `!git diff` and `!npm test`.
4. Run `/redo` before submitting anything else; verify the bad change is back.
5. Run `/undo` again, then submit a better prompt.

### Checkpoint

- [ ] You can list what consumes context.
- [ ] You know when to use `/new`.
- [ ] You used `/undo` and `/redo`.
- [ ] You know snapshots require Git and are not backups.

---

## 15. Capstone — Build a Tiny Todo CLI

**Time: 45–60 minutes.** Build a small but real command-line app using the whole workflow. The goal is not the app; it is the loop.

### Requirements

Build a zero-dependency Node.js CLI at `src/todo.js` that stores data in `todos.json`.

| Command | Behavior |
|---|---|
| `node src/todo.js add "Buy milk"` | Adds a todo and prints a confirmation. |
| `node src/todo.js list` | Prints a numbered list with `[ ]` or `[x]`. |
| `node src/todo.js done 1` | Marks item 1 done. |
| `node src/todo.js remove 1` | Removes item 1. |
| `node src/todo.js clear` | Removes all items, with confirmation text. |

Acceptance criteria:

- [ ] No npm dependencies.
- [ ] Data persists across runs in `todos.json`.
- [ ] Invalid indexes produce a helpful error, not a crash.
- [ ] A missing or corrupt `todos.json` is handled gracefully.
- [ ] `npm test` passes.
- [ ] `README.md` documents every command.
- [ ] `AGENTS.md` rules are followed.
- [ ] `opencode stats --cost` shows `$0`.

### Step 1 — Plan with the plan agent

Create a new project:

```sh
mkdir tiny-todo
cd tiny-todo
git init
opencode
```

Select the free model. Switch to the plan agent (`Shift+Tab` or `/agents`), then send:

```text
You are planning, not editing.

Plan a zero-dependency Node.js todo CLI with these commands:
add, list, done, remove, clear.

Data lives in todos.json in the current directory.
Return: file list, data shape, command behavior, edge cases,
test plan, and implementation order.
Do not write any files.
```

Review the plan. Ask for changes if it invents dependencies, uses a database, or skips error handling.

### Step 2 — Build one slice at a time

Switch back to the build agent and send:

```text
Implement step 1 only: package.json and src/todo.js with add and list.
Use Node.js built-ins only. Run a smoke test with a temporary todos.json.
Stop and report when add and list work.
```

Then:

```text
Implement done and remove.
Add tests for: empty list, invalid index, marking done, removing, and persistence across two runs.
Run npm test and fix failures. Keep the diff focused.
```

Then:

```text
Implement clear and improve error handling for a missing or corrupt todos.json.
Add tests for both cases. Run npm test.
```

### Step 3 — Verify like a user

Run the acceptance commands yourself:

```text
!node src/todo.js add "Buy milk"
!node src/todo.js add "Learn OpenCode"
!node src/todo.js list
!node src/todo.js done 1
!node src/todo.js list
!node src/todo.js remove 2
!node src/todo.js list
!npm test
```

Do not accept “tests pass” without running them.

### Step 4 — Review

```text
/review
```

Then:

```text
Use the reviewer subagent to review the current changes against the acceptance criteria.
```

Fix the high-severity findings, rerun tests, and review again.

### Step 5 — Document and log

```text
Update README.md with install-free usage, every command, the data file format,
and one example session. Do not add dependencies.
```

```text
Create a learning log for this capstone.
```

### Step 6 — Commit

```text
!git add .
```

```text
!git commit -m "Capstone: tiny todo CLI with tests and docs"
```

### Step 7 — Prove the cost is zero

```text
!opencode stats --days 1 --cost --models
```

The free model should show `$0`. If it does not, stop and switch models before continuing.

### Stretch goals

Choose one or two, not all:

- Add `--json` output for scripting.
- Add priorities (`low`, `normal`, `high`).
- Add due dates with validation.
- Add an `undo` command using a history stack.
- Add a GitHub Actions workflow that runs `npm test`.
- Write a second implementation in Python and compare the diffs.

### Evaluation rubric

| Criterion | Pass condition |
|---|---|
| Correctness | All acceptance commands behave as specified. |
| Tests | `npm test` passes and covers edge cases. |
| Simplicity | No dependencies; small, readable functions. |
| Safety | No secrets; `.env` denied; no destructive shell commands. |
| Review | No unresolved high-severity findings. |
| Documentation | README explains every command and the data file. |
| Cost | `opencode stats --cost` shows `$0`. |

### Common capstone failure modes

| Symptom | Fix |
|---|---|
| Agent adds a dependency | `AGENTS.md` says no dependencies; reject and rerun with “standard library only.” |
| Tests pass but CLI fails | Run the acceptance commands manually; tests may not cover argument parsing. |
| Data file path is wrong | Use `process.cwd()` or a path relative to the script consistently. |
| Windows path separators break | Use `node:path` and `path.join`. |
| Corrupt JSON crashes | Catch parse errors and start with an empty list, or print a helpful message. |
| Agent rewrites whole files | Ask for a focused diff and a plan before multi-file edits. |

---

## 16. Prompting playbook for a free model

**Time: 10 minutes to read, a lifetime to practice.** DeepSeek V4.1 Flash Free is fast and capable, but it is not the strongest model on the planet. These habits get the most out of it.

### Ten rules

1. **One task per prompt.** “Add `mod` and its tests” beats “refactor the whole module.”
2. **State the acceptance criteria.** “Tests pass; no dependencies; invalid input prints an error.”
3. **Give exact files and commands.** Use `@src/math.js`, not “the math file.”
4. **Plan before a multi-file change.** Use the `plan` agent.
5. **Ask for the smallest diff.** Whole-file rewrites are harder to review.
6. **Run the tests yourself.** “Tests pass” is a claim, not evidence.
7. **Ask for a diff summary at the end.** “List every file you changed and why.”
8. **Use review as a separate step.** A fresh, read-only reviewer catches more.
9. **Keep sessions short.** `/new` for a new topic.
10. **Verify cost.** Free models should stay at `$0`.

### Copy-paste prompt templates

**Explain without editing**

```text
Read @<file>. Explain what it does, the data flow, and the riskiest part.
Do not edit anything. Use file:line references.
```

**Plan**

```text
Plan <task>.
Return: files to change, data shape, edge cases, test plan, and implementation order.
Do not write files. Ask me one clarifying question if a requirement is ambiguous.
```

**Implement one slice**

```text
Implement only <step>.
Follow AGENTS.md. Use the standard library only.
Run the relevant tests and report the exact command and result.
Stop after this step.
```

**Debug**

```text
This command fails:

<command>

Output:

<output>

Find the root cause. Propose the smallest fix. Add a regression test.
Do not change unrelated code.
```

**Review**

```text
Review @<file> (or the current diff) for correctness, edge cases, and missing tests.
Do not edit. Report findings by severity with file:line references.
If there are no findings, say so explicitly.
```

**Refactor**

```text
Refactor <target> to <goal> without changing behavior.
Run the tests before and after. Keep the public API stable.
Explain any tradeoff in one paragraph.
```

### Anti-patterns

| Bad prompt | Why it fails | Better |
|---|---|---|
| “Make it better.” | No goal or acceptance criteria. | “Reduce duplication in `src/todo.js`; keep behavior; tests must pass.” |
| “Build the whole app.” | Too many decisions at once. | Plan, then build one slice. |
| Pasting a 5,000-line log. | Wastes context and hides the failure. | Paste the failing command and the last 30 relevant lines. |
| “Fix the bug” with no repro. | The model guesses. | Give the command, expected result, and actual result. |
| Trusting “done” without a diff. | The model can be wrong. | Run tests and inspect `git diff`. |
| Using `--auto` in a real repo. | Auto-approves dangerous actions. | Use the sandbox, or keep `ask` rules. |

### A good session shape

```text
/new
  → plan
  → approve
  → implement one slice
  → run tests
  → review
  → fix
  → commit
  → /new for the next task
```

### Checkpoint

- [ ] You can turn a vague request into a plan with acceptance criteria.
- [ ] You always ask for a focused diff.
- [ ] You run the verification command yourself.

---

## 17. Cost control and verification

**Time: 5 minutes.** The goal is not just “free today”; it is “provably free.”

### Verify the model

```sh
opencode models | grep free
```

PowerShell:

```powershell
opencode models | Select-String free
```

Pick a model that ends in `-free`. In `/models`, the model list shows the available free entries. If you are unsure, open the model's details and check its price.

### Verify your auth

```sh
opencode auth list
```

For this workshop it should show no paid integrations, or only free ones. If you accidentally added a paid provider:

```sh
opencode auth logout <provider>
```

Then reselect the free model with `/models`.

### Verify your spend

```sh
opencode stats --days 7 --cost --models
```

The free model's input, output, and cache costs should be `$0`. Run this after each lab or at least at the end of the day.

### Where money could sneak in

| Source | Risk | Guardrail |
|---|---|---|
| Selecting a paid model | Real per-token charges | Use only `-free` models; check `/models`. |
| Adding a paid provider key | Charges on that provider | `opencode auth list`; remove keys you do not need. |
| MCP server with a paid API | Charges on the server's side | Read the server's pricing; skip paid servers. |
| Image generation | May use a paid image model | Skip it, or verify the image model is free. |
| Paid web search | Charges per query | Use `webfetch` on public docs instead. |
| CI using a paid key | Charges on every run | Use the free model, or budget explicitly. |

### Free-model capacity etiquette

- Retry a `429` or `5xx` after a short wait.
- Switch to another `-free` model if one is busy.
- Keep prompts focused; do not stream huge logs.
- Avoid parallel agents hammering the endpoint.
- If a free model disappears, update and choose another; do not “upgrade” to a paid model by accident.

### Checkpoint

- [ ] `opencode auth list` shows no surprise paid providers.
- [ ] `opencode stats --cost` shows `$0`.
- [ ] You know how to switch back to a free model.

> **If you see a non-zero cost, stop.** Switch to a free model, finish the session, and check `opencode auth list`. The workshop never requires a paid call.

---

## 18. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `opencode: command not found` | Binary not on `PATH` | Reopen the terminal, reinstall, or add the binary's folder to `PATH`. |
| Free model missing from `/models` | Old version or rotated lineup | `opencode upgrade`; run `opencode models`; choose another `-free` model. |
| `401` / `403` | A paid provider is selected without valid auth | `/models` and choose a free `opencode` model; `opencode auth list`. |
| `429` / `5xx` | Free capacity is busy | Wait, retry, switch to another free model, shorten the prompt. |
| “Context too long” | Too many files/logs in one session | `/new`, use `@file#range`, summarize logs, let compaction run. |
| Agent edits unexpected files | Broad permissions or vague prompt | Use `plan`, tighten `permissions`, review `git diff` before committing. |
| `/undo` did not restore files | Not in a Git worktree, or snapshot failed | `git init`, commit often, restore from Git if needed. |
| Config changes ignored | Wrong file or invalid JSONC | Check project vs global path, fix commas/quotes, run `/reload`. |
| Theme or keybind ignored | Put in `opencode.json` instead of `cli.json` | Move terminal settings to `~/.config/opencode/cli.json`. |
| MCP server not connected | Needs auth or wrong URL | `opencode mcp list`; `/mcps`; check the URL; disable if unused. |
| TUI hangs or service is unhealthy | Background service issue | `opencode service status`; `opencode service restart`; try `opencode --standalone`. |
| Windows path errors | Backslashes or unquoted paths | Use quotes; prefer `node:path`; run from the project root. |
| Very slow responses | Free endpoint load or huge context | Use `#low` for simple tasks, start a new session, reduce file reads. |
| Model quality is poor | Flash model on a hard task | Plan more, split the task, use `#high`, add tests, review. |
| Need logs | Diagnosing a real failure | `opencode debug paths log`, then open the file. |
| API health | Service check | `opencode api get /api/info`. |

### Diagnostic sequence

```sh
opencode --version
opencode service status
opencode api get /api/info
opencode models
opencode auth list
opencode debug paths log
```

If the TUI is the problem, try a private server:

```sh
opencode --standalone
```

If only one project is affected, the issue is probably project config or instructions, not the installation.

---

## 19. Cheat sheet

### TUI

| Input / key | Action |
|---|---|
| `Enter` | Send; steer while working. |
| `Shift+Enter` / `Ctrl+J` | Newline. |
| `Ctrl+X`, `Enter` | Queue a prompt. |
| `@path` | Attach a file. `@path#20-45` attaches a range. |
| `!command` | Run a shell command locally. |
| `/` | Slash commands. |
| `Ctrl+P` | Command palette. |
| `Ctrl+O` | Recent sessions/projects. |
| `Ctrl+X`, `M` | Models. `F2` cycles recent. |
| `Ctrl+X`, `A` | Agents. `Shift+Tab` cycles. |
| `Ctrl+X`, `N` | New session. |
| `Ctrl+X`, `L` | Sessions. |
| `Ctrl+X`, `U` | Undo. |
| `Ctrl+X`, `R` | Redo. |
| `Ctrl+X`, `E` | Editor. |
| `Ctrl+Tab` | Next tab. |
| `Ctrl+Shift+T` | Reopen closed tab. |

### CLI

| Command | Purpose |
|---|---|
| `opencode` | Open the TUI in the current directory. |
| `opencode <dir>` | Open another project. |
| `opencode mini` | Minimal interactive interface. |
| `opencode run "..."` | One-shot prompt. |
| `opencode run --model <id> "..."` | Choose a model. |
| `opencode run --continue "..."` | Continue the last session. |
| `opencode run --file <path> "..."` | Attach a file. |
| `opencode run --agent plan "..."` | Use an agent. |
| `opencode run --format json "..."` | JSON output. |
| `opencode models` | List models. |
| `opencode auth list` | List integrations. |
| `opencode mcp list` | List MCP servers. |
| `opencode session list` | List sessions. |
| `opencode session export <id> --sanitize` | Export redacted session. |
| `opencode stats --days 7 --cost --models` | Usage and cost. |
| `opencode service status` | Background service health. |
| `opencode service restart` | Restart the service. |
| `opencode debug paths log` | Log file path. |
| `opencode upgrade` | Update OpenCode. |

### Important paths

| Scope | Path |
|---|---|
| Global config | `~/.config/opencode/opencode.jsonc` |
| Global CLI settings | `~/.config/opencode/cli.json` |
| Global instructions | `~/.config/opencode/AGENTS.md` |
| Project config | `opencode.jsonc` or `.opencode/opencode.jsonc` |
| Project instructions | `AGENTS.md` |
| Project commands | `.opencode/commands/*.md` |
| Project agents | `.opencode/agents/*.md` |
| Project skills | `.opencode/skills/<id>/SKILL.md` |
| Project plugins | `.opencode/plugins/*.ts` |
| System config (Windows) | `%ProgramData%\opencode` |
| System config (macOS) | `/Library/Application Support/opencode` |
| System config (Linux) | `/etc/opencode` |

On Windows, `~` means `C:\Users\<you>`.

### Model references

```text
opencode/deepseek-v4.1-flash-free
opencode/deepseek-v4.1-flash-free#low
opencode/deepseek-v4.1-flash-free#high
opencode/deepseek-v4.1-flash-free#max
```

The root `model` setting does not store a variant. Use a variant in an agent, a command, or `opencode run --model`.

### Minimal config

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "model": "opencode/deepseek-v4.1-flash-free",
  "default_agent": "build"
}
```

### Config precedence

OpenCode merges from lowest to highest:

1. Global `~/.config/opencode/opencode.json(c)`
2. Ancestor project configs
3. Closer project configs
4. `.opencode/opencode.json(c)` (overrides direct configs)
5. System config (`/etc/opencode`, `%ProgramData%\opencode`, etc.)

Unrelated settings are preserved. Changes apply live; `/reload` forces a full reload.

---

## 20. Graduation checklist

- [ ] I installed OpenCode and verified `opencode --version`.
- [ ] I selected `opencode/deepseek-v4.1-flash-free`.
- [ ] I set it as the default in `opencode.jsonc`.
- [ ] I used `@`, `!`, `/models`, `/new`, and `/sessions`.
- [ ] I created and followed an `AGENTS.md`.
- [ ] I created a custom command and ran it.
- [ ] I created a read-only reviewer subagent and used it.
- [ ] I created a skill and saw it load.
- [ ] I set permission rules and tested a denial.
- [ ] I added and removed/disabled an MCP server.
- [ ] I ran a headless `opencode run` and saved the output.
- [ ] I used `/undo` and `/redo`.
- [ ] I built, tested, reviewed, and documented the Tiny Todo CLI.
- [ ] `opencode stats --cost` shows `$0`.
- [ ] I committed my work to Git.

If you checked every box, you have a complete zero-budget agent workflow.

---

## 21. Next steps

### Practice projects

- A markdown note-taking CLI with search.
- A CSV cleaner with tests and a `--dry-run` mode.
- A small HTTP server with route tests.
- A static site generator with a build command.
- A refactor of one real project file, with tests before and after.

### Skills to deepen

1. **Plan-first development.** Use the `plan` agent for every multi-file change.
2. **Test-driven prompting.** Ask for the test first, then the implementation.
3. **Review loops.** Always run `/review` and a reviewer subagent before committing.
4. **Context hygiene.** Small sessions, targeted reads, `/new` often.
5. **Permission design.** Allow safe commands, deny destructive ones, keep secrets unreadable.

### Explore the docs

- Overview: <https://opencode.ai/docs/>
- Config: <https://opencode.ai/docs/config/>
- Models: <https://opencode.ai/docs/models/>
- Agents: <https://opencode.ai/docs/agents/>
- Commands: <https://opencode.ai/docs/commands/>
- Skills: <https://opencode.ai/docs/skills/>
- Permissions: <https://opencode.ai/docs/permissions/>
- MCP servers: <https://opencode.ai/docs/mcp-servers/>
- CLI: <https://opencode.ai/docs/cli/>
- CLI commands: <https://opencode.ai/docs/cli/commands/>
- Compaction: <https://opencode.ai/docs/compaction/>
- Snapshots: <https://opencode.ai/docs/snapshots/>
- Troubleshooting: <https://opencode.ai/docs/troubleshooting/>

### Optional: themes and keybinds

Terminal appearance and keybindings live in `~/.config/opencode/cli.json`, not `opencode.json`. The easiest path is `Ctrl+P` → **Open settings**. Example:

```json
{
  "theme": {
    "name": "tokyonight",
    "mode": "system"
  }
}
```

### Optional: formatters

Formatting after edits is off by default. Enable built-in formatters when the project already has the tool installed:

```jsonc
{
  "formatter": true
}
```

OpenCode detects tools such as Prettier, Biome, Ruff, gofmt, and others. A formatter only runs when its executable and project requirements are available.

### Optional: plugins

Plugins are code that extends OpenCode with new tools, hooks, commands, or UI. Install only plugins you trust, because they run with your authority:

```sh
opencode plugin list
opencode plugin add <package>
opencode plugin check
opencode plugin update
```

Project plugins can also live in `.opencode/plugins/*.ts`. Plugins are optional for this workshop; skip them until you have a specific need.

### Optional: web and desktop

- Run `opencode serve` to start the API and web server.
- Run `opencode pair` to print one-time browser/app links.
- Desktop builds are available for macOS, Windows, and Linux.

The TUI is enough for this workshop. The server, desktop, and web clients use the same sessions and config.

### Optional: local fallback

If free hosted models disappear, a local model via Ollama is still `$0` in money but costs RAM/VRAM and quality. Treat it as a fallback, not the main path. The workflow in this workshop is model-agnostic.

---

## Appendix A — Starter pack

Copy these files into a new project to reproduce the workshop setup.

### `opencode.jsonc`

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "model": "opencode/deepseek-v4.1-flash-free",
  "default_agent": "build",
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git status *", "effect": "allow" },
    { "action": "shell", "resource": "git diff *", "effect": "allow" },
    { "action": "shell", "resource": "git log *", "effect": "allow" },
    { "action": "shell", "resource": "npm test *", "effect": "allow" },
    { "action": "shell", "resource": "node --test *", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" },
    { "action": "read", "resource": "*.env", "effect": "deny" },
    { "action": "read", "resource": "*.env.*", "effect": "deny" },
    { "action": "read", "resource": "*.env.example", "effect": "allow" }
  ],
  "compaction": {
    "auto": true,
    "keep": { "tokens": 15000 },
    "buffer": "15%"
  }
}
```

### `AGENTS.md`

```markdown
# Project instructions

- Use Node.js built-ins only. Do not add dependencies.
- Put source in `src/` and tests in `test/`.
- Run `npm test` after every code change and report the exact result.
- Prefer small, reviewable diffs over whole-file rewrites.
- Before a multi-file change, state a short plan and wait for approval.
- Never commit secrets, `.env` files, or generated credentials.
- If a requirement is ambiguous, ask one clarifying question.
```

### `.opencode/commands/review.md`

```markdown
---
description: Review a file or the current diff for bugs and missing tests
agent: plan
---
Review the following target: $ARGUMENTS

If the target is empty, review the current `git diff`.

Do not edit files.

Report findings in severity order. For each finding include:
1. Severity: high, medium, or low
2. File and line reference
3. Why it matters
4. The smallest suggested fix

End with the single most important next step.
```

### `.opencode/agents/reviewer.md`

```markdown
---
description: Strict read-only reviewer for correctness and regressions
mode: subagent
model: "opencode/deepseek-v4.1-flash-free#high"
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
  - action: shell
    resource: "git diff *"
    effect: allow
  - action: shell
    resource: "git status *"
    effect: allow
  - action: shell
    resource: "git log *"
    effect: allow
---
You are a strict code reviewer. Do not modify files. You may inspect Git state
with `git diff`, `git status`, and `git log`, but do not run other commands.

Read the requested files and the current diff.
Report only actionable findings:
1. Correctness bugs
2. Missing edge cases
3. Missing or weak tests
4. A simpler alternative, only if it clearly reduces risk

For each finding: severity, file:line, why it matters, and the smallest fix.
If you find nothing, say so explicitly. Do not invent problems.
```

### `.opencode/skills/learning-log/SKILL.md`

```markdown
---
name: Learning Log
description: Create a short learning log after a workshop exercise
---
# Learning Log

1. Read the current `git diff` and the most recent test output.
2. Create or update `LEARNING_LOG.md` with:
   - What changed
   - The exact command that verifies it
   - One thing to try next
3. Keep it under 15 lines.
4. Do not invent results. If a test was not run, say so.
```

---

## Appendix B — Facilitator guide

### 3.5–4-hour agenda

| Time | Activity |
|---|---|
| 0:00–0:15 | Welcome, goals, zero-budget rules, install check |
| 0:15–0:35 | TUI tour + Lab 1 |
| 0:35–0:55 | Lab 2: first change with tests |
| 0:55–1:10 | Lab 3: AGENTS.md |
| 1:10–1:25 | Lab 4: command |
| 1:25–1:30 | Break |
| 1:30–1:50 | Lab 5: agents and reviewer |
| 1:50–2:05 | Lab 6: skill |
| 2:05–2:20 | Lab 7: permissions |
| 2:20–2:30 | Lab 8: MCP (optional) |
| 2:30–2:45 | Lab 9: headless |
| 2:45–2:55 | Lab 10: context and undo |
| 2:55–3:40 | Capstone + showcase |

If you have only 2 hours, do Labs 1, 2, 3, 5, 7, and a shortened capstone.

### Facilitation tips

- Pair beginners with someone comfortable in a terminal.
- Do a live “bad prompt → plan → small diff → test” demo.
- Ask participants to show `git diff` before every commit.
- Normalize saying “the model was wrong; the test caught it.”
- Keep a visible “cost is $0” check at the end.
- Remind people not to paste secrets into the free endpoint.

### Common questions

**Do I need an account?**
No paid account is needed for the free model in this workshop. If your build hides free models, update first and check `opencode models`; the free lineup rotates.

**Is it really unlimited?**
No. Free capacity can be busy or rate-limited. Retry, switch free models, or wait.

**Can I use this at work?**
Only if your organization allows the data to leave your machine and you have reviewed the provider's terms. For sensitive code, use an approved provider or a local model.

**Why does it write bad code sometimes?**
It is a fast, free model. Plan smaller steps, require tests, and review the diff.

**How do I stop spending money?**
Use only `-free` models, remove paid provider keys, skip paid MCP/image services, and check `opencode stats --cost`.

**Where do I go next?**
Pick a real project, write `AGENTS.md`, add tests, and use the plan → build → test → review → commit loop every day.

---

### Final word

The most valuable thing you built today is not the todo app. It is the loop:

```text
plan → small change → verify → review → commit
```

That loop works with a free model, a paid model, or a local model. Keep it, and you can build real software without a budget.
