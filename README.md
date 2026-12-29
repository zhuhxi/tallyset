# Tallyset · 画正字

[![CI](https://github.com/zhuhxi/tallyset/actions/workflows/ci.yml/badge.svg)](https://github.com/zhuhxi/tallyset/actions/workflows/ci.yml)

**One set, one stroke.** A strength-training log that counts sets the way Chinese speakers tally: every finished set draws a stroke of 正.

**[Open the app](https://zhuhxi.github.io/tallyset/)** · [中文说明](README.zh-CN.md) · [Changelog](CHANGELOG.md)

<img src="docs/screenshot.png" alt="Today's exercises, the red rest timer, and the end-of-workout screen that suggests the next weight" width="720">

The interface is in Chinese.

## What it does

- Shows today's exercises by weekday, with last time's reps and weight on each card.
- One tap logs a set, starts the rest timer and tells you which exercise is next.
- Suggests the next weight when you finish: only if every set was completed and it didn't feel too hard.
- Tracks bodyweight progressions step by step, from pike push-ups up to handstand work.
- Works offline. In Chrome on Android, choose *Add to Home screen*.

## Your data

There is no account, no server and no analytics. Workouts stay in your browser's local storage. Save a backup from the 记录 (Log) tab before you change phones or clear browser data.

A web page can't ring once the phone is locked, so keep the screen on while you rest.

## Run it locally

Needs Node 22 and Google Chrome.

```bash
npm ci
npm test          # builds dist/ and runs both browser test suites
npx serve dist    # any static file server works
```

| Path | What's in it |
|---|---|
| `www/index.html` | The whole app: plan, styles and logic in one file, no framework |
| `www/shell.js` | Glue for the Android build; does nothing in a browser |
| `web/` | Offline support, home-screen icons |
| `tests/` | Browser tests, mostly about never losing or misrecording a workout |

## How it is maintained

One maintainer, working with AI agents that each take a role: product, design, development, QA and release. No update skips a step. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

The weekly plan and progressions follow the public Bilibili videos linked inside the app. They are not medical advice: stop if something hurts.
