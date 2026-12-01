---
title: "How to Actually Redact a PDF (Why a Black Box Usually Isn't Enough)"
description: "Why drawing a black rectangle over text in a PDF doesn't remove it, how real redaction works, and why flattening pages to images is the reliable fix."
date: "2026-10-08"
category: "Security"
tags: ["redact pdf", "security", "privacy", "document safety"]
tools: ["redact-pdf"]
---

This is one of the more consequential mistakes people make with PDFs, because it fails silently — the document *looks* redacted, and it stays looking redacted right up until someone selects the "blacked-out" text, or copies the page into another document, or opens the file in a tool that lets them delete the black box, at which point the sensitive information is sitting there in full. This isn't a hypothetical: it's a well-documented category of real-world leaks, including from government agencies, law firms, and courts that should have known better.

## Why drawing a black box doesn't actually redact anything

Here's the core issue: in most PDF editors and annotation tools, "covering" text with a black rectangle adds a **separate graphical object** — an annotation or a shape — layered visually on top of the existing content. It does not touch, delete, or alter the text underneath it in any way. The PDF's internal structure still contains the original text as a fully intact, selectable, extractable text object; there's simply an opaque rectangle drawn over it in the page's visual stacking order.

This means:

- **The text is still selectable.** Click and drag to select the "redacted" area in many PDF readers, and the underlying text gets selected right along with (or instead of) the black box, depending on the stacking order and the specific tool.
- **The text is still extractable programmatically.** Any tool that pulls raw text content from a PDF (including, ironically, many PDF-to-Word converters, text extraction scripts, or even copy-paste) can retrieve the "hidden" text, because as far as the file format is concerned, it was never hidden — it's just visually obscured for someone looking at a rendered view of the page.
- **The annotation can be deleted.** If the black box is a standard annotation object (rather than permanently merged into the page content), many PDF editors let you select and delete annotations. Delete the box, and the original text is revealed exactly as it was, fully intact.
- **Search still finds it.** Searching the document for the redacted term can return a match, because the search function reads the underlying text layer, not the visual appearance of the page.

This is such a well-established failure mode that it has its own name in information security circles — it's been responsible for real, public leaks: sensitive case details in legal filings, classified or sensitive information in government document releases, and personal information in corporate disclosures, all because someone drew a black rectangle in a PDF viewer and assumed that was equivalent to deletion. It is not, and treating it as equivalent has had real consequences for the organizations involved.

## The same problem applies to more than just black boxes

It's not only rectangles — the same underlying issue applies to:

- **Covering text with a white box** instead of black — same problem, the text underneath is untouched, it just visually blends with the page background instead of standing out as an obvious black bar.
- **Shrinking text to an unreadably tiny size** or changing its color to match the background — the actual character data is still present in the file and extractable, it's just not visible to someone looking at the rendered page at normal settings.
- **Cropping a page visually in a viewer** without actually removing the cropped content from the underlying page object — some "crop" operations only change the displayed viewport, not the actual content, which may still be present and extractable outside the visible crop area.

The common thread: anything that works by changing how the page *looks* without changing what the page *contains* is not redaction. It's visual obfuscation, and it fails the moment anyone looks past the rendered appearance — which takes seconds with widely available, unsophisticated tools.

## What real redaction requires

Proper redaction has one non-negotiable requirement: the sensitive content must actually be **removed from the underlying document data**, not just visually covered. There are two sound ways to achieve this:

### 1. Delete the underlying content objects

Rather than drawing a shape on top of text, true redaction tools identify the specific text (and any underlying images) in the area to be redacted and **remove those content objects from the page entirely** — not hide them, delete them — before adding a black box to mark where the redaction occurred. Done correctly, there's nothing left to extract because the data genuinely isn't there anymore.

### 2. Flatten the affected page to an image

An approach that sidesteps content-object-level complexity entirely: render the marked-up page (with the redaction boxes already applied) as a flattened image — essentially "take a picture" of the page as it visually appears, with the sensitive areas already blacked out in that rendering — and replace the original page's text-based content with that flattened image. Because the resulting page is now fundamentally a picture, not a page with underlying selectable text and separate black-box annotations, there is no original text object left anywhere in the file to extract, search, or reveal by deleting an annotation. [FASTPDF's redact tool](/redact-pdf) uses this flattening approach specifically for the pages where redaction marks are applied: once you mark an area for redaction, that page is rebuilt as a flattened image with the marked content excluded from the rendering, rather than merely covered by a shape on an otherwise-intact text layer.

The trade-off with flattening is that the redacted page is no longer selectable/searchable text (it's now an image), which is an acceptable and expected cost — the whole point was to make the sensitive content genuinely unrecoverable, and a page that's an image of "redacted document" with the sensitive parts actually excluded achieves that, whereas a searchable page with a box drawn over still-intact text does not.

## How to redact properly with FASTPDF

1. Open [the redact tool](/redact-pdf) and load your document.
2. Mark the areas containing sensitive information — names, account numbers, case details, whatever needs to be removed — directly on the page.
3. Apply the redactions. The affected pages are rebuilt with the marked content excluded and the pages flattened to images, rather than simply covered by a shape.
4. Download the result, and verify it: try selecting text over the redacted areas (there should be nothing to select), and if you have access to a text-extraction tool, run the output through it to confirm nothing sensitive is retrievable.

## A verification habit worth building

Whatever tool you use for redaction — FASTPDF's or anyone else's — get in the habit of verifying the output before you send or publish a "redacted" document, especially for anything with real stakes (legal filings, FOIA releases, anything involving personal or classified information):

- Try to select text over the redacted regions in a PDF reader. If text highlights, the redaction failed.
- Try copy-pasting the page content into a plain text editor and search for the term you redacted. If it appears, the redaction failed.
- If you have access to any text-extraction or "extract all text" tool, run the finished document through it and check the output doesn't contain what you removed.
- Don't rely on visual appearance alone — "it looks blacked out" is exactly the assumption that has caused every real-world redaction failure on record.

## Why this matters more than most PDF operations

Most PDF mistakes are inconvenient — a bad merge order, a file that's bigger than expected. A failed redaction is different in kind: it's specifically a mistake made *while trying to protect sensitive information*, which means the failure mode is the information getting out, often at the exact moment someone believed they'd secured it. That asymmetry — low cost to do it right, high cost to get it wrong — is the whole argument for using a tool built around actually removing content rather than one that just makes a black rectangle easy to draw.
