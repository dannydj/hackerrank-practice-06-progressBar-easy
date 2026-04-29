# Exercise: Progress Bar

### Estimated Time

20–30 minutes

---

## Context

You are working on a task-management dashboard. The design team has requested a reusable `ProgressBar` component that visually communicates completion percentage and is fully accessible to screen-reader users.

The component shell already exists. Your job is to complete the missing implementation so all tests pass.

---

## Goal

Implement a `ProgressBar` React component in TypeScript that:

- Accepts a `value` prop (0–100) and a `label` prop.
- Renders a filled bar whose width reflects the percentage.
- Displays the percentage as text inside (or beside) the bar.
- Exposes proper ARIA attributes for assistive technologies.
- Clamps out-of-range values gracefully.

---

## User Stories

- As a user, I can see a bar that fills from left to right as progress increases.
- As a user, I can read the current percentage inside or beside the bar.
- As a screen-reader user, I hear the current progress and its range when I focus the element.

---

## Acceptance Criteria

- [ ] The component renders an element with `role="progressbar"`.
- [ ] `aria-valuenow` reflects the current (clamped) value.
- [ ] `aria-valuemin` is always `0`.
- [ ] `aria-valuemax` is always `100`.
- [ ] `aria-label` uses the `label` prop.
- [ ] The inner fill element (`data-testid="progress-fill"`) has `style.width` set to `"<value>%"`.
- [ ] The clamped percentage is rendered as visible text (e.g. `"42%"`).
- [ ] A `value` of `-50` is treated as `0`.
- [ ] A `value` of `200` is treated as `100`.
- [ ] Re-rendering with a new `value` prop updates the fill width and ARIA attributes.

---

## File Structure

```
src/
  components/
    ProgressBar.tsx        ← INCOMPLETE – implement here
    ProgressBar.module.css ← provided, no changes needed
  tests/
    ProgressBar.test.tsx   ← failing tests – do not modify
    setup.ts               ← provided
  App.tsx                  ← visual demo shell, provided
  App.module.css           ← provided
  index.css                ← provided
  main.tsx                 ← provided
```

---

## What You Must Implement

Open `src/components/ProgressBar.tsx` and complete the four TODOs:

| TODO | What to do |
|------|-----------|
| TODO 1 | Clamp `value` to `[0, 100]` using `Math.min` / `Math.max` |
| TODO 2 | Add `role`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-label` to the track container |
| TODO 3 | Apply `style={{ width: '<clamped>%' }}` to the fill element; also add `data-testid="progress-fill"` |
| TODO 4 | Render `<clamped>%` as visible text inside the fill (or beside it when value is 0) |

---

## Commands

```bash
# Install dependencies
npm install

# Run tests in watch mode (start here)
npm test

# Run tests once (CI style)
npm run test:run

# Start the visual demo
npm run dev
```

---

## Evaluation Rubric

| Area | Positive Signal | Concern |
|---|---|---|
| Problem Understanding | Reads acceptance criteria and tests before touching code | Jumps straight to coding without reading the tests |
| Coding Fluency | Uses `Math.min`/`Math.max` cleanly; no imperative branching | Writes if/else chains for clamping; forgets TypeScript types |
| Accessibility | Knows ARIA progressbar pattern without looking it up | Missing `aria-valuemin`/`aria-valuemax`; wrong role |
| Edge Cases | Handles -50, 0, 100, 200 naturally via clamping | Hardcodes 0 or 100 as special cases |
| Test-Driven Approach | Runs tests first, uses failures to guide implementation | Ignores test output; verifies only visually |
| Component Design | Keeps logic inside the component; no side effects | Lifts state or mutates props |

---

## Tips

- Run `npm test` first. Read every failing test description before writing any code.
- The tests use `data-testid="progress-fill"` to find the inner fill element — make sure your markup includes that attribute.
- The `role="progressbar"` + `aria-label` combination is what lets `getByRole('progressbar', { name: '...' })` find your element.
- ARIA attribute values must be **strings** in HTML (e.g. `aria-valuenow={clamped}` — React handles the conversion).
