---
title: "How to Split PDF Pages or Extract a Range"
description: "How to split a PDF into separate files, extract a specific page range, or pull individual pages out — all in your browser, no upload required."
date: "2026-09-22"
category: "Guides"
tags: ["split pdf", "extract pages", "file management", "guides"]
tools: ["split-pdf"]
---

Splitting a PDF is the mirror image of merging one — and it comes up just as often. You've got a 200-page scanned book and only need chapter 3. You received a combined packet and only want to forward page 14 to someone. You scanned a stack of documents in one pass and now need them as separate files. Here's how splitting actually works and the different ways you might need to do it.

## The three things people actually mean by "split a PDF"

"Split" gets used for a few distinct operations, and it's worth being precise about which one you need before you start:

1. **Extract a single page range** — "I want pages 10 through 25 as one new file," leaving the rest behind.
2. **Split into individual single-page files** — "I want each page of this 12-page PDF as its own separate PDF file," producing 12 output files from one input.
3. **Split into several multi-page chunks** — "I want this 100-page file broken into four 25-page files," useful for distributing a large document in manageable sections.

[FASTPDF's split tool](/split-pdf) handles all three, but the workflow differs slightly depending on which one you're doing, so knowing which you want before you start saves back-and-forth.

## Extracting a page range

This is the most common case: pulling out a contiguous chunk of pages (an exhibit from a larger filing, a chapter from a report, the signature page plus the preceding paragraph from a contract).

1. Open the split tool and load your PDF. It'll show you page thumbnails so you can visually confirm which pages are which — don't rely on a page-number guess if you haven't actually looked at the document, since cover pages, blank pages, or front matter can throw off your count.
2. Select the start and end page of the range you want (either by typing page numbers or clicking thumbnails).
3. Extract. You get a new, standalone PDF containing just that range, with its own fresh page numbering starting at 1 (the original page numbers from the source document don't carry over unless they're printed as part of the page content, like a header/footer, which is a separate thing from the PDF's own internal page count).

A thing worth double-checking: page numbers printed on the page (like "Page 14 of 40" in a footer) are part of the document's visual content, not the PDF reader's page index — extracting "page 14" using the PDF's page index might not match "Page 14" as printed if the document has unnumbered front matter (a cover page, a table of contents) before the numbering starts. When in doubt, use the thumbnail view to confirm by eye, not by trusting printed numbers to match index positions.

## Splitting into individual single-page files

This is the right choice when you've got a document that's actually several unrelated items bundled together — a batch-scanned stack of receipts, for example, where "page 7" and "page 8" are two completely different receipts that happened to go through the scanner back-to-back.

1. Load the file into the split tool.
2. Choose the "split every page" or equivalent option, rather than specifying a range.
3. The tool processes the whole document and gives you back one file per page, typically as a downloadable batch (often zipped, since downloading dozens of individual files one at a time isn't practical).

This is also useful prep work before re-merging only the pages you actually want in a different order, or before running pages through a different tool individually (for example, if only some pages in a batch need [OCR](/ocr-pdf) and others don't).

## Splitting into multiple chunks of a set size

Less common, but useful for distribution: breaking a large document into fixed-size pieces rather than extracting one specific range. If you've got a 300-page archive and want to break it into manageable 50-page sections for separate review, this mode produces several sequential output files covering the whole document, rather than requiring you to manually extract six separate ranges one at a time.

## What happens to the PDF's internal structure when you split

Similar to merging (its inverse operation), splitting isn't a literal byte-level cut. The split tool:

- Reads the pages you've selected from the source document.
- Copies each selected page's content (and anything it depends on — fonts, images used on that page) into a new, independent PDF structure.
- Builds a fresh, valid cross-reference table and object catalog for each output file.

One consequence: if a font or large image is used across many pages and you split the document into individual single-page files, that font or image gets embedded freshly in *each* resulting file, since each output is now a standalone document with no shared resources with the others. This means the combined size of all the split-out files can end up noticeably larger than the original combined file — this is normal and expected, not a bug, and is the inverse of the deduplication benefit you sometimes see when merging.

## Common reasons to split a PDF

- **Forwarding only relevant pages** — sending someone exhibit B of a filing without the other forty pages of exhibits they don't need.
- **Separating scanned batches** — a stack of receipts, forms, or ID documents scanned together that need to become separate files for filing or upload elsewhere.
- **Reducing file size for a size-limited destination** — an upload portal or email attachment limit that the full document exceeds; see our [guide on reducing PDF size for email](/how-to-reduce-pdf-size-for-email) for when splitting is the better call versus compressing.
- **Removing specific pages** — rather than "splitting" conceptually, sometimes what you want is "everything except pages 5 and 6," which you can achieve by extracting two ranges (pages 1-4, and pages 7-end) and then merging those two ranges back together with [merge-pdf](/merge-pdf).
- **Prepping pages for different downstream processing** — pulling out just the scanned pages of a mixed document to run [OCR](/ocr-pdf) on them specifically, while leaving already-searchable pages alone.

## A note on bookmarks and forms after splitting

Same caveat as merging applies in reverse: if your source document had an outline/bookmark structure, those bookmarks referenced specific pages in the *original* document's numbering. After splitting, a bookmark that pointed to "page 45 of the original" doesn't automatically translate to a sensible destination in a new 10-page extracted file — expect bookmarks to need to be rebuilt if you need them in the output, rather than assuming they'll carry over correctly. Form fields present on the extracted pages are generally preserved, since they belong to those specific pages' content.

## Step-by-step with FASTPDF

1. Open [split-pdf](/split-pdf) and load your file — nothing uploads to a server; the PDF is parsed and held in your browser's memory.
2. Use the thumbnail view to confirm which pages are which by eye.
3. Choose your mode: extract a range, split every page, or split into fixed-size chunks.
4. Run the split and download the result (a single file for a range extraction, or a batch/zip for multi-file outputs).
5. Spot-check the output — open the extracted file and confirm it starts and ends where you expected, especially if you were going by printed page numbers rather than thumbnail position.

## Quick reference

| You want to... | Use this mode |
|---|---|
| Pull out pages 10-25 as one file | Extract a page range |
| Turn a 12-page batch scan into 12 separate files | Split every page |
| Break a 300-page document into 50-page sections | Split into fixed-size chunks |
| Remove a couple of pages from the middle | Extract the surrounding ranges, then [merge](/merge-pdf) them back together |

Because this all runs client-side, there's no meaningful difference in privacy risk between splitting a mundane document and splitting something sensitive — the file never leaves your device during the process either way, so there's no need to treat sensitive documents more cautiously than any other file when using the tool.
