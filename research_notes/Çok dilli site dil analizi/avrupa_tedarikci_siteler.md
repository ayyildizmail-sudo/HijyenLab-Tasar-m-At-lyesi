# Language offerings of European and global B2B suppliers (hygiene, wipes, HoReCa disposables, packaging, promo products, web-to-print): benchmark for HijyenLab's 10 languages

Method: checked 2026-12-06. Each homepage was fetched with curl and its `hreflang` alternate links were read. Where a site had no hreflang (JS switcher), I read the language switcher links in the HTML, or the WebFetch-rendered switcher, or the XML sitemap index (XD Connects). Language codes are ISO 639-1. Regional variants count once (de-DE/de-AT/de-CH = de). Country sites that are English only (e.g. en-DK) do not count as a language. "Implementation" means how the language versions are served. The source link is the page that was checked.

HijyenLab reference set (10): tr, en, de, fr, es, ru, ro, ar, el, bg.

## Q1. Which languages do ~35 peer sites offer, and how do they implement them?

### Takeaway
38 sites were verified. They offer a **median of 6 languages and a mean of 6.6** (range 1–25). Only 11 of 38 (29%) offer 10 or more. These are mostly pan-European web-to-print and promo distributors, plus Tork and Duni. The usual core is **en + de + fr + it + es**, then nl, pl and the Nordic languages. Almost no peer offers ar, tr, bg or el.

### Cited Findings — verification table

