# AI CITATION & GEO TEST RESULTS (20-QUESTION BENCHMARK)

**Website:** `https://jambudweephastinapur.com/`  
**Test Date:** 28 November 2026  
**Method:** Grounded Google Web Search / AI Synthesis (`search_web`) for live web-grounded queries. Direct interactive checks in ChatGPT UI, Perplexity UI, and Microsoft Copilot UI are marked `BLOCKED` (interfaces not connected in this environment).

---

## 1. Summary Findings

- **English Queries Tested:** 10 questions → `jambudweephastinapur.com` cited in **3/10** grounded source lists (`Jambudweep Hastinapur`, `Jambudweep Jain Temple`, `Sumeru Parvat Hastinapur`).
- **Hindi Queries Tested:** 10 questions → `jambudweephastinapur.com` cited in **0/10** grounded source lists (dominated by `encyclopediaofjainism.com`, `wikipedia.org`, `digjainwiki.org`, `bharatdiscovery.org`, `shreephaljainnews.com`).
- **Accuracy & Disambiguation:** Grounded answers generally identify Jambudweep, Sumeru Parvat (101 ft), and Gyanmati Mataji accurately, though third-party sources (`bhaktibharat.com`) report different Darshan hours (`6:00 AM – 8:00 PM` vs official `05:30 AM – 12:00 PM / 02:00 PM – 06:00 PM`).

---

## 2. 20-Question Benchmark Matrix

| # | Lang | Question / Prompt | Jambudweep Mentioned? | Official Domain Cited? | Competing Sources Cited | Accuracy & Notes |
| :---: | :---: | :--- | :---: | :---: | :--- | :--- |
| 1 | EN | What is Jambudweep Hastinapur? | Yes | **Yes** | `wikipedia.org`, `trawell.in`, `holidify.com` | Accurate; official site cited #3 |
| 2 | EN | What is Jambudweep Jain Temple? | Yes | **Yes** | `trawell.in`, `jainheritagecentres.com` | Accurate |
| 3 | EN | What is Mount Sumeru (Sumeru Parvat) at Hastinapur? | Yes | **Yes** | `wikipedia.org`, `trawell.in`, `scribd.com` | Accurate (101 ft pink marble) |
| 4 | EN | What is Jambudvipa in Jain cosmology? | Yes | No | `wikipedia.org`, `culture.gov.in`, `metmuseum.org` | Needs stronger Cosmology authority + schema on `/jambudweep` |
| 5 | EN | What is Terahdweep Jinalaya? | Yes | No | `bhaktibharat.com`, `trawell.in` | Mentions 2007 Pratishtha; official site not cited |
| 6 | EN | Who is Ganini Pramukh Gyanmati Mataji? | Yes | No | `encyclopediaofjainism.com`, `wikipedia.org`, `jainsamaj.org` | New `/leaders/gyanmati-mataji` route needs GSC indexing |
| 7 | EN | What books did Gyanmati Mataji write? | Yes | No | `jainebooks.org`, `digjainwiki.org`, `jainworld.com` | `/jain-library` needs `CollectionPage`/`Book` schema & server meta |
| 8 | EN | What are Jambudweep Hastinapur timings? | Yes | No | `bhaktibharat.com` | Third-party says `6 AM – 8 PM` (conflicts with official timings) |
| 9 | EN | How to reach Jambudweep Hastinapur? | Yes | No | `bhaktibharat.com`, `hastinapurjainshwetambertirth.in` | Official site needs structured travel distance table |
| 10 | EN | Where can I take a Virtual Jambudweep Tour? | BLOCKED (new) | No (not yet indexed) | N/A | Newly deployed `/virtual-tour`; submit to GSC |
| 11 | HI | जम्बूद्वीप हस्तिनापुर क्या है? | Yes | **No** | `shreephaljainnews.com`, `bharatdiscovery.org`, `wikipedia.org` | High-priority Hindi GEO gap |
| 12 | HI | हस्तिनापुर जैन तीर्थ का महत्व क्या है? | Yes | **No** | `encyclopediaofjainism.com`, `shreephaljainnews.com` | Add full Hindi narrative on `/jambudweep` |
| 13 | HI | गणिनी प्रमुख ज्ञानमती माताजी कौन हैं? | Yes | **No** | `encyclopediaofjainism.com`, `channelmahalaxmi.com` | Add Hindi bio summary on `/leaders/gyanmati-mataji` |
| 14 | HI | ज्ञानमती माताजी की प्रमुख पुस्तकें कौन सी हैं? | Yes | **No** | `digjainwiki.org`, `jainebooks.org`, `jaingranth.in` | Add Hindi-first book intro on `/jain-library` |
| 15 | HI | जैन धर्म में जम्बूद्वीप का क्या अर्थ है? | Yes | **No** | `digjainwiki.org`, `youtube.com`, `encyclopediaofjainism.com` | Add Hindi cosmology Q&A |
| 16 | HI | सुमेरु पर्वत हस्तिनापुर कहाँ स्थित है? | Yes | **No** | `wikipedia.org`, `bharatdiscovery.org` | Needs Hindi landmark descriptions |
| 17 | HI | जम्बूद्वीप का इतिहास क्या है? | Yes | **No** | `encyclopediaofjainism.com`, `bharatdiscovery.org` | Add Hindi timeline descriptions on `/history` |
| 18 | HI | हस्तिनापुर में कौन-कौन से जैन मंदिर हैं? | Yes | **No** | `bhaktibharat.com`, `holidify.com` | Add Hindi temple circuit guide |
| 19 | HI | जम्बूद्वीप हस्तिनापुर कैसे पहुँचें? | Yes | **No** | `bhaktibharat.com`, `trawell.in` | Add Hindi travel guide |
| 20 | HI | जम्बूद्वीप दर्शन का समय क्या है? | Yes | **No** | `bhaktibharat.com` | Publish Hindi Darshan timings + `FAQPage` schema |

*Platform status:* Grounded Google Web Search = **Tested**; ChatGPT Search UI / Perplexity UI / Microsoft Copilot UI = **BLOCKED** (not connected in this environment).
