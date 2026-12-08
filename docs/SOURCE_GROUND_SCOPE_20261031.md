# Source-ground scope guard

General mechanism, not customer/brand-specific logic. `SourceGroundScope.resolve` distinguishes selected native/isolated artwork, an explicit user-selected brand ROI, unisolated scene, and source-bound reviewed product evidence. Shape or border-color confidence alone never establishes package ground.

- Native colored artwork with exterior margins, circular/panel framing or ambiguous surface evidence stays local on default white packaging. An opaque flat edge-to-edge colored field now supplies an **appearance recommendation** using its exact detected color. It is not proof of the source product ground (`sourceGroundVerified:false`); normal front-appearance approval remains required and the visible color-change control allows a white/local-panel alternative. Automatic colored-background masking is disabled; no letter redraw, palette merge, or alpha-hole change.
- Existing photo routing/retention gates remain authoritative. Isolated photo alpha defaults to white; sampled table/fabric colors are not synthesized as backing and never become full-package ground. An inverse alpha candidate may still need review/reselection for contrast; this guard is not universal semantic recovery.
- Explicit selected-region imports still require existing uniform-edge/clipping/retention checks. For a colored ROI, original rectified ROI pixels stay local rather than being globally removed. No full-source widening or fabricated field.
- Customer package-color choice remains authoritative, but cannot authorize whole-photo placement. White-carrier restrictions still apply separately.
- Reviewed product-ground evidence is supported only when source SHA matches, scope is package, and basis is reviewed product-region. `source-package-ground.js` additionally detects bounded technical-layout evidence: a sealed-packet silhouette plus an independent matching packet/flat-layout region. This produces only a proposal, with source SHA and PDF page binding and color agreement with the selected artwork. It does not select or paste the complete proof, certify physical inks, or claim universal product recognition. A lone rectangle, circle, screenshot panel or photographic scene is not this evidence.
- Ground metadata binds current source SHA and clears at new upload. Reset/undo/source/product refresh re-evaluate scope. Legacy draft auto colors have no implied approval: original value stays recoverable via optional backgroundIntent, white fallback shows a notice. Explicit manual intent roundtrips.
- This module never modifies inks or financial rules. Existing3 inks remain3; white OPP is zero. No new fourth color or unnecessary reduction.

Tests: source-ground-scope, source-ground-integration, background, brand-region, combined-inks, photo-surface-routing, screenshot-background, white-carrier-ui, photo-editor-race, navigation-scroll-stability, all draft suites passed in focused validation. Full release build and browser QA remain separate. No generated demonstration is application evidence.

## November 2 repair: source package ground regression

Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı. `tests/source-package-ground.test.cjs` yalnız sentetik durumları denetler.

Synthetic counterexamples cover padded rectangles, circles, frames, transparency, gradients, multiple hues, source/page changes, exact-source-color ink deduplication, and non-native extraction provenance. Scope/proposal detection never modifies pixels. These focused tests do not constitute full browser, export, or deployment verification.

### Placement and bounded technical-proof extraction

The native proposal also records the visible contrasting marking bounds for placement only. An intentionally low color-distance threshold includes faint separate marks; all original pixels still draw through the same-ground material path. No alpha deletion or new graphic is produced. Opaque blank canvas margins no longer force the business mark to render tiny.

`prepareTechnicalProof(image, createCanvas)` requires independent matching flat-layout and sealed-packet geometry. It retains the original straight body of the **unique marked packet**, excludes a genuinely blank reverse, verifies no contrasting interior marking was left outside the selected body, and declines into selection when multiple or uncertain marked faces exist. Selection is not based on top/front position, customer name or hue. The retained canvas is byte-for-byte the original source crop. The normal ingress handler must consume this result before generic flat/native routing; evidence metadata alone is insufficient to prevent whole-proof placement.

Gerçek teknik föy örnekleriyle yapılan eski doğrulamalar ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı; davranış sentetik durumlarla denetlenir.

### Ground-role palette identity

The retained original crop can yield an edge-median RGB differing by one channel from its accepted-artwork palette centroid. `canonicalGroundPalette` aliases only a unique, independently edge-connected ground core within RGB distance 4 to the current source-proposed ground; a competing nearby core, uncertain/photo palette or altered unrelated ground declines. Original sampled palette is retained in `sampledColors`, role evidence in `groundRole`, and all source pixels/count/foreground colors remain unchanged. The caller must bind this to the current source proposal and exclude manual colors/recolor. This prevents counting the same ground twice; it does not force a customer-specific count or merge genuine nearby foreground inks.

### V84 bounded low-resolution native ground

A `coherent-small-flat-ground` detector result is now eligible for an appearance
proposal only after independent pixel checks: opaque flat artwork, short side
32–63 px, area at most 32,000 px, connected ground at least 65%, three 2-pixel
sides at least 98.5% ground-consistent, and the fourth side returning to at least
98.5% matching ground at the next inward pixel line. This is a narrow boundary
contamination exception, not a global confidence reduction. It preserves every
source pixel; it does not certify original package color or permit background
removal. Existing SHA binding, customer override, scene exclusion, and normal
appearance approval remain required. Source clarity is a separate concern.

Regression: `node --test tests/small-native-ground.test.cjs` (yalnız sentetik). Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı.
