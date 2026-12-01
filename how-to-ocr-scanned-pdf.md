---
title: "How to OCR a Scanned PDF to Make It Searchable"
description: "What OCR actually does to a scanned PDF, what drives recognition accuracy, and how Tesseract.js runs the whole process entirely inside your browser."
date: "2026-09-30"
category: "Guides"
tags: ["ocr", "scanned pdf", "searchable pdf", "guides"]
tools: ["ocr-pdf"]
---

A scanned PDF looks like a document, but as far as your computer is concerned, it's a picture — you can't search it, you can't select a sentence to copy, and tools that expect real text (like [PDF-to-Word conversion](/how-to-convert-pdf-to-word)) have nothing to work with. OCR fixes that. Here's exactly what it does, what makes it accurate or inaccurate, and how it runs without a server involved.

## What a scanned PDF actually is

When you scan a paper document — whether with a dedicated scanner or a phone scanning app — the output is typically a sequence of images, one per page, wrapped in a PDF container. Visually it looks exactly like a document. Structurally, there is no text data inside it at all — just pixels, the same as a photograph of a page would be. Try selecting a word in a PDF reader: if a box selects the whole line as an image region rather than highlighting individual characters, that confirms it's a scan with no text layer.

This matters because many things people expect a PDF to do — searching for a word (Ctrl+F), copying a paragraph, having a screen reader read it aloud, having a [PDF-to-Word converter](/pdf-to-word) understand its structure — all depend on the file actually containing text data, not just a visual rendering that happens to look like text.

## What OCR actually does

OCR (Optical Character Recognition) analyzes the pixels of each scanned page and identifies what characters they represent, then adds that recognized text as an invisible layer positioned exactly behind the corresponding visible pixels on the page.

The process, roughly:

1. **Image preprocessing** — the engine may adjust contrast, correct skew (if the page was scanned slightly crooked), and clean up noise to make character shapes clearer before attempting recognition.
2. **Layout analysis** — identifying which regions of the page are actually text blocks (as opposed to images, whitespace, or decorative elements), and the reading order between them.
3. **Character/word recognition** — the core OCR step: analyzing the shape of each detected text region and matching it against trained patterns to determine which characters and words it most likely represents.
4. **Positioning the recognized text** — this is the part people don't expect: OCR doesn't replace the scanned image with clean rendered text. It keeps the original scanned image exactly as it looked, and adds a transparent, invisible text layer positioned precisely on top of it, aligned to where each recognized word sits on the page.

The result: visually, the page looks identical to the original scan (because it still is the original scan, pixel for pixel) — but now you can select text, search for a word and have the PDF reader jump to and highlight it, and copy-paste a paragraph, because there's real, positioned text data sitting invisibly behind the image.

## Why OCR'd text is invisible, and why that's correct

This confuses people the first time they notice it: you OCR a document, and the recognized text, if you could see it directly, would be sitting right on top of the original scanned glyphs. If it were visible, every character would appear doubled or smudged. So OCR engines render the recognized text layer at zero opacity — invisible to your eyes, but fully present and positioned for the PDF reader's text-selection, search, and copy functions to find. This is the standard approach used across OCR tools generally, not a FASTPDF-specific quirk — it's simply the correct way to make a scan searchable without altering its appearance.

## What drives OCR accuracy

Accuracy isn't a fixed property of "OCR" as a feature — it varies a lot based on input quality and depends on several factors:

- **Scan resolution.** Very low-resolution scans (under roughly 150 DPI) give the engine less detail to distinguish similar-looking characters (a lowercase 'l' vs. a capital 'I' vs. the number '1' gets genuinely harder at low resolution). Higher resolution generally improves accuracy, up to a point of diminishing returns.
- **Image clarity.** Blurry scans, low contrast (light grey text on white), skewed/rotated pages, or visible scan artifacts (dust, fold lines, shadows from a phone-camera scan) all reduce recognition accuracy, sometimes substantially.
- **Font and handwriting.** OCR is reliably good at standard printed fonts. It's meaningfully worse at unusual decorative fonts, and handwriting recognition is a different and much harder problem — standard OCR is not designed for cursive handwriting and will produce poor results on it; don't expect a scanned handwritten letter to OCR cleanly the way a typed document will.
- **Language.** OCR engines are trained per-language (or per-script), so processing a document in the wrong language setting will produce garbage, even if the image quality is excellent. Make sure the language setting matches the document's actual language — and know that documents mixing multiple languages on the same page are harder than single-language documents.
- **Table and multi-column layouts.** Similar to the layout challenges in [PDF-to-Word conversion](/how-to-convert-pdf-to-word), OCR's layout analysis step can misread reading order in complex, non-linear layouts — expect to double check documents with dense tables or multi-column text.

A realistic expectation: a clean, well-lit, high-resolution scan of a standard printed document in a single supported language will typically OCR with very high accuracy (well above 95% character accuracy on cleanly printed text). A blurry phone photo of a crumpled receipt in poor light will OCR substantially worse, and the output should be treated as approximate rather than reliable — worth a manual read-through if the text matters (for example, if you're about to search for a specific clause or amount).

## The engine behind it: Tesseract.js

[FASTPDF's OCR tool](/ocr-pdf) uses **Tesseract.js**, a JavaScript port of the open-source Tesseract OCR engine (originally developed at HP and later maintained by Google), compiled to run directly in a web browser via WebAssembly. A couple of practical things worth knowing about this specifically:

- **The first time you run OCR, your browser downloads the recognition engine and language data** from a CDN (content delivery network) — this is typically several megabytes depending on the language. This is a one-time download per language per session/cache; it's not uploading anything, it's pulling down the recognition model itself so it can run locally.
- **After that initial download, the actual recognition happens entirely in your browser**, processing the image data locally. Your scanned document's content is never sent to a server for recognition — the engine runs client-side against the image data already loaded in your browser tab.
- Because the engine runs in-browser rather than on a server cluster, processing a large multi-page document takes noticeably longer than it would on dedicated server hardware — this is the trade-off for not uploading your (possibly sensitive) scanned document anywhere. For a typical few-page document, this is still a matter of seconds to low tens of seconds; very long documents (50+ pages) will take proportionally longer.

## Step-by-step

1. Open [the OCR tool](/ocr-pdf) and load your scanned PDF.
2. Select the document's language (or languages, if it mixes more than one) — this materially affects accuracy, so don't skip it or leave a default that doesn't match the content.
3. Run OCR. The first run downloads the engine/language data; subsequent runs in the same session are faster since it's already loaded.
4. Download the result — visually identical to your original scan, but now searchable, selectable, and copyable.
5. Spot-check a page or two, especially if the original scan quality was mediocre, before relying on the recognized text for something important (searching a contract for a clause, for instance).

## When to OCR before doing something else

If you plan to [convert a scanned PDF to Word](/how-to-convert-pdf-to-word), OCR it first — the converter needs the text layer OCR provides; without it, there's nothing to extract. Similarly, if you need to search within a scanned document, or want screen readers/accessibility tools to work with it, OCR is the step that makes that possible. It's a prerequisite step for several other things you might want to do with a scanned document, not just a standalone feature.
