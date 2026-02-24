## Cursor Cloud specific instructions

### Overview

Ant Colony Sim is a browser-only ant colony simulation game built with TypeScript + Vite (Canvas 2D). There is no backend, database, or external API. The only service is the Vite dev server.

### Running the dev server

```bash
npm run dev -- --host 0.0.0.0
```

The game is available at `http://localhost:5173/`. See `README.md` for standard commands.

### Important caveats

- **No test framework**: The project has no automated tests configured (`package.json` has no `test` script). Manual browser testing is the only way to verify functionality.
- **`npm run build` fails**: The build script runs `tsc && vite build`, and `tsc` currently fails due to pre-existing strict TypeScript errors (unused variables, type mismatches in `src/game/ai/AntAI.ts` and `src/game/ai/SoldierAI.ts`). The Vite dev server works fine because it uses esbuild for transpilation (no type checking).
- **No lint tooling**: There is no ESLint or Prettier configured. `npx tsc --noEmit` is the closest available static check.
- **Pure client-side**: No secrets, databases, or external services are needed.
