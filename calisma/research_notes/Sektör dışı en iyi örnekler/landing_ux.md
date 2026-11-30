# Benchmarking HijyenLab's new homepage against 6 best-practice landing pages from other sectors

**Method and access limits (read first).** Direct page loads were blocked in this research environment: `stripe.com` and `www.nngroup.com` both failed DNS resolution in the sandbox ("outside the session's allowed network domains"). After those failures, no further direct fetches were tried. Everything about the six benchmark sites comes from search-engine extracts, design teardowns, award listings and the companies' own help/news pages. Live timing, DOM structure and performance of those sites were **not inspected directly**. Items marked **[unverified]** come from secondary or unofficial sources only. HijyenLab facts come from `calisma/NOTLAR.md` (local, read only).

**HijyenLab baseline (from NOTLAR.md):**
- Hero ("Editoryal çerçeve"): a vertical sector list with progress lines that can be clicked. It advances every 6.5 s. It pauses on mouse hover, and auto-advance stops on click. It starts only after the full page load. Only the first photo loads immediately and the next one is preloaded. Large phone and WhatsApp buttons sit at the bottom left.
- Reference marquee: 39 logo packs in 4 rows (10-10-10-9) that drift alternately left and right. It pauses on hover. It takes 33–37.4 s on desktop and 27.5–30.8 s on phone. Each logo was rebuilt to scroll independently because of an iPhone bug.
- Hot/cool toggle ("Bir havlu, iki karşılama"): auto-switches every 5 s and stops when the visitor taps the toggle. The default state follows the season.
- Global rules: animations use transform/opacity only, run only while the section is in view and the tab is visible, and turn off under "reduce motion". No external libraries.
- Other sections: free sample section (3 steps, WhatsApp with a prefilled message, "Formla iste"), certificate seals, and the embedded Tasarım Atölyesi (id `tasarim-atolyesi`). The atölye files load only when the visitor approaches that section. The phone page is about 14,400 px long with 10 sections.

## Q1. Stripe homepage: client proof in the hero and the logo strip

### Takeaway
Stripe ties its customer logos to its rotating proof. Each logo is a control that jumps to that customer's story, and each quote states a business outcome. HijyenLab's hero already does the same thing with its clickable sector list. HijyenLab's gap is in the marquee: the logos there are decoration only, and stories are not tied to them.

