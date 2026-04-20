# React Debugging Checkpoint

This project is a small React application designed for debugging practice with **React Developer Tools**.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the local URL shown by Vite.
4. Open React Developer Tools (`Components` and `Profiler` tabs).

## App Structure

The app now contains multiple components with state and props:

- `App` (state owner)
- `SummaryCard` (receives derived totals via props)
- `TaskList` (receives `tasks` and `onToggle` props)
- `TaskItem` (receives one `task` and toggles updates)

This gives a clear component tree and data flow to inspect in DevTools.

## Debugging Process (What Was Checked)

### 1) Inspect component tree

In React DevTools `Components` tab:

- Selected `App` and verified `tasks` state is an array of objects.
- Selected `SummaryCard` and verified `totalTasks` / `completedTasks` props.
- Selected `TaskList` and `TaskItem` to verify each item receives the correct `task` object.

### 2) Validate state and props behavior

- Toggled checkboxes and watched `tasks` state update in `App`.
- Confirmed `SummaryCard` values update after each toggle.
- Confirmed completed task styling updates immediately.

### 3) Diagnose and fix issues

The checkpoint required a realistic debugging scenario with components, props, and state. The previous codebase was only the Vite starter counter, which did not satisfy the debugging objectives.

Fixes implemented:

- Replaced starter view with a multi-component task tracker.
- Added lifted state in `App` and immutable updates via `setTasks`.
- Added explicit prop passing across child components.
- Added derived completion rate logic with safe zero-division handling.
- Updated styles in `src/App.css` for clear visual feedback while debugging.

## Verification

The following checks were executed after fixes:

```bash
npm run lint
npm run build
```

Build succeeds and lint passes, confirming the app is in a valid state.

## Files Updated

- `src/App.jsx`
- `src/App.css`
- `README.md`

## Optional DevTools Checks

- Use DevTools to edit a `TaskItem` prop temporarily and observe UI changes.
- Record a short interaction in the `Profiler` tab and inspect render commits.