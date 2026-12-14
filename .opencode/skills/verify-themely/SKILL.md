---
name: verify-themely
description: Drive Themely (Next.js theme customizer web UI) the way a merchant user does — launch the production build, exercise every settings tab and preview mode with playwright-cli, capture screenshots/snapshots/console/network evidence, and clean up only what the run started. Use before declaring any UI change done, when asked to verify/QA/dogfood Themely, or when a visual or interaction bug is reported.
---

# Verify Themely

Themely is a single-page Next.js app: left settings panel (5 tabs —
General, Header, Hero Section, Featured Products, Footer), right
live storefront preview (Desktop/Tablet/Mobile frames). No auth, no
backend; all state is client-side `ThemeConfig` persisted to
localStorage (draft + saved snapshot). The `/styleguide` route is
throwaway Phase 3 scaffolding — never drive it as product proof.

Read `features/README.md` first, then the feature file for the
journey under test. Drive only an instance this run started.

## Launch

From the repo root (Node 24, npm; deps already installed):

```bash
npm run build
setsid npm run start -- -p 3100 > /tmp/opencode/qa-server.log 2>&1 &
echo $! > /tmp/opencode/qa-server.pid
```

Ready means usable, not just listening: the Doctor check below
passes (HTTP 200, correct title, editor shell rendered). Teardown
kills the recorded process group only:

```bash
kill -- -"$(cat /tmp/opencode/qa-server.pid)" 2>/dev/null
```

Never kill by process name (`pkill next`) — a stale server from an
earlier session once answered on this port with an old build.

Harness (outside the repo, zero repo dependencies):

```bash
mkdir -p /tmp/opencode/qa/output
cd /tmp/opencode/qa && npm init -y
npm i -D @playwright/test@1.65.1 @axe-core/playwright
```

Pin 1.65.1: it bundles `playwright-cli` (`npx playwright cli …`)
and matches the cached Chromium 1255 browser — no download. Run
harness commands from `/tmp/opencode/qa` so `.playwright-cli/`
artifacts land there, not in the repo. Exploratory driving uses
`npx playwright cli` commands; repeatable proofs may also be
Playwright Test specs in the harness using role/label locators.

## Doctor

Read-only; run first whenever anything looks off:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:3100/
curl -s http://127.0.0.1:3100/ | grep -o "<title>[^<]*</title>"
ss -ltnp | grep 3100   # owner must be the PID this run started
```

Pass = `200`, title `Themely — Theme Customizer`, and the port
owner is this run's server. Also confirm a clean slate:
`playwright-cli localstorage-clear` (both `themely-theme-*` keys)
before each journey, or use a fresh isolated tab/context.

## Drive

- Loop: `snapshot` → act on the fresh ref → `snapshot` again.
  Refs (`e12`, …) are invalidated by navigation/rerenders; never
  reuse a stale ref or guess by coordinates.
- Prefer accessible names: snapshot refs whose tree line carries
  the role + name you intend (`[textbox] "Store name"`). Tabs are
  `tab "General"` etc.; switches are `switch "Show announcement
  bar"`; color hex fields are textboxes named `Primary color hex
  value`.
- Type like a user in evidence flows (`type`, character by
  character) — it exercises the intermediate-draft behaviour of
  URL/color fields; use `fill` only for speed outside evidence.
- Preview links are inert by design (`preventDefault`): clicking
  nav/hero/footer links must never navigate away from the editor.
- Order matters: snapshot diffs after each action are the
  cheapest proof that the preview reacted.

## Evidence

- Capture the action **and** the resulting state (before/after
  screenshots), not only the final screen.
- Screenshots: `playwright-cli screenshot --filename=<run>/<step>.png`
  into `/tmp/opencode/qa/output/<run-id>/`; keep the ARIA snapshot
  (`snapshot --filename=…`) beside each screenshot.
- Verify side effects beyond pixels where the feature promises
  them: localStorage (`localstorage-list` shows both
  `themely-theme-draft-v1` and `-saved-v1`), downloaded JSON file
  contents (export), preview DOM text/order after reorder.
- Console/network: `playwright-cli console` and `requests` after
  interactions; failed image requests are expected only in the
  deliberate broken-URL steps.
- A skipped/unreachable path is reported with the attempted
  command and unmet precondition — never reported as verified
  through a different path. Retest each alleged bug once before
  documenting it (reproducibility first).

## Cleanup

Kill only the recorded server process-group (Launch) and close
browser sessions (`playwright-cli close-all`). Cleanup removes
instances and scratch state only — screenshots, snapshots, traces
and downloads under `/tmp/opencode/qa/output/<run-id>/` survive
teardown by design; confirm they still exist after cleanup.

## Helpers

No helper scripts ship with this skill. Doctor and Launch above
are the complete executable recipes; harness specs (when used)
live in `/tmp/opencode/qa/tests/` and are invoked with
`npx playwright test` from that directory.

## Maintenance

Keep the feature map honest with the `maintain-verification-skill`
skill after UI changes: update Gotchas with proven findings, never
weaken a journey to make it pass.