### Cited Findings
- Stripe's customer carousel can be swiped, and each slide is linked to the company logos below it. Tapping a logo jumps to that company's slide. — [Anthony Hobday, "Attention to detail: Stripe"](https://anthonyhobday.com/sideprojects/attentiontodetail/stripe.html)
- A teardown describes a full-width logo bar with uniform logo sizing and grayscale/muted treatment. It says the testimonial carousel auto-advances and that each quote focuses on a specific business outcome. **[unverified: third-party teardown; token values not checked against Stripe code]** — [UIRIP Stripe teardown](https://uirip.pages.dev/blog/teardowns/stripe)
- The Stripe customers page uses a rotating testimonial carousel alongside animated logo grids. — [SaaSFrame](https://www.saasframe.io/examples/customers-page)
- Stripe redesigned its homepage in January 2026 under Head of Design Katie Dill. One quantified proof point is the claim that over 78% of the Forbes AI 50 use Stripe. **[secondary podcast summaries]** — [Crypto Briefing summary of YC podcast](https://cryptobriefing.com/katie-dill-stripes-homepage-redesign-reflects-its-growth-78-of-forbes-ai-50-rely-on-its-products-and-the-importance-of-clarity-in-web-design-y-combinator-startup-podcast/); [podcast page](https://pod.wave.co/podcast/y-combinator-startup-podcast/stripe-head-of-design-katie-dill-breaks-down-their-new-website)
- WCAG 2.2.2 (Pause, Stop, Hide) applies to moving content that starts automatically, lasts more than 5 s and is shown alongside other content. Such content needs a pause/stop/hide mechanism. — [W3C WAI carousel tutorial](https://w3.org/WAI/tutorials/carousels/animations/); [Section508.gov](https://www.section508.gov/blog/avoid-auto-playing-content/)
- WebAIM accepts pausing on keyboard focus or mouse hover as one option. It says pause/play controls should be real `<button>` elements. — [WebAIM carousels](https://webaim.org/techniques/carousels/)

### Inferences
- **What HijyenLab does as well or better:** The hero's clickable sector list with progress lines works like Stripe's logo-linked slides, and HijyenLab also shows a visible progress cue. Stopping auto-advance on click, hover pause, and starting only after load are all in line with WebAIM/WCAG practice. Real packs printed with each hotel's logo are stronger proof for a manufacturer than grayscale logos.
- **Gap:** The marquee moves continuously for about 30 s per loop, alongside other content, and pauses only on hover. Phones have no hover, so on a phone there is no pause mechanism except "reduce motion". By WCAG 2.2.2's own definition, this is the riskiest of the three moving elements.
- **Adoptable ideas (no redesign, cheap):**
  1. Add one small, real `<button>` pause/play control to the marquee (and optionally to the hero). This closes the WCAG 2.2.2 gap on phones and costs a few bytes of JS.
  2. Add one quantified proof line near the hero or marquee, the way Stripe uses "78% of Forbes AI 50". For example: "39 müşteri" (39 clients), or a count of 5-star hotels, if it can be verified. Show no prices.
  3. Optional: make the logos in the marquee tappable to the matching hero sector. The parent should judge whether this is worth the complexity. It is not essential.

### Gaps
- Exact Stripe carousel interval, pause control and reduced-motion behaviour could not be verified, because stripe.com is blocked in this sandbox.

## Q2. Apple product pages: interactive toggles and scroll storytelling

### Takeaway
Apple offers a small set of curated states (finishes/colours) shown on the product itself, and the user chooses between them. Its heavy scroll-driven animation has been publicly criticised as "scrolljacking". HijyenLab's hot/cool toggle follows the curated two-state model. Its 5 s auto-switch is the part Apple usually does not do: Apple's state changes are driven by the user.

### Cited Findings
- Apple treats colour as a product choice. Users pick from a handful of curated finishes shown directly on the product preview, not from a traditional colour picker. — [Eleken, colour picker UI](https://www.eleken.co/blog-posts/color-picker-ui)
- Mobbin advises against pickers when there are only a few preset options. It recommends radio-style selectors for those cases. — [Mobbin glossary](https://mobbin.com/glossary/color-picker.md)
- The AirPods Pro page (2019) drew criticism for scrolljacking: "you have to scroll or page down several times just to go to the next section". — [Daring Fireball](https://daringfireball.net/linked/2019/10/28/airpods-pro-scrolljacking-hell)
- The AirPods Pro site won D&AD recognition in 2020. — [D&AD 2020 entry](https://www.dandad.org/awards/professional/2020/233126/airpods-pro/)
- Apple's scroll sequences preload frames and draw them to a canvas tied to scroll position. The animation stops when the user stops scrolling. **[tutorial reconstruction, not Apple documentation]** — [CSS-Tricks](https://css-tricks.com/?p=308477); [Setproduct](https://setproduct.com/blog/how-to-3d-animate-scroll)
- Apple's AirPods Max overview stylesheet contains `.play-icon` / `.pause-icon` rules for a value-props section. This suggests Apple gives autoplay media a visible play/pause control. **[inferred from CSS class names only]** — [apple.com AirPods Max CSS](https://www.apple.com/v/airpods-max/e/built/styles/overview.built.css)
- In NN/g findings as summarised by secondary sources, users miss content in auto-rotating carousels. Mobile users often scroll past before a slide changes. If a carousel auto-advances anyway, the advice is roughly 1 s per 3 words of slide text, plus a pause on hover. **[secondary summaries of NN/g; the original was not retrievable because nngroup.com is blocked]** — [Adobe XD Essentials: Carousels](https://blog.adobe.com/en/publish/2017/04/10/xd-essentials-carousels); [Yale Usability](https://usability.yale.edu/usability-best-practices/hero-imagescarousels); [NN/g Designing Effective Carousels](https://www.nngroup.com/articles/designing-effective-carousels/)

### Inferences
- **What HijyenLab does as well or better:** The toggle has two curated states, as Apple's model recommends. It needs no scroll-hijacking or canvas frame sequences, which makes it far lighter than Apple-style storytelling, and that suits the "speed first" rule. The seasonal default (Serin from 15 April, Sıcak from 15 September) is a thoughtful touch with no equivalent found at Apple. It also means the first state shown already fits most visitors.
- **Gap:** Auto-switching every 5 s sits right at the WCAG 2.2.2 threshold ("more than 5 s"). The stop-on-tap behaviour helps. On mobile, the visitor may scroll past within one or two cycles anyway, so the seasonal default carries most of the value.
- **Adoptable ideas:**
  1. Stop the auto-switch after 1–2 full cycles (hot→cool→hot) and leave the toggle on the seasonal default. This uses fewer timers, causes less distraction, and keeps the message. It is consistent with the user-driven Apple model.
  2. Mark the toggle as a two-option control (`role="radiogroup"`/`aria-pressed` or real radio buttons) so screen readers announce the state. Apple and Mobbin favour preset selectors over free pickers.
  3. Do not add scroll-linked animation anywhere. The Apple precedent shows its cost in usability criticism (scrolljacking) and in performance (frame preloading).

### Gaps
- Apple's current toggle markup, timings and reduced-motion handling could not be inspected live. Baymard's annotated Apple product page benchmark is paywalled ([Baymard](https://baymard.com/ecommerce-design-examples/41-product-page/26249-apple)).

## Q3. noissue (custom-printed packaging): free sample and online design tool

### Takeaway
noissue is the closest out-of-sector analogue to HijyenLab: logo-printed packaging for small businesses, with an online template design tool and paid **generic** sample packs. HijyenLab is ahead on this pattern, because its sample is free and is offered through WhatsApp and a form. The thing to borrow from noissue is clarity about *what* the sample is.

### Cited Findings
- noissue's online design tool works like this: the user picks a product (kraft mailers, cards, boxes, hang tags, coasters), opens a template made by the in-house team or community designers, changes colours and background, and adds a logo or text. — [noissue community design blog](https://ghost.noissue.co/noissue-community-design/)
- noissue sample packs come as Retail & eCommerce, Food & Beverage and "Plus" variants. They carry noissue branding and cannot be customised. For a sample with their own design, customers are told to order the lowest listed quantity as a "test run". — [noissue help: Can I get samples?](https://help.noissue.co/hc/en-us/articles/900005412966-Can-I-get-samples-); [How to order noissue sample packs](https://ghost.noissue.co/how-to-order-noissue-sample-packs/)
- noissue's own positioning (about page): sustainable custom packaging for small businesses. — [noissue about us](https://noissue.co/about-us)
- For contrast, FedEx Office also sells a custom box sample pack as a separate product. — [FedEx Office](https://www.office.fedex.com/default/custom-box-sample-pack.html)

### Inferences
- **What HijyenLab does as well or better:** HijyenLab's sample is **free** and requested in 3 steps through WhatsApp (prefilled message) or a form. noissue charges for sample packs and they are generic. HijyenLab's Tasarım Atölyesi also returns a quote, which noissue's template tool does not need to do because noissue shows prices. The atölye is therefore a stronger B2B tool.
- **Adoptable ideas:**
  1. List exactly what is in the sample box (for example, which sizes and whether it includes the 45 gr/m² wipe and the 60 gr/m² roll) and whether samples are plain or printed. noissue's FAQ answers this directly. Plain-language answers like this reduce WhatsApp back-and-forth.
  2. Link the sample and the atölye: "Numunenizi isterken tasarımınızı da atölyede hazırlayın" (while you request your sample, prepare your design in the workshop), as an anchor link to `#tasarim-atolyesi`. noissue's "test run" route shows that buyers move from sample to design.

### Gaps
- noissue's homepage layout, awards and conversion data were not found or verified. It was chosen for sector fit, not for confirmed awards. Grind and Nespresso were considered for the sample pattern, but searches did not return usable evidence within the call budget.

## Q4. Tesla: the configurator surfaced from the hero

### Takeaway
Tesla puts a strong primary "Order Now" button next to a lower-commitment "Demo/Test Drive" button. The primary button goes straight into the online Design Studio configurator. HijyenLab's configurator (the atölye) is embedded far down the page. Its hero CTAs are phone and WhatsApp; the atölye is not linked from the hero.

### Cited Findings
- On Tesla's 2023 Model 3 page (Australia), "Order Now" leads to the online design studio to configure the car, and a second button leads to test-drive booking. — [The Driven, 2023](https://thedriven.io/2023/05/15/tesla-revamps-website-and-highlights-road-trips-to-help-model-3-buyers/amp)
- Tesla homepage copy in 2023 included "Experience Tesla. Schedule a Demo Drive Today". — [Tesla North](https://teslanorth.com/2023/07/28/tesla-redesigns-homepage-website)
- Reviewers describe the two hero CTAs as "Order Now" and "Test Drive", placed where a user clicks naturally. — [KIJO critique](https://kijo.london/blog/luxury-website-design-tesla/); [DesignRush](https://www.designrush.com/best-designs/websites/tesla-website-design)
- Unofficial design-system extractions say the blue accent is the only chromatic colour and is used for primary actions like "Order Now". **[unverified, reverse-engineered]** — [awesome-design-md Tesla](https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/tesla/DESIGN.md)
- The Plerdy Tesla review's conversion uplift figures are hypothetical test ideas, not measured results, and are not cited here. — [Plerdy](https://www.plerdy.com/blog/tesla-homepage-web-design-review)
- NN/g data (cited in the existing HijyenLab competitor report): 57% of viewing time is spent in the first screenful and 74% in the first two. — [NN/g scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/) (as cited in `reports/Rakip site analizi.md`)

### Inferences
- **What HijyenLab does as well or better:** Loading the atölye only when the visitor nears that section is a good performance choice; Tesla's configurator is a separate heavy app. Phone and WhatsApp in the hero suit Turkish B2B buyers (see Q6) better than an online-only CTA would.
- **Adoptable ideas (no redesign, no prices):**
  1. Add a single text link or secondary button in the hero, such as "Tasarla ve teklif al ↓" (design it and get a quote), pointing to `#tasarim-atolyesi`. This is Tesla's "Order Now → configurator" route at near-zero byte cost. Keep phone and WhatsApp as they are.
  2. When that hero link is tapped, start loading the atölye files right away instead of waiting for the proximity trigger. This keeps the lazy-load benefit for everyone else.
  3. Keep one visually dominant CTA colour for the atölye route across the page, following Tesla's single accent for primary actions. That way "the main thing to do" is unambiguous. The competitor report counted about 15 buttons going to 5 destinations.

### Gaps
- Tesla's current (2026) hero labels and markets vary. Not verified live.

## Q5. Linear and Polestar: long single-page structure, social proof, interactive modules

### Takeaway
Long, award-winning product pages keep people scrolling by giving every section either a concrete proof point or a small interaction. Polestar's agency reports a 70% scroll-rate increase after pairing information modules with interactive elements. HijyenLab's 10-section, about 14,400 px page has three interactive or moving elements. It could gain more from short proof lines than from more motion.

### Cited Findings
- The Polestar 5 website won a Red Dot: Best of the Best (2026) and is described as a scroll-based narrative. — [Red Dot winner profile Polestar 2026](https://www.red-dot.org/siegerprofile/polestar/2026); [Red Dot interview](https://www.red-dot.org/magazine/interview-with-polestar)
- Code and Theory (Polestar's agency) reports a 70% increase in scroll rates after pairing every informational module with an interactive element. **[agency's own claim, method not published]** — [Code and Theory: Polestar](https://www.codeandtheory.com/things-we-make/polestar)
- A Polestar entry ("Making aNew", by code d'azur) was honoured at the 2022 Webby Awards for responsive/adaptive mobile design. — [Webby Awards 2022](https://winners.webbyawards.com/2022/websites-and-mobile-sites/mobile-features-design/best-responsiveadaptive-design-for-mobile-mobile-features/212768/polestar-making-anew)
- Linear's homepage has been redesigned repeatedly. A 2026 version presents specific numbers from named customers (deployment metrics, lead-time reductions) that link to case studies. **[secondary news page]** — [webtrends, 2026-04-28](https://webtrends.pages.dev/news/2026-04-28-linear-homepage-redesign)
- Sources conflict on Linear's logo use. One teardown reports grayscale logos plus short quotes. An older analysis says there are "no logo parades" on the homepage. The layout has likely changed across versions. — [UIRIP Linear](https://uirip.pages.dev/blog/teardowns/linear); [Department of Product](https://departmentofproduct.substack.com/p/deep-homepage-ux-explored); [Peerlist teardown](https://peerlist.io/ismailkestel/articles/even-linear-makes-cro-mistakes-a-neuromarketing-teardown-of-)
- One teardown advises alternating layout direction in long-scroll pages to prevent visual fatigue. **[opinion]** — [UIRIP Linear](https://uirip.pages.dev/blog/teardowns/linear)
- Linear's own write-up of its design refresh. — [Linear blog](https://linear.app/blog/behind-the-latest-design-refresh)

### Inferences
- **What HijyenLab does as well or better:** Each of HijyenLab's sections already has a tangible asset: real packs, a sample tray, certificate seals, the toggle. Its animations follow Chrome/web.dev compositor guidance (transform/opacity only; see Q6), and they pause off-screen and in hidden tabs. Many award sites with WebGL or canvas cannot claim this.
- **Adoptable ideas:**
  1. Add Linear-style *specific numbers* as one-line proof under existing headings, using verifiable facts already in NOTLAR: "tasarım onayından sonra yaklaşık 25 gün" (about 25 days after design approval), "tekrar siparişte yaklaşık 20 gün" (about 20 days on repeat orders), "39 referans" (39 references). Specific numbers persuade without adding motion or weight.
  2. Do not add more moving elements. Polestar's +70% came from *interactive* modules (user-triggered), not auto-motion. If anything, HijyenLab should convert auto-motion into user-triggered motion (see Q2 idea 1).
  3. Add a lightweight section index (anchor chips such as "Ürünler · Numune · Atölye · İletişim") near the top on phone. It lets users jump down a 14,400 px page, the long-page equivalent of Linear and Polestar navigation. This is optional and should be decided by the parent; it is not verified as a Linear feature.

### Gaps
- Live Linear and Polestar page lengths, section counts and motion timings were not inspected. No source with measured conversion data was found for Linear.

## Q6. Cross-cutting evidence: WhatsApp/phone CTAs in Turkey, certificate badges, motion performance

### Takeaway
In Turkey, WhatsApp and phone carry roughly equal shares of business–customer contact, so HijyenLab's twin phone and WhatsApp CTAs are well founded. HijyenLab's motion rules already match Chrome/web.dev guidance. No usable benchmark was found for certificate badges.

### Cited Findings
- A survey of business representatives reported by ShiftDelete found that about 50% of customer communication in Turkey runs through WhatsApp/WhatsApp Business and 47.5% through phone calls. **[sample size and method not given]** — [ShiftDelete](https://shiftdelete.net/turkiyede-musteri-iletisimi-whatsapp-ile-crm-arasinda-satis-yonetiminin-yeni-dengesi?amp=1)
- Estimates say about 32% of Turkish businesses have a WhatsApp Business account and 54% of consumers have contacted a business through WhatsApp. **[unsourced estimates; figures do not reconcile with ShiftDelete]** — [Bravery Technology](https://braverytechnology.com/tr/whatsapp-istatistikleri/)
- WhatsApp's own (global) research says users prefer messaging businesses when they need help, and that purchase likelihood rises when they can message a business. — [WhatsApp blog (TR)](https://blog.whatsapp.com/new-ways-to-reach-a-business-on-whatsapp?lang=tr)
- Chrome's modern web guidance recommends animating only `opacity` and `transform`/`translate` so animations stay on the compositor thread. It also says to always respect reduced-motion preferences. — [Chrome modern web guidance: motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion.md.txt)
- For JS-driven animations, web.dev notes that you must listen for preference changes yourself and stop or restart animations manually. CSS rules respond automatically. — [web.dev prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion.md.txt)

### Inferences
- **What HijyenLab does as well or better:** It already follows the transform/opacity, visible-only and reduce-motion rules. Its hero WhatsApp and phone buttons fit Turkish contact habits. The prefilled WhatsApp message on the sample button lowers effort further.
- **Adoptable ideas:**
  1. Check that the JS timers (hero 6.5 s, toggle 5 s) also react to a *live* change of the reduce-motion setting through a `matchMedia(...).addEventListener('change', …)` listener, as web.dev notes. Also check that the marquee's per-logo animations pause together.
  2. Give each WhatsApp link a context-specific prefilled message: hero (general), sample (already done), atölye or quote ("Atölyede tasarladım, teklif istiyorum", "I designed it in the workshop and would like a quote"). This tells the sales team which section produced the lead. No price is shown.

### Gaps
- **Certificate badges:** no award-winning or conversion-tested landing page with research on certificate or seal placement was found within budget. Baymard has trust-seal research, but it was not retrieved. Treat badge placement as unbenchmarked.
- **Turkish benchmark site:** Getir, Trendyol Go and top Turkish B2B sites were not evaluated (no usable extracts found within the 15-call budget). The WhatsApp share figures above are survey or estimate data, not page benchmarks.
- **Awwwards/CSSDA packaging or manufacturing winners:** not searched within budget.
- Blocked hosts: `stripe.com` and `www.nngroup.com` would need to be allowed in the session's network settings to verify live behaviour and the original NN/g carousel article.
