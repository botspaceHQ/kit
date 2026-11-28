# Keeping sites in sync with the kit

One change in this repo reaches everything. This is the chain:

```
packages/tokens/src/tokens.ts, product.ts      the only place a colour, size or font is written
        │  npm run build
        ├─ @botspace/tokens  theme.css · tokens.json (W3C DTCG, for Figma) · JS
        ├─ packages/product/src/styles/botspace-tokens.css   (generated, CI fails if stale)
        └─ @botspace/marketing  parts · DESIGN.md · logo SVGs · paintings
                │  merge to main
                ├─ kit.bot.space and kit.bot.space/brand redeploy (every push to main)
                ├─ Changesets "Version packages" PR → merge → npm publish + tags + GitHub release
                └─ Renovate on each consuming repo opens the bump PR and automerges it when checks pass
```

## Rules for consumers

- Install from npm. Never copy a component, a hex value or a logo file into a site.
- Use tokens through Tailwind classes or `var(--color-*)`. A hard-coded hex is a bug.
- Point AI tools at `node_modules/@botspace/marketing/dist/DESIGN.md` (or kit.bot.space/brand/design.md) instead of pasting rules into prompts.

## Renovate (botspaceHQ/website and any other site)

Install the Renovate GitHub app on the repo, then add `renovate.json`:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:recommended"],
  "packageRules": [
    {
      "description": "BotSpace kit: bump as soon as it is published, automerge when checks pass",
      "matchPackageNames": ["@botspace/tokens", "@botspace/marketing", "@botspace/kit"],
      "groupName": "BotSpace kit",
      "schedule": ["at any time"],
      "minimumReleaseAge": null,
      "automerge": true,
      "automergeType": "pr",
      "platformAutomerge": true
    }
  ]
}
```

Majors are grouped too but still automerge only if the site's build and tests pass, so keep the site's CI honest (type check, build, a Lighthouse or screenshot check). If you prefer to review majors, add a second rule with `"matchUpdateTypes": ["major"], "automerge": false`.

Dependabot alternative (no app install): `.github/dependabot.yml` with an `npm` ecosystem entry, `groups: { botspace: { patterns: ["@botspace/*"] } }`, daily schedule, plus a workflow that runs `gh pr merge --auto --squash` on Dependabot PRs for `@botspace/*`.

## Visual review before anything ships

Every PR in this repo screenshots each brand page and scene on main and on the PR and reports the pixel change in the job summary, with base, head and diff images as the `visual-diff` artifact.
