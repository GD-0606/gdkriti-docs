# gdkriti-docs

Storybook catalogue for the GDkriti UI library (**कृति · creations by GD**). Browse every
component, its props and live examples, plus the design tokens.

Part of the GDkriti polyrepo: `gdkriti-config` → `gdkriti-tokens` → `gdkriti-ui` → **`gdkriti-docs`**.

This repo publishes nothing. It installs `@gdkriti/ui` and `@gdkriti/tokens` **from npm**, exactly
like an outside app, so it also proves the published packages work.

## Pages

- **Introduction**: what GDkriti is and how to install it
- **Getting Started**: install, CSS imports, theming, Tailwind preset, `cssVar()`
- **Design Tokens**: colour, spacing, radius, typography and shadow tables, generated from `@gdkriti/tokens`
- **Components**: stories with a props table, light/dark switcher and an a11y (axe) panel

## Develop

Needs Node 22 and pnpm.

```powershell
pnpm install
pnpm storybook        # http://localhost:6006
pnpm build-storybook  # static site in storybook-static/
pnpm check            # typecheck, lint, format check, Storybook build (same as CI)
```

### Trying an unreleased ui/tokens change

Use `yalc`, never `npm link` or relative paths, and don't commit the result:

```powershell
# in gdkriti-ui
pnpm build; npx yalc publish
# here
npx yalc add @gdkriti/ui; pnpm install
# when done
npx yalc remove --all; pnpm install
```

## Updates

[Renovate](https://docs.renovatebot.com/) (`renovate.json`) opens PRs when new `@gdkriti/*` versions are
published. Patch releases auto-merge once CI passes. While the packages are on 0.x, minor
releases can be breaking, so those wait for review. Other dependencies come as one grouped PR
each Monday.

When `@gdkriti/ui` changes a component's props, update the `argTypes` in its story: the props
table is written by hand because Storybook can't read component source from npm.

## CI

`.github/workflows/ci.yml` runs on every PR and on `main`: typecheck, lint, format check and
`storybook build`. The built site is uploaded as the `storybook-static` artifact.