| # | Company (site) | Country | Sector | # langs | Language codes | Implementation | Source |
|---|---|---|---|---|---|---|---|
| 1 | Tork (Essity), torkglobal.com | SE | Hygiene / HoReCa paper, dispensers | 25 | cs da de el en es et fi fr hr hu it lt lv nl no pl pt ro ru sk sl sv tr uk | Subfolder /country/lang/ (e.g. /gb/en, /ca/fr). Note: tork.com redirects to NSI Industries (US). | [torkglobal.com](https://www.torkglobal.com/gb/en) |
| 2 | Stricker | PT | Promotional products | 20 | bg cs da de el en es fi fr hr hu it nl no pl pt ro sk sr sv | Subfolder /xx/ | [stricker-europe.com](https://www.stricker-europe.com/en/) |
| 3 | Flashbay | UK/global | Promo (USB, branded goods) | 16 | cs da de en es fi fr hu it ja nb nl pl pt sv zh | ccTLDs (flashbay.de, .cz, .dk…) | [flashbay.com](https://www.flashbay.com/) |
| 4 | Duni | SE | Tableware, napkins, HoReCa disposables | 12 | cs da de en es fi fr it nl no pl sv | Country subdomain + lang folder (cz.duni.com/en/, de.duni.com…) | [cz.duni.com/en](https://cz.duni.com/en/) |
| 5 | Hendi | NL | HoReCa equipment / tableware | 11 | nl en fr de it pl ro es pt + no, sv sites | Subfolder hendi.eu/xx/ (switcher lists Norge, Sweden separately) | [hendi.eu/nl](https://www.hendi.eu/nl/) |
| 6 | XD Connects (Xindao) | NL | Promotional products | 11 | da de en es fi fr it nb nl ro sv | Subfolder /xx-xx/ (sitemap index) | [sitemap.xml](https://www.xdconnects.com/sitemap.xml) |
| 7 | Toppoint | NL | Promotional products | 11 | da de en es fi fr it nl no pl sv | Subfolder /xx or /xx-xx | [new.toppoint.com](https://new.toppoint.com/nl) |
| 8 | Vistaprint (Cimpress) | NL/global | Web-to-print | 11 | en de fr es it nl sv da nb fi pt | ccTLDs (vistaprint.de, .fr, .se…; html lang checked on each) | [vistaprint.de](https://www.vistaprint.de/), [vistaprint.fi](https://www.vistaprint.fi/) |
| 9 | Garcia de Pou | ES | HoReCa disposables, packaging | 10 | ca cs de en es fr it nl pt sk | Subfolder /xx/ | [garciadepou.com](https://www.garciadepou.com/es/) |
| 10 | Inspirion | DE | Promotional products | 10 | cs de en es fr hu it nl pl ro | Subfolder country-lang (/de-en, /de-de…) | [inspirion.eu](https://www.inspirion.eu/de-en) |
| 11 | Limepack | DK | Custom packaging, branded wet wipes for HoReCa | 10 | da de en es fi fr it no pt sv | ccTLDs (limepack.de, .fr, .dk, .co.uk…) | [limepack.eu](https://www.limepack.eu/), [wet wipes page](https://www.limepack.eu/wet-wipes) |
| 12 | Pixartprinting (Cimpress) | IT | Web-to-print | 8 | de en es fr it nl pt sv | ccTLDs (.de .fr .es .nl .se .com.pt .co.uk…) | [pixartprinting.com](https://www.pixartprinting.com/) |
| 13 | Essity (corporate) | SE | Hygiene | 7 | en sv fr de it es nl | Global .com + /se + ccTLDs (essity.de, .fr, .it, .es, .nl, .mx) | [essity.com](https://www.essity.com/) |
| 14 | Groupe Guillin | FR | Food packaging | 7 | fr en de es it pl pt | Subfolder /xx/ | [groupeguillin.fr](https://www.groupeguillin.fr/en/) |
| 15 | Helloprint | NL | Web-to-print | 7 | de en es fr it nl sv | Subfolder /xx-xx/ | [helloprint.com](https://www.helloprint.com/) |
| 16 | Flyeralarm | DE | Web-to-print | 7 | da de es fr it nl sv (no English on hreflang) | Subfolder by country (/de/, /at/, /dk/…) | [flyeralarm.com](https://www.flyeralarm.com/de/) |
| 17 | Packhelp | PL | Custom packaging | 7 | de en es fr it nl pl | Mixed: ccTLDs (packhelp.de/.fr/.es/.it, zapakuj.to for PL) + subfolder (nl-nl, en-us) | [packhelp.com](https://packhelp.com/) |
| 18 | Saxoprint | DE | Web-to-print | 6 | de en es fr it nl | ccTLDs (.de .co.uk .it .fr…) + de.saxoprint.ch | [saxoprint.de](https://www.saxoprint.de/) |
| 19 | WEPA | DE | Hygiene paper (incl. professional) | 6 | de en fr it nl pl | Subfolder /xx/ | [wepa.eu](https://www.wepa.eu/de/) |
| 20 | Albaad | IL/DE/PL | Wet wipes (private-label maker) | 6 | en de es fr he pl | Subfolder /xx/ | [albaad.com](https://www.albaad.com/) |
| 21 | Pintinox | IT | Cutlery / tableware | 5 | it en de es ru | Subfolder /xx/ | [pintinox.com](https://www.pintinox.com/) |
| 22 | Dopla | IT | Disposable plates/cups | 4 | it en es fr | Subfolder /xx/ | [dopla.com](https://www.dopla.com/) |
| 23 | Easygifts | DE | Promotional products | 4 | de fr it pl | Language subdomains (fr./it./pl.easygifts.de) | [easygifts.de](https://www.easygifts.de/) |
| 24 | Sabert (EU site) | US/BE | Food packaging | 3 | en de fr | Subfolder on sabert.eu (sabert.com = US, en only) | [sabert.eu](https://www.sabert.eu/) |
| 25 | Lucart Professional | IT | Hygiene paper, AFH | 3 | en es fr (no it on this site) | Subfolder /xx/ | [lucartprofessional.com](https://www.lucartprofessional.com/en/) |
| 26 | Comatec | FR | HoReCa disposables / buffet | 3 | fr en es | Separate domains (comatec.fr, comatec-shop.com, comatec-shop.es) | [comatec.fr](https://www.comatec.fr/) |
| 27 | Hosti | DE | Catering disposables, wet wipes/refreshing towels | 3 | de en fr | Subfolder /xx/ | [hosti.de](https://www.hosti.de/) |
| 28 | Huhtamaki | FI | Food-service packaging | 2 | en fi | Subfolder /xx/ | [huhtamaki.com](https://www.huhtamaki.com/en/) |
| 29 | Papstar | DE | HoReCa disposables, tableware | 2 | de en | Subfolder /xx/ | [papstar.com](https://papstar.com/en/) |
| 30 | Solia | FR | Catering disposables | 2 | fr it | Subfolder /it/ | [solia.fr](https://www.solia.fr/) |
| 31 | Suominen | FI | Nonwovens for wipes | 2 | en fi | Subfolder /fi/ | [suominen.fi](https://www.suominen.fi/) |
| 32 | Fato (Lucart group) | IT | Hygiene paper / AFH | 2 | it en | Subfolder /en/ | [fato.com](https://www.fato.com/en/) |
| 33 | Cupprint | IE | Custom-printed cups | 2 | en de | Subfolder (country variants /ie/, /us/ in English) | [cupprint.com](https://cupprint.com/) |
| 34 | Paclan | PL | Household/food packaging | 2 | pl en | Subfolder /en/ | [paclan.pl](https://paclan.pl/strona-glowna/) |
| 35 | Vegware | UK | Compostable food packaging | 1 | en (5 regional English sites: UK, EU, US, AU, HK) | Subfolder /uk-en/ + vegwareus.com | [vegware.com](https://www.vegware.com/uk-en/) |
| 36 | BioPak | AU | Compostable packaging | 1 | en (au, nz, sg, uk regions) | Subfolder by region | [biopak.com](https://www.biopak.com/uk/) |
| 37 | Faerch | DK | Food packaging (trays) | 1 | en (one "Dansk" string seen; no /da/ found) | Subfolder /en | [faerch.com](https://www.faerch.com/en) |
| 38 | Sanimed | DE | Hygiene / medical wipes | 1 | de (low confidence; one "Nederlands" string seen) | — | [sanimed.de](https://www.sanimed.de/) |

Not verified, left out of stats: PF Concept (pfconcept.com serves only /en_nl/ to bots; several xx_xx locale strings appear but no switcher could be read), Midocean (only /germany/de/eur/ and /export/us/eur/ seen; selector is JS), Makito (403), Katrin/Metsä (metsagroup.com 403), Sofidel Papernet (403), Coolike-Regnery, Fiesta Green, Biodore, Rubylux, oshibori.de, Nice-Pak (no response or no domain). Smurfit Westrock links to 30+ smurfitkappa.com country sites. It is an outlier and its languages were not counted.

### Inferences
- **10 languages is above the peer median (6)** and puts HijyenLab in the top ~30% of this set. That is not excessive. It is in line with B2B firms that sell across many countries (Garcia de Pou, Inspirion, Limepack, Vistaprint, Toppoint, XD Connects: 10–11).
- The two closest peers by business model are Limepack (branded HoReCa wet wipes, 10 languages) and Hosti (refreshing towels/wipes, 3 languages). They show the range: a direct-to-buyer site in many countries uses ~10 languages, while a dealer-led manufacturer uses 2–3.
- Manufacturers (Huhtamaki, Papstar, Faerch, Lucart, Sabert) often keep 1–3 languages and sell through distributors. Sites that sell directly or online to many countries (promo, web-to-print, packaging) use 7–20.
- Implementation: subfolders are the most common (~24 of 38). ccTLDs are used mainly by large e-commerce players (Vistaprint, Pixart, Saxoprint, Flashbay, Limepack). Subdomains are rare (Duni, Easygifts). HijyenLab's single-domain subfolder setup fits the norm.

### Gaps
- JS-only switchers (PF Concept, Midocean, Makito, Katrin, Papernet) could not be read. Some counts might rise if hidden locales exist.
- Few dedicated "refreshing towel / oshibori" makers in Europe have reachable multilingual sites. Several named examples (Fiesta Green, Biodore, Rubylux, Hygiene Fresh, Coolike) had no response or no site at the guessed domain.
- hreflang may undercount languages that sit in a switcher without hreflang tags. Where possible this was cross-checked with switcher links (Hendi, Duni, Essity, Vistaprint).

## Q2. How often does each language appear (summary stats)?

### Takeaway
Out of 38 sites: en 89%, de 71%, fr 71%, it 63%, es 61%, nl 45%, pl 34%, sv 34%. Of HijyenLab's languages, ro appears on 13% of sites, ru and el on 5% each, and tr and bg on 3% each (Tork, and Stricker for bg). **ar appears on 0%.**

### Cited Findings
Computed from the table above (sources per row). n=38. Median 6, mean 6.6, min 1, max 25. Sorted counts: 1,1,1,1,2,2,2,2,2,2,2,3,3,3,3,4,4,5,6,6,6,7,7,7,7,7,8,10,10,10,11,11,11,11,12,16,20,25. 11 sites have ≥10 languages and 15 sites have ≤3.

| Language | Sites | Share | In HijyenLab set? |
|---|---|---|---|
| en | 34 | 89% | yes |
| de | 27 | 71% | yes |
| fr | 27 | 71% | yes |
| it | 24 | 63% | **no** |
| es | 23 | 61% | yes |
| nl | 17 | 45% | **no** |
| pl | 13 | 34% | **no** |
| sv | 13 | 34% | no |
| fi | 10 | 26% | no |
| da | 9 | 24% | no |
| no/nb | 9 | 24% | no |
| pt | 9 | 24% | no |
| cs | 6 | 16% | no |
| ro | 5 | 13% | yes |
| hu | 4 | 11% | no |
| sk | 3 | 8% | no |
| el | 2 | 5% | yes (Tork, Stricker) |
| hr | 2 | 5% | no |
| ru | 2 | 5% | yes (Tork, Pintinox) |
| tr | 1 | 3% | yes (Tork only) |
| bg | 1 | 3% | yes (Stricker only) |
| he | 1 | 3% | no (Albaad) |
| ca, et, lt, lv, sl, uk, sr, ja, zh | 1 each | 3% | no |
| ar | 0 | 0% | yes |

### Inferences
- HijyenLab covers 4 of the top 5 peer languages (en, de, fr, es). It is missing **Italian (63%)**, **Dutch (45%)** and **Polish (34%)**, which are the main gaps against Western and Central European peers.
- HijyenLab's ar, ru, ro, el, bg and tr have little peer overlap. This is a strategic difference, not an error: these languages target the Middle East, Balkans and CIS markets that Western EU peers do not address. For a Turkish exporter selling to Gulf airlines and hotels, Arabic is a differentiator rather than an outlier.

### Gaps
- The sample is Western-EU heavy. Middle East and Balkan peers (Gulf or Turkish oshibori makers) were outside the scope and not sampled, so the ar/ru frequencies for those markets are not measured here.

## Q3. Which languages matter most for B2B selling into Europe and the Middle East?

### Takeaway
For Europe, the peer consensus order is en > de = fr > it > es > nl > pl. For the Middle East, none of the European peers offer Arabic. Only Tork offers Turkish and Russian (ru-KZ) and English for the UAE (en-AE). So Arabic, Russian and Turkish come from HijyenLab's own market focus, not from peer norms.

### Cited Findings
- Tork, the hygiene market leader, runs 25 languages incl. tr-TR, ru-KZ, el-GR, ro-RO, uk-UA and en-AE, and still no Arabic: the UAE is served in English. — [torkglobal.com hreflang](https://www.torkglobal.com/gb/en)
- Stricker (PT promo) is the only peer besides Tork with Balkan coverage (bg, el, hr, ro, sr). — [stricker-europe.com](https://www.stricker-europe.com/en/)
- Inspirion and XD Connects include Romanian (ro), and Inspirion also hu and cs. This shows Central/Eastern Europe is served by promo distributors. — [inspirion.eu](https://www.inspirion.eu/de-en), [xdconnects sitemap](https://www.xdconnects.com/sitemap.xml)
- Limepack, the closest model (branded HoReCa wet wipes, produced in Europe), uses 10 languages, all Western/Nordic (da de en es fi fr it no pt sv). — [limepack.eu](https://www.limepack.eu/)
- Flashbay serves the Gulf via en-AE (English), not Arabic. — [flashbay.com](https://www.flashbay.com/)

### Inferences
- Suggested priorities for HijyenLab, if languages change: (1) keep en, de, fr, es. (2) Add **it** and **nl**, then pl, to match EU peer norms. (3) Keep **ar** if the Gulf/airline segment is a real target, since peers serve it only in English, so Arabic is a competitive edge. (4) **el, bg and ru** have the weakest peer support and are the first candidates to cut if maintenance becomes a burden, unless sales data shows traffic or leads from them. **ro** is moderately supported (13%, mostly promo distributors).
- A count of 10 is defensible. The bigger question is the mix: the current set is tilted toward the Balkans and Middle East, while peers are tilted toward Western Europe.

### Gaps
- No lead or traffic data for HijyenLab is available here to weigh the peer norm against actual demand.
- No Gulf-based peers were checked to confirm whether Arabic is standard among Middle East HoReCa suppliers.
