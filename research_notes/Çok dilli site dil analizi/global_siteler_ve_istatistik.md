# Global multilingual websites and website-language statistics (benchmark for HijyenLab's 10 languages: tr, en, de, fr, es, ru, ro, ar, el, bg)

Research date: 6 December 2026. Method for the site table: I downloaded each homepage (desktop Chrome user agent) on 2026-12-06 and pulled every `hreflang` alternate link. I then reduced the locales to primary language codes, so en-GB and en-US count as one "en", and dropped x-default. Limits of this method:
(1) hreflang shows which language versions the site declares to search engines. It does not prove that every page is fully translated.
(2) For IKEA, Airbnb, Shopify and Bolt the hreflang set spans country sites (for example shopify.com/ge = ka-GE), so the count is "languages across all country sites".
(3) Several big brands blocked automated requests (Booking, Turkish Airlines, Emirates, Lufthansa, Hilton, Canva, Zoho, Etsy, Amazon, Trendyol, Arçelik, Beko, LC Waikiki, Pegasus, AZAL, Saudia, noon). I could not verify their counts and list them under Gaps. Booking is the one exception, covered by the company's own statement.

## Q1. Language counts and lists of ~30 multilingual websites (verified)

### Takeaway
In a verified sample of 33 sites plus Booking (self-reported), language counts split into two groups. Global consumer platforms and big brands run 20 to 53 languages; SaaS tools typically run 6 to 19. Regional and Turkish B2B exporters mostly run 2 to 8. HijyenLab's 10 languages put it well above typical Turkish and regional exporters (mean 3.1 in this sample) and on par with mid-sized SaaS companies (monday 14, Semrush 14, Ahrefs 13). Its sample median is 14, against a mean of 15.5.

### Cited Findings
Table: languages = distinct primary language codes in hreflang on 2026-12-06, unless noted otherwise.

