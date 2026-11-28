# Changesets

Every PR that changes a package adds a changeset: `npx changeset`, pick the packages, pick patch, minor or major, and write one line for the changelog. Commit the file with the PR.

When PRs land on main, the Release workflow keeps a "Version packages" PR open with the version bumps and changelogs. Merging that PR publishes to npm, tags the release and redeploys kit.bot.space. The website picks up the new versions on its own (Renovate).

- Patch: a fix or a value tweak that should look the same.
- Minor: a new part, prop, token or page.
- Major: a renamed or removed part, prop or token.
