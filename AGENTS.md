<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Project rules
- Landing page sections live in src/components/site/, composed in src/routes/index.tsx; keeps each section editable on its own.
- Animations use `motion` (motion/react) and must honour useReducedMotion / prefers-reduced-motion.
- Contact form inserts into public.contact_requests from the browser (anon INSERT-only RLS, no reads); owner reads submissions in the backend.
- Owner photos are Lovable Assets pointers in src/assets/*.asset.json.
- Personal fun facts are rendered as a quiz by a separate FunFacts component within About, keeping the biography and fact layout independently editable.

- Portfolio concept images use asset pointers and are labelled as generated; project previews use the shared Dialog for keyboard dismissal and focus management.
- Website prices and service exclusions live in shared pricing data consumed by the section and tests, so displayed offers stay consistent with tested business rules.
- The local map uses Leaflet with OpenStreetMap raster tiles and attribution; dynamically import Leaflet inside an effect to keep browser globals out of SSR.
- React Bits components live untyped in src/components/reactbits/ with a declare-module .d.ts; render WebGL ones client-only (lazy + mounted) to avoid SSR document access.