| # | Site (type) | # langs | Language codes |
|---|---|---|---|
| 1 | airbnb.com (global platform; country domains) | 53 | ar az bg bs ca cs da de el en es et fi fr ga he hi hr hu hy id is it ja ka kn ko lt lv mk mr ms mt nl no pl pt ro ru sk sl sq sr sv sw th tl tr uk vi xh zh zu |
| 2 | shopify.com (SaaS / e-commerce; country paths) | 47 | ar bg bn ca cs da de el en es et eu fi fr gl gu he hi hr hu id it ja ka ko lt lv mr ms nb nl pl pt ro ru sk sl sr sv ta te th tr uk ur vi zh |
| 3 | booking.com (travel; blocked automated fetch) | 43 (about page) / 45 (Booking Holdings brand page) | list not verified — [Booking about](https://booking.com/content/about.html); [Booking Holdings](https://www.bookingholdings.com/brands/booking/) |
| 4 | ikea.com (global retail; country sites) | 39 | ar bg ca cs da de el en es et eu fi fr gl he hr hu id is it ja ko lt lv ms nl no pl pt ro ru sk sl sr sv th tr uk zh |
| 5 | bolt.eu (mobility; country-language paths) | 34 | ar az bg cs da de el en es et fi fr hr hu is it ka kk lt lv ms nl no pl pt ro ru sk sl sv sw th uk zh |
| 6 | siemens.com (industrial B2B) | 32 | bg cs da de el en es et fi fr hr hu it ja ko lt lv nl no pl pt ro ru sk sl sr sv th tr uk vi zh |
| 7 | xiaomi.com (consumer electronics exporter) | 28 | ar bg cs de el en es fr hr hu id it ja kk km ko nl pl pt ro ru sr sv th tr uk vi zh |
| 8 | henkel.com (B2B/consumer chemicals, hygiene-adjacent) | 28 | ar cs da de el en es fi fr hr hu id it ja ko nl no pl pt ro sk sl sr sv th tr uk zh |
| 9 | haribo.com (FMCG food exporter) | 21 | ar cs da de el en es fi fr hu it ja ko nb nl pl pt ro sk sv tr |
| 10 | wix.com (SME SaaS) | 21 | cs da de en es fr id it ja ko nl no pl pt ru sv th tr uk vi zh |
| 11 | notion.so (SaaS) | 19 | ar da de en es fi fr he id it ja ko nb nl pt sv th vi zh |
| 12 | dropbox.com (SaaS) | 18 | da en es fr id it ja ko ms nb nl pl pt ru sv th uk zh |
| 13 | deepl.com (SaaS; UI language selector, not hreflang) | 18 | ar cs de en es fr id it ja ko nl pl pt ru sv tr uk zh |
| 14 | alibaba.com (B2B marketplace) | 17 | ar de en es fr he hi id it ja ko nl pt ru th tr vi |
| 15 | weglot.com (translation SaaS) | 17 | ar br(=pt-BR) cs de en es fr hi it ja ko nl no pl sv tr zh |
| 16 | payoneer.com (cross-border payments for SMEs/exporters) | 16 | ar bn de en es id ja ko pl pt ru sr th uk vi zh |
| 17 | monday.com (SaaS) | 14 | de en es fr it ja ko nl pl pt ru sv tr zh |
| 18 | semrush.com (SaaS) | 14 | de en es fr it ja ko nl pl pt sv tr vi zh |
| 19 | ahrefs.com (SaaS) | 13 | de en es fr id it ja ko pl pt tr uk zh |
| 20 | slack.com (SaaS) | 9 | de en es fr it ja ko pt zh |
| 21 | kastamonuentegre.com (Turkish wood-panel exporter, Balkans/Russia) | 8 | bg en es fr it ro ru tr |
| 22 | hubspot.com (SME SaaS) | 6 | de en es fr ja pt |
| 23 | mailchimp.com (SME SaaS) | 6 | de en es fr it pt |
| 24 | brevo.com (ex-Sendinblue, SME SaaS) | 6 | de en es fr it pt |
| 25 | vitra.com.tr (Turkish sanitaryware exporter) | 6 | de en fr it ru tr |
| 26 | yandex.com (Russia / Central Asia oriented) | 6 | be en kk ru tr uz |
| 27 | mado.com.tr (Turkish food brand, Gulf franchises) | 3 | ar en tr |
| 28 | prima.com.tr (hygiene/diaper brand, Turkey) | 3 | ar en tr |
| 29 | eczacibasi.com.tr (Turkish conglomerate, hygiene/consumer) | 2 | en tr |
| 30 | dogtas.com (Turkish furniture exporter) | 2 | en tr |
| 31 | almarai.com (Saudi FMCG exporter) | 2 | ar en |
| 32 | kaspi.kz (Kazakhstan marketplace) | 2 | kk ru |
| 33 | oshibori.com (oshibori towel supplier, direct competitor niche) | 2 | en fr |
| 34 | ozon.ru (Russian marketplace) | 1 (hreflang) | ru |

- Sample statistics, computed by me from rows 1-2 and 4-34 (33 sites, Booking excluded because it has no list): mean 15.5 languages, median 14. 18 of 33 sites have 10 or more languages. The 10 regional/Turkish exporter sites (rows 21, 25, 27-34, excluding Yandex) average 3.1 languages. Source: own hreflang extraction on 2026-12-06 from the URLs above.
- Booking.com is available in 43 languages according to its own about page; Booking Holdings lists 45 — [Booking about](https://booking.com/content/about.html), [Booking Holdings](https://www.bookingholdings.com/brands/booking/). A 2017 Byte Level study counted 41 — [Global by Design](https://globalbydesign.com/?p=9981).
- Byte Level's 2025 top-25 ranking was Wikipedia #1, Airbnb #2, Bosch #3 — [MultiLingual](https://multilingual.com/wikipedia-airbnb-and-bosch-named-best-global-websites-of-2025/).

### Inferences
- Among Turkish manufacturers that export, the pattern is tr + en + one or two regional languages: ar for Gulf-facing firms, ru/ro/bg for Balkan/Black Sea-facing firms such as Kastamonu Entegre. HijyenLab's set of tr, en, de, fr, es, ru, ro, ar, el, bg already covers both the "Western core" (de, fr, es) and the "regional" layer (ru, ro, bg, el, ar). That is broader than any Turkish B2B peer in the sample.
- The only direct-niche peer verified, oshibori.com, has just 2 languages. Being multilingual is a differentiator in this niche.
- SaaS products add languages in a stable order: de, fr, es, pt, then it/ja, then ko, zh, nl, pl, tr, sv, ru.

### Gaps
- Counts for Canva, Turkish Airlines, Emirates, Lufthansa, Hilton, Zoho, Etsy, Amazon, Temu, Trendyol, Arçelik/Beko, LC Waikiki, Pegasus, AZAL, Qatar Airways and noon could not be verified: bot-protection returned empty or blocked pages, and searches gave no reliable current count. Commonly cited figures, such as Canva "100+ languages", are unverified here and should not be quoted.
- hreflang counts can overstate depth (partial translations) or understate it (sites using JS language switchers without hreflang, e.g. Temu, Revolut, Mavi, Tork/Essity returned 0 hreflang despite being multi-country).

## Q2. Quantitative benchmarks from studies

### Takeaway
Leading global brands average about 34 languages (Byte Level 2025, 150 brands), and the top 25 average about 50. Most websites, though, have fewer than 10. CSA Research estimated in 2018 that 14 languages reached 90% of online GDP, projected to rise to 17 by 2027. CSA's surveys show that 76% of online shoppers prefer to buy with information in their native language. In B2B, 66% of business users would pay up to 30% more for a localized product.

### Cited Findings
**Web Globalization Report Card (Byte Level Research / John Yunker)**
- 2025 edition: the 150 leading global websites (14 industries) support an average of 34 languages; most websites support fewer than 10 — [Global by Design summary via search result, 2025](https://globalbydesign.com/?p=26994). (I could not read the page directly: 403. The figure comes from the search snippet of the Global by Design posts.)
- The 2025 top 25 sites average about 50 languages; Wikipedia, Airbnb and Bosch ranked top 3 — [MultiLingual, 2025](https://multilingual.com/wikipedia-airbnb-and-bosch-named-best-global-websites-of-2025/).
- The 2024 edition reported the same average of about 34 — [Global by Design 2024](https://globalbydesign.com/2024/02/23/the-top-25-global-websites-from-the-2024-web-globalization-report-card/). Note: the 2026 Report Card was not found in my searches.

**CSA Research: languages needed for online GDP (eGDP)**
- 14 languages reached 90% of internet-accessible GDP "last year" (≈2017), and 17 will be needed in 2027. For 97%: 31 languages then, 37 in 2027. Rising languages named: Indonesian, Malay, Hindi, Filipino — [CSA Research, Arle Lommel, 4 Apr 2018](https://csa-research.com/Blogs-Events/Blog/Plan-for-the-Future-Now-Must-Have-Languages-for-Global-Enterprises).
- An earlier CSA release: in 2015, about 88.7% of online GDP was reached with English plus a minimum of 11 additional languages — [PR Newswire / CSA](https://www.prnewswire.com/news-releases/multilingual-web-presence-required-as-total-global-economic-potential-reaches-us45-trillion-accessible-through-116-online-languages-232821471.html).
- A later CSA headline: global digital economic opportunity of US$58.9 trillion, addressable through 139 languages online — [CSA press release](https://csa-research.com/Blogs-Events/CSA-in-the-Media/Press-Releases/Global-Digital-Economic-Opportunity-Reaches-US-58-9-Trillion-Addressable-Through-139-Languages-Online). The year was not visible in the snippet.

**CSA Research "Can't Read, Won't Buy" (CRWB)**
- 2020 B2C: 8,709 consumers in 29 countries (with Kantar). 76% prefer to buy products with information in their native language; for people who don't read English well, 67% prefer buying from native-language sites; not localizing risks losing 40% or more of the total addressable market — [Newswire / CSA 2020](https://www.newswire.com/news/survey-of-8-709-consumers-in-29-countries-finds-that-76-prefer-21174283); [CSA blog](https://csa-research.com/Blogs-Events/Blog/customer-online-buying-experience).
- 2020 B2B: 1,116 B2B respondents (screened from 8,498 by Kantar). 66% of business users would pay up to 30% more for a localized product. Earlier CSA work (1998, six firms) found business users about 3× more likely to buy when addressed in their own language, and visitors staying about 2× longer on localized sites — [CSA, "Do B2B buyers value localization", 2 Mar 2022](https://csa-research.com/Blogs-Events/Blog/do-b2b-buyers-value-localization). B2B data covers 28 countries — [CSA CRWB B2B page](https://csa-research.com/Featured-Content/For-Global-Enterprises/Global-Growth/CRWB-Series/CRWB-B2B).
- In B2C, 34% of consumers would pay more for language-adapted products (sample 9,909 from 36,425 screened) — [CSA 2022](https://csa-research.com/Blogs-Events/Blog/do-b2b-buyers-value-localization).
- A press release headline: "Online Shoppers Rarely or Never Buy from English-only Websites" — [CSA](https://csa-research.com/Blogs-Events/CSA-in-the-Media/Press-Releases/Online-Shoppers-Rarely-or-Never-Buy-from-English-only-Websites).

**W3Techs content-language share (top 10M sites), data as of 6 Dec 2026** — [W3Techs](https://w3techs.com/technologies/overview/content_language)
- English 49.5%, Spanish 6.0%, German 6.0%, Japanese 4.9%, French 4.6%, Portuguese 4.1%, Russian 3.4%, Italian 2.7%, Dutch 2.1%, Polish 1.8%, Turkish 1.6%, Indonesian 1.2%, Chinese 1.2%, Persian 1.0%, Czech 1.0%, Korean 0.9%, Vietnamese 0.9%, Arabic 0.7%, Ukrainian 0.6%, Hungarian 0.6%, Swedish 0.5%, Romanian 0.5%, Greek 0.4%, Hebrew 0.4%, Bulgarian 0.3%, Serbian 0.2%, Croatian 0.2%. Azerbaijani and Georgian are below 0.1%.
- Turkish web-content share fell from about 3.6–3.9% (2021–22) to 1.6% (2026) — [W3Techs yearly history](https://w3techs.com/technologies/history_overview/content_language/ms/y).
- Note: this measures supply of web content, not users or buying power. Arabic (0.7%) is heavily under-supplied relative to its speaker base, so Arabic B2B content faces less competition.

**Weglot customer data (vendor-reported)** — [Weglot stats guide](https://www.weglot.com/guides/multilingual-website-stats-and-localization-trends)
- Most popular target languages: English 28.13%, Spanish 14.7%, French 11.4%, German 7.68%, Arabic 3.65%. Source languages: English 56.17%, then French, Spanish, German, Dutch.
- 2022 data: 74% of Weglot customers translated their site into only one other language, 8.56% into two, 7.8% into more than two — [Weglot 2021/22 blog](https://weglot.com/blog/top-multilingual-website-stats-and-website-localization-trends/).

### Inferences
- Benchmarks for HijyenLab, a 10-language SME. It is far above the typical SME (Weglot: ~3/4 of SME customers use only 2 languages in total) and the typical website (<10 languages). It is at about one-third of the global-brand average (34), and close to the CSA count needed for ~90% of online GDP (14–17). The 90% language set is driven by languages like ja, zh, ko, pt, it, nl, which matter less for a Turkish B2B wet-wipe exporter than geographic proximity does.
- For B2B specifically, the most citable stat is CSA's "66% of business users would pay up to 30% more for a localized product" (2020 data, published 2022). The "76%" figure is B2C and is often misquoted as B2B.

### Gaps
- CSA's current (2024–2026) "languages for X% eGDP" figures sit behind a paywall (Economic Atlas); only the 2018 projection (14 → 17 by 2027) was publicly verifiable. No public 80% figure was found.
- I found no Bureau Works or GALA study with a "top-100 websites average language count". No reliable source turned up, so it is not cited.
- The 2026 Web Globalization Report Card was not found; the latest verifiable edition is 2025.
- The B2B share preferring native language in CRWB 2020 is not public.

## Q3. Frequency of languages added beyond the core (it, pl, nl, pt, uk, zh, ja, ko, az, ka, fa, he, hu, cs, sr …)

### Takeaway
In the 33-site sample, the languages most often added after en/de/fr/es are pt (21), it (22) and tr (21), then ja (19), ko (18), zh and ru (17 each), pl and nl (16 each), and ar and sv (15 each). Next come uk, id and th (12 each) and cs (11). Of the languages HijyenLab lacks, it, pt, pl and nl are the most standard next additions. HijyenLab's own el (8/33), ro (9/33) and bg (7/33) are regional choices that only large or Balkan-facing sites carry. az (2) and ka (3) appear only on the largest platforms, and fa appears on none.

### Cited Findings
Frequency in the 33 verified sites (own count from the hreflang lists in Q1; nb/no merged as Norwegian):

| Language | Sites (of 33) | HijyenLab has? |
|---|---|---|
| en | 31 | yes |
| fr | 24 | yes |
| es | 23 | yes |
| de | 22 | yes |
| it | 22 | no |
| pt | 21 | no |
| tr | 21 | yes |
| ja | 19 | no |
| ko | 18 | no |
| zh | 17 | no |
| ru | 17 | yes |
| pl | 16 | no |
| nl | 16 | no |
| ar | 15 | yes |
| sv | 15 | no |
| uk | 12 | no |
| id | 12 | no |
| th | 12 | no |
| cs | 11 | no |
| no/nb | 11 | no |
| da | 10 | no |
| ro | 9 | yes |
| vi | 9 | no |
| el | 8 | yes |
| hu | 8 | no |
| fi | 8 | no |
| bg | 7 | yes |
| sr | 7 | no |
| hr | 7 | no |
| sk | 7 | no |
| sl | 6 | no |
| he | 5 | no |
| kk | 4 | no |
| hi | 4 | no |
| ka | 3 (Airbnb, Shopify, Bolt) | no |
| az | 2 (Airbnb, Bolt) | no |
| fa | 0 | no |

- Supporting supply-side data: by W3Techs web-content share, it (2.7%), nl (2.1%), pl (1.8%), cs (1.0%), fa (1.0%), uk (0.6%), hu (0.6%) all exceed ro (0.5%), el (0.4%), bg (0.3%), and az/ka sit below 0.1% — [W3Techs, 6 Dec 2026](https://w3techs.com/technologies/overview/content_language).
- Weglot's top target languages after en/es/fr/de are Arabic (3.65%), so ar is the #5 addition among Weglot's SME customers — [Weglot](https://www.weglot.com/guides/multilingual-website-stats-and-localization-trends).
- Turkish/regional exporters in the sample add ar (Mado, Prima, Almarai), ru (Vitra, Kastamonu), ro/bg (Kastamonu), it/de/fr (Vitra) — own hreflang extraction (Q1).

### Inferences
- Measured by how common they are among global sites, HijyenLab's likely next additions would be it, pt, pl and nl. Its current choice of ro, el and bg over those reflects a regional, export-proximity logic rather than a "global frequency" logic. That fits a Turkish B2B exporter: Balkan/Black Sea logistics and existing customers outweigh global web share.
- uk (12/33) and cs/hu (11, 8) are the next Central/Eastern European candidates. az and ka are rare even on global sites and appear only on platforms with country sites. They are only justified by concrete Caucasus demand: Azeri buyers often read tr or ru, and Georgian buyers ru or en. That last point is my inference and was not verified with a source.
- fa (Persian) is absent from every sample site, though it holds 1.0% of web content, likely because of sanctions on Iran. A low-competition opening, but with commercial and legal constraints.

### Gaps
- A larger sample (e.g. 100 sites) and per-page translation depth were not measured. The frequencies come from a 33-site convenience sample weighted toward SaaS and global brands.
- No public study ranks the "next language after the core European set" specifically for B2B manufacturers.
