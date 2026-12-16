# Architecture rules
- Marketplace pricing uses a single versioned configuration and pure tier-aware engine, shared by calculator, ideal-price simulator and finance defaults, to prevent conflicting fee formulas.
- Until shared persistence is available, marketplace rate settings and pricing snapshots are explicitly device-local and retain versioned configuration with each snapshot; never imply cross-device synchronization.
- Shipping is resolved by final-price and weight with explicit overrides first; unresolved costs calculate as estimated zero and retain provenance, so estimates never block results or appear confirmed.
- Store profile defaults device-locally and resolve blank calculator fields through a pure defaults function with provenance; snapshots retain resolved defaults so later profile edits do not rewrite history.
- Real-sale reconciliation uses pure comparison/adjustment functions and retains the original input and rate snapshot when reopening references, preventing later settings from rewriting historical comparisons.- Strategy and Market Intelligence modules are hidden, not deleted: their sidebar groups stay in code and their routes redirect to /dashboard, so they can be re-enabled later without data loss.
- Lucro Certo links to Criar Anúncio via /criar-anuncio?produto=&plataforma= query params, which prefill the listing form; keep this contract when renaming either side.
- Dashboard quick pricing calls the existing engine and profile resolver; navigation passes only typed cost/price via router state so full pricing retains defaults and snapshot precedence.
- Dashboard indicators aggregate original saved results; rate-status metadata is optional and device-local, separate from fee formulas and estimate provenance.

- The intelligent fashion listing creator opens without user-facing signup and establishes a browser-held workspace credential validated by Edge Functions; all data operations and AI calls use server-side ownership checks and deduplicated job revisions, so legacy creators stay untouched and repeated billing is avoided.

- Listing Edge Functions create their service client through _shared/adminClient.ts, whose fetch retries gateway statuses that never reach the project (e.g. Cloudflare 526), so brief Supabase gateway outages do not surface as errors.
- The intelligent listing creator is hidden like the other retired modules: no menu entry, /criador-inteligente redirects to /dashboard, code, Edge Functions and tables stay so nothing saved is lost.
