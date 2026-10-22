# Agnostic low-LOC Voxel refinement

## Scope
- Candidate a33771f5163229224e029cfa7ea23750fa530f2d.
- Existing renderer remains the single owner. Net87 production lines, no new production files, dependencies, endpoint, site key or site-specific branching.
- Schema-driven repeater move up/down preserves whole rows, including unknown children.
- Per-field Reset removes that field from the sparse patch. Last reset restores undefined instead of copying remote values into a write.
- Known read projections canonicalize recursively through repeaters without mutating remote data. Unknown children stay intact.
- Preserved top-level media/taxonomy/relation values show destination-provided labels as escaped text, with ID fallback. Nested preserved values use IDs, avoiding positional metadata ownership after reorder.
- Existing-target response must include loaded values before editing. Discovery remains all-or-nothing.
- Shared input attributes, action styles and one patch writer avoid parallel recipes. Group names, help descriptions and keyboard focus rings improved.

## Local verification
- Baseline225 pass,1 optional skipped,10 suites.
- Reset/reorder/recursive-projection tests first failed3/10 before implementation, then passed.
- Final234 pass,1 optional skipped,10 suites.
- New regressions also cover actual enriched sibling edit, late old-type success, target-ID cache/patch switching, late abandoned-target rejection, unavailable existing-target values, escaped display labels and accessible descriptions.
- Stable per-mount SWR test cache replaced recreated cache provider.
- Frontend and production backend TypeScript passed. A strict implicit-any in an intentionally undefined test fixture was found and corrected, then checks rerun.
- Prettier and git diff checks passed.
- Independent reviewer confirmed234 passing tests,1 skipped, no material blockers, no site-specific logic or new APIs. Two review nits fixed: removed positional nested read metadata, removed redundant recursive child normalization and linked group descriptions.

## Deliberate limits
- Media, relation and taxonomy pickers remain preserved/read-only. No guessed field-to-taxonomy mapping or unbounded term fetch.
- No production article writes during QA.
- React test act warnings predate the refinement and remain visible, not suppressed.
- Same-stack programmatic type change followed immediately by submission is not an atomic transaction. No confirmed ordinary user-event exploit was found. Existing scope effect, destination-keyed SWR and deferred/cached response tests protect normal UI operation.

## Release
CI https://github.com/klarc-dev/postiz/actions/runs/39759472842 réussie. Coolify rfacosnmlb3gqrjt0wsdj1ho terminé à10:11:35UTC, version visible klarc-v2.25.1-a33771f5.
- Éditeur réel97571 : Move Points clés2up affiche l’ancien deuxième élément en premier, puis Reset rétablit l’ordre distant. Modification temporaire H1 puis Reset rétablit exactement la valeur distante.
- Libellé préservé affiché Article (#19), sans nouvelle requête de choix.
- Captures refinement-desktop.png et refinement-mobile.png relues visuellement. À390px, largeur document390 et cinq points clés, actions et focus visibles sans débordement.
- Lecture authentifiée des valeurs avant/après strictement identique JSON.stringify, aucune sauvegarde/publication article, état QA abandonné par reload.
