# Contributing

Thanks for helping improve this list!

## Link criteria

A resource is accepted if it is:

1. **Free** or has a meaningful free tier / free audit option
2. **Authoritative** — maintained by a university, recognized practitioner, or a high-signal community (e.g., 500+ star GitHub repo, official docs, well-known YouTube educator)
3. **Not already present** — run a search first
4. **Alive** — the link-check CI must pass on the PR

## How to submit

1. Fork the repo
2. Edit `data/resources.json` (the single source of truth)
3. Run `node scripts/gen-branches.mjs` to regenerate branch pages
4. Open a PR describing: the branch/topic, the resource, and why it clears the bar

## Platform tags

Prefer the most specific tag: `MIT OCW`, `Stanford`, `Coursera`, `edX`, `YouTube`, `GitHub`, `Reddit`, `LinkedIn`, `Official`, `Book`, `Tool`, `Community`.

## Difficulty tags

- `Beginner` — no prior engineering coursework assumed
- `Intermediate` — comfort with calculus + one programming language
- `Advanced` — upper-undergrad / graduate level

## Style

- Keep descriptions under 140 characters
- Prefer primary sources over aggregators
- No affiliate links
