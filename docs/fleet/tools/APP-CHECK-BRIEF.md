# How one app is described and tested (fleet full pass, 2026-12-22)

This is the brief every app check follows, so every app gets the same work.
It is read-only work: the app is never changed here. Fixes come later, in Part 6.

## Rules

- Work only in `C:\Users\joshu\Documents\Lane1010011cc\AbstractFlowState-Apps`.
- Change no app file. Run no git command that changes anything. Install nothing.
- The laptop has 4 GB of RAM: one file open at a time, no browsers except the checker's own short Edge parse.
- Write in plain English and short lines. Say "the mind", never "the brain".
- Write only what the code actually does. Never guess. If something cannot be told from the code, write "unclear from the code" and say why.
- Never skip, sample or summarize the code to save time. Read every line of code.
  Long data blobs (base64 pictures, big number tables, embedded libraries that are plainly a known minified library) may be identified and stepped over, and the report must say which lines were stepped over and what they are.

## Steps

1. Run `python docs/fleet/tools/fleet_check.py <app file>` and read all of its output.
   For a folder app also run `python docs/fleet/tools/fleet_check.py --js <every .js file of the app>`.
   For a Python tool run `python -m py_compile <file>` on each file (delete any `__pycache__` it makes that was not there before).
2. Read the whole app, top to bottom, in pieces. Keep notes in the report part file as you go, so nothing is lost.
3. Check every flag the checker raised by reading the code around it. Many flags are false alarms (ids built at run time, handlers attached by class, functions defined inside objects). Only keep what is real.
4. Do the seven checks below by reading.
5. Write the two part files (formats below).

## The seven checks

1. **Loads:** HTML well formed, every script and style tag closes, every linked file or CDN path exists or is a real URL, nothing points to a path on this laptop.
2. **Script errors:** the checker's syntax result, plus by reading: undefined variables and functions, typos in names, calls to functions that do not exist, code that runs before the element it needs exists.
3. **Buttons:** every button, link, slider, input, tab and key shortcut. Find the code behind each one and confirm it does something real. Flag any with no handler, a handler that points to a missing function, a dead link, or an empty placeholder.
4. **Phone and desktop:** touch (or pointer) events as well as mouse events where the app needs them, viewport tag present, nothing fixed-width that breaks a phone screen.
5. **Saving:** every localStorage key that is written is also read back correctly; no JSON.parse on data that can be missing or damaged without a fallback.
6. **Leftovers:** dead code, duplicate functions, console.log spam, unused variables, commented-out blocks.
7. **Placeholder pages:** "coming soon", "TODO", lorem ipsum, empty tabs.

Also note any place the visible text says "brain" (Lane's rule is "the mind").

## What counts as a problem

- Give the line number, what goes wrong for the person using the app, and the smallest fix that keeps every feature and the look.
- Mark each one **sure** (you traced the code and it fails) or **possible** (looks wrong, could not be proven by reading).
- Mark **needs Lane** when there are two ways to fix it that change how the app works.
- Style choices, speed ideas and new features are not problems. Do not list them.

Status words: **clean** (nothing real found), **minor problems** (works, some things are wrong), **broken** (does not load, or a main part does not work).

## Part file formats

`docs/fleet/parts/<slug>.desc.md`:

```
## <Name>

- **Path:** `<path>`
- **What it is:** one sentence.
- **What it does:**
  - one line per tab, mode, screen and main control, and what each does
- **On a phone:** ...
- **On a desktop:** ...
- **What it saves:** localStorage keys by name and what each holds, files, or nothing.
- **Needs from the internet:** each CDN library, API or live data source, and what happens with no connection.
- **Notes file:** path and what it says is still to do, or "none".
- **Tour:** yes (what kind) or no.
```

`docs/fleet/parts/<slug>.report.md`:

```
## <Name>

- **Path:** `<path>`
- **Status:** clean | minor problems | broken
- **Read:** how many lines were read, and any lines stepped over and why.
- **Script check:** the checker's syntax result.
- **Controls checked:** how many, and how many work.

### Problems

1. **<short name>** (line N, sure|possible[, needs Lane]): what goes wrong. **Fix:** ...

(or "None found.")

### Checker flags that turned out fine

- one line each, with why
```

## Things learned on the first apps (apply to every app)

- Before reading, list lines over 3000 characters with a small python one-liner. Find out what each holds. Data (base64 pictures, number tables) or a known library that you can identify may be stepped over, and the report says so. The app's own code on a long line must still be read, by slicing it with python.
- The checker does not follow id helpers written as `$('#id')`. If the app uses one, check ids with your own small python pass.
- Many of Lane's apps were built as Claude artifacts and use `window.claude` or `window.storage` (host features that exist only inside claude.ai; a common one is `window.claude.use('downloads')` for saving files). If the app does, say exactly what works and what does not on the plain GitHub page (https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/<path>), and report every save, export, download or AI button that cannot work there. The usual smallest fix for saving is a plain blob link with `download` when the host is missing.
- Installable apps: check the manifest (valid JSON, start_url, scope, icons exist with exact case and real sizes), the service worker (registered at a path that exists, every cached file exists, offline answer, and that its activate step deletes only its OWN old caches: all of Lane's apps share one web address, so deleting every other cache wipes the other apps' offline copies), and that no path starts with "/" (the site is served from a sub-path).
- In the description, say whether the code has any price, payment step, login or outside AI/API call.
- Use the Bash tool (Git Bash), `cd` to the repo in each command. node is NOT on this laptop; do not look for it. Temp files go in the system temp folder and are deleted.
- Do the apps you are given ONE AT A TIME, finishing both part files for one before opening the next. Append findings to the report part file as you read, so nothing is lost.

## What to send back when done

Per app, compact:
1. Status (clean / minor problems / broken)
2. Lines read, lines stepped over and why
3. Every problem: line number, sure/possible, needs Lane or not, one-line fix
4. Tour yes/no (what kind); notes file; internet needs; localStorage / IndexedDB keys
5. Anything you could not finish, said plainly. Never claim work you did not do.
