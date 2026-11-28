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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application rules
- Keep the public offer as a single index route with normal external claim links; account signup and credit issuance happen on the existing service, not in this app.
- Define offer amounts, prices, multipliers, shared terms, and FAQ entries in a browser-safe offer module so page content, structured data, and rule tests share one source.
- Keep illustration styles and semantic visual tokens in the global stylesheet; the OTP phone is a self-contained CSS illustration without external media dependencies.
- Use progressive IntersectionObserver reveals and CSS motion with reduced-motion fallbacks; server-rendered page content stays visible without JavaScript.
- Use native details for FAQ disclosure and the shared FAQ entries for JSON-LD; search metadata must self-reference the deployed page rather than the external account service.
- Keep mock claim notifications isolated from real activity, visibly labeled as fictional demos, with dismissal and reduced-motion-aware rotation; do not imply verified customer events from local sample data.
