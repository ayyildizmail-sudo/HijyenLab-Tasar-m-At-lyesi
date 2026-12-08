# Source-derived grouped photo proposal

This is an **adapted idea preview**, not a claim of exact logo extraction, original ink certification or print-ready reconstruction. The full original photo remains the comparison source. Existing accepted photo routes are not replaced; the new adapter is intended for the unsupported-photo fallback.

## Public integration contract

`AdaptedPhotoProposal.prepare(decodedImage, createCanvas, {trace?})` returns null or:

- `canvas`: grouped white-alpha mark layer, for the selected product with the inferred flat background. It must not be converted to an opaque rectangle over material shading.
- `background`: inferred flat RGB hex, not a certified Pantone/physical ink.
- `canonicalCanvas`: independently checkable exact background/white raster. It is a palette witness, **not** the rendered material image. White is substrate; the proposed colored ground contributes one ink.
- `comparisonCanvas`, `uncertainCanvas`: oriented rectified source-mask comparisons.
- `processing`: source dimensions/box/quad; quarter-turn orientation proposal; crop coordinates; retained row evidence; explicitly excluded and uncertain regions; palette witness counts and limitations.

The adapter never changes application state. The UI must bind the current source hash, operation, revision and actual output pixel digest; preserve original comparison; visibly disclose adaptation/exclusions; require the ordinary current-appearance approval; and count rendered mark colors plus the selected background exactly once. Module success alone grants no approval, quote permission or original-ink certification.

Dependencies are `experimental-colored-packet.js` and `experimental-packet-grouping.js` (historical filenames). These underlying proposal stages remain ineligible **alone**; the normal wrapper adds source retention, orientation and uncertain-row checks. No brand names, source hashes, hand-picked coordinates or particular hue are production selection rules.

## Guards

- Source-resolution decode and fixed bilinear analysis sampling avoid engine-dependent canvas downscale geometry.
- Hue-family coherence, four supported boundaries, bounded convex quadrilateral, and source-size limits.
- An adaptive relative-chroma fallback admits dimmer carrier families only with the same physical boundary evidence; low-contrast boundaries still decline.
- Another plausible bounded colored carrier causes rejection, even if too wide for the selected-carrier geometry.
- Coherent foreign-color or dark regions of 9+ source-resolution pixels decline the neutral-only route rather than disappear.
- Main layout is grouped proportionally; technical peripheral text is intentionally omitted and reported. Source pixels within the grouped crop are not redrawn or stretched.
- Quarter-turn proposals require a clear supporting-row layout and retained alpha fraction above 65%; ambiguity declines. This is not OCR or semantic reading-direction certification.
- Actual uncertain pixels overlapping retained row envelopes decline. Other uncertain exclusions remain visible review requirements; the code does not certify them as glare.

## Validation scope

Exact quarter-turn variants, red/blue/green/low-chroma synthetic controls, small genuine colored/dark marks, competing carriers, clipped/empty sources, symmetric orientation and inside-row uncertainty are tested synthetically; this is not universal photo coverage. Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı.

The prototype's source-ground, source identity, front approval and palette/pricing guards must be tested at full UI level separately. No production publish is authorized by a module test result.

## Test kapsamı

Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı. Bu modül artık yalnız sentetik görsellerle test edilir; gizli fikstür çözücüsü ve ilgili ortam değişkenleri yoktur.

Run `node --test tests/adapted-photo-proposal.test.cjs tests/experiments/packet-grouping.test.cjs` for the core synthetic checks. `tests/experiments/colored-packet-diagnostic.test.cjs` retains the historical lower-level synthetic diagnostic tests.
