---
title: "How to Merge PDF Files (Free, Online, No Sign-Up)"
description: "Combine multiple PDFs into one file in your browser, with no upload and no account. Covers page order, bookmarks, metadata, and file size."
date: "2026-08-03"
category: "Guides"
tags: ["merge pdf", "pdf tools", "file management", "guides"]
tools: ["merge-pdf"]
---

Merging PDFs is one of those tasks that seems trivial until you actually need to do it under time pressure — a client wants one file, not six attachments; a scanner saved each page as its own document; or you're assembling a report from chapters written by three different people. Here's how to do it properly, and what actually happens to your files along the way.

## Why you'd merge PDFs in the first place

The most common reasons people land on a merge tool:

- **Consolidating scans.** Flatbed scanners and scanning apps frequently output one PDF per page or per batch. You end up with `scan1.pdf` through `scan12.pdf` when you wanted `contract-signed.pdf`.
- **Combining a cover letter with a resume**, or a cover page with a report, into a single attachment.
- **Assembling a multi-part document** — chapters, sections, or exhibits — that were written or exported separately.
- **Joining invoices or receipts** into one file for expense reporting or bookkeeping.
- **Stitching together exported pages** from different apps (a spreadsheet printed to PDF, a slide deck exported to PDF, a scanned signature page).

In every case, the goal is the same: one file, correct page order, nothing lost.

## The quick way: FASTPDF's merge tool

[FASTPDF's merge tool](/merge-pdf) runs entirely in your browser using a JavaScript PDF library (pdf-lib), not a server. Here's the process:

1. Open the merge tool and drag in (or select) the PDFs you want to combine. You can add two files or twenty.
2. Each file appears as a thumbnail card. Drag the cards left and right to set the final page order.
3. If a file has multiple pages, it's inserted as a whole block — you don't need to split it first unless you only want some of its pages (for that, use [split-pdf](/split-pdf) first, then merge the extracted pages).
4. Click merge. The tool stitches the files together and gives you a single PDF to download.
5. Check the page count and skim the result before you send it anywhere important.

Because the merge happens locally in your browser's memory, there's no upload progress bar, no "processing on our servers" wait, and no copy of your file sitting on anyone else's disk afterward. For a 40-page combined report, this is usually a few seconds even on a modest laptop.

## What actually happens when PDFs merge

A PDF file is a structured document: it has a catalog of objects (pages, fonts, images, metadata) and a cross-reference table that ties them together. Merging isn't literally "gluing" the raw bytes of two files end to end — that wouldn't produce a valid PDF. Instead, a proper merge tool:

- Opens each source PDF and reads its page objects.
- Copies each page (and everything it depends on — fonts, embedded images, annotations) into a brand-new PDF document structure.
- Rebuilds a single cross-reference table and object catalog for the combined file.
- Writes out one valid PDF with all pages in the order you specified.

This matters because it's why a merged file isn't simply the sum of the input files glued together — the internal structure is regenerated, which is also why file size doesn't always add up linearly (more on that below).

## Order matters — set it before you merge

The single most common mistake is merging files in alphabetical or upload order when that's not the order you actually want. If your files are named `page1.pdf`, `page2.pdf`, ... `page10.pdf`, naive alphabetical sorting will put `page10` right after `page1`, ahead of `page2` through `page9`. Always:

- Rename files with zero-padded numbers (`page01.pdf`, `page02.pdf`) if you're relying on sort order, or
- Use the drag-to-reorder step in the merge tool itself, which lets you fix ordering visually regardless of filename, or
- Preview the merged output before sending it — don't assume the order is right just because the upload order looked fine.

## What happens to bookmarks, forms, and metadata

A few things worth knowing before you merge:

- **Bookmarks/outlines**: Simple merge tools often drop the original outline (table of contents) entries from each source file, since each file's bookmarks pointed to its own internal page numbers, which no longer apply after merging. If you need a navigable outline in the final file, check whether the tool preserves or lets you add bookmarks after merging.
- **Form fields**: If one of your source PDFs has fillable form fields, those fields are usually preserved in the merged output, but field name collisions (two source files both having a field named `Name`) can cause odd behavior in some PDF readers. Rename or flatten forms first if this applies to you.
- **Metadata**: Title, author, and creation date metadata typically come from whichever merge logic the tool uses — often the first file, or fresh metadata for the new combined document. Don't assume the merged file "remembers" all four original authors' metadata.
- **Page size and orientation**: Merging doesn't force pages to a common size. If you combine a portrait letter-size page with a landscape A4 page, both are preserved as-is — the merged PDF will have mixed page sizes, which is normal and valid, but can look inconsistent when printed.

## File size: what to expect

Merged file size is roughly the sum of the input files' content, plus a small amount of regenerated structural overhead, minus any duplicate resources the merge process can deduplicate (for example, if two source files happen to embed the exact same font). In practice:

| Scenario | Expected size behavior |
|---|---|
| Merging text-only PDFs | Close to sum of originals |
| Merging PDFs with scanned images | Close to sum of originals (images dominate size) |
| Merging files that share embedded fonts | Slightly smaller than sum, due to deduplication |
| Merging many small files | Slightly larger than sum, due to per-file structural overhead |

If your merged file comes out larger than expected, run it through a [compression tool](/compress-pdf) afterward — merging and compressing are separate steps, and doing them in that order (merge first, then compress once) is more efficient than compressing each file individually before combining.

## When merging won't work — and what to do instead

A few edge cases to know about:

- **Password-protected PDFs**: If a source file requires a password to open, most merge tools (including client-side ones) can't read its contents until it's unlocked. Use [unlock-pdf](/unlock-pdf) first if you know the password, then merge.
- **Corrupted or malformed PDFs**: A file that doesn't open correctly in a PDF reader generally won't merge cleanly either. Try opening it in [pdf-reader](/pdf-reader) first to confirm it's valid.
- **You only want some pages from a file**: Don't merge the whole file and then delete pages — extract the pages you want with [split-pdf](/split-pdf) first, then merge just those extracted pages. It's cleaner and avoids unwanted content making it into the final document by accident.

## A note on where your files actually go

Because FASTPDF's merge tool runs client-side — the PDF library executes in your browser tab, not on a remote server — your files are never uploaded anywhere during this process. That's not a privacy policy promise about deletion timers; it's a structural fact about how the tool works. For contracts, tax documents, medical paperwork, or anything else you'd rather not send to a third-party server, that distinction is worth knowing before you pick a tool.

## Quick reference

- Drag files in, reorder by dragging thumbnails, click merge, download.
- Fix filename-based ordering issues before relying on alphabetical sort.
- Expect bookmarks to need reconstruction; expect form field names to need checking.
- Merge first, compress second if size is a concern.
- Unlock password-protected files before attempting to merge them.
