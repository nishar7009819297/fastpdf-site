---
title: "How to Reduce PDF Size for Email Attachments"
description: "Typical email attachment limits, which compression settings actually help, and when to split a document instead of fighting to compress it further."
date: "2026-10-16"
category: "Tips"
tags: ["email attachments", "compress pdf", "file size", "tips"]
tools: ["compress-pdf", "split-pdf"]
---

"The file is too large to send" is one of the more annoying ways an email can fail, partly because the limit varies by provider and partly because the fix depends on *why* the file is large in the first place. Here's what the actual limits are, what to do about them, and when compressing isn't the right move at all.

## Actual attachment size limits, by provider

These limits change occasionally, so treat the numbers below as a practical baseline rather than a guarantee, but as a general reference:

| Provider | Typical outgoing limit |
|---|---|
| Gmail | ~25 MB |
| Outlook / Microsoft 365 | ~20 MB (can vary by organization's admin settings) |
| Yahoo Mail | ~25 MB |
| iCloud Mail | ~20 MB (with Mail Drop extending this for larger files via a download link) |
| Many corporate email systems | Often lower than consumer providers — 10-15 MB is common, set by IT policy |

A few things worth knowing about how these limits actually work in practice:

- **The limit usually applies to the whole email**, not just the attachment — if you're attaching multiple files, their combined size counts against the limit, not each file individually.
- **Base64 encoding inflates attachment size in transit.** Email attachments are encoded as text (base64) for transmission, which adds roughly 33% overhead. Some providers' stated limits already account for this (i.e., the limit you're told is the *attached file's* size, with the encoding overhead handled transparently), but it's part of why "almost at the limit" files sometimes fail unexpectedly — there's less headroom than the raw number suggests.
- **Receiving limits can be lower than sending limits**, and the recipient's limit is the one that actually matters. Your email might send successfully but bounce back, or get silently rejected/filtered by the recipient's server, if their inbox has a stricter limit than yours.
- **Corporate/enterprise mail systems frequently impose their own, stricter limits** set by IT administrators, separate from the stated provider default — if you're emailing someone at a company and hitting unexpected size failures well under the "normal" limit, this is a likely cause.

## Step one: figure out why the file is as large as it is

Before reaching for compression, it's worth a quick diagnosis — the fix differs depending on the cause (see our [deeper guide on compressing without losing quality](/how-to-compress-pdf-without-losing-quality) for the full explanation):

- **Scanned document** (each page is an image of a page): this is almost always the largest category, and also the category where compression helps the most.
- **Photo-heavy document**: large because of embedded photographs, not text.
- **Text-only document that's still big**: check for an embedded background image, a large embedded font set, or simply a very long document (hundreds of pages of plain text can add up, though this is rarely the dominant factor compared to images).

## Compression: the first thing to try

For scanned or photo-heavy PDFs, [compression](/compress-pdf) is usually the most effective single step, often reducing file size dramatically with no meaningful loss in practical readability:

1. Run the file through the compress tool.
2. Use a balanced or aggressive setting for scanned text documents — scanned text tolerates fairly heavy compression well, since legibility (not photographic detail) is what matters.
3. Use a lighter setting for documents where photographic quality genuinely matters (a portfolio, a document with detailed diagrams or images you need to stay sharp).
4. Check the resulting file size against your target limit, and spot-check a few pages to make sure the compression level didn't make anything illegible.

For a typical multi-page scanned document, dropping from, say, 40 MB to under 10 MB with a balanced compression setting is a common and realistic outcome. For an already-small, text-only document, don't expect compression to move the needle much — there's little in a plain-text PDF for compression to act on, as covered in our compression guide.

## When compression alone won't get you there

Sometimes a file is large because it's genuinely long and content-dense (a 300-page scanned archive, a detailed photo-heavy catalog), and even aggressive compression leaves it over the limit. In that situation, compressing further usually means sacrificing real legibility just to shave off the last few megabytes — a worse trade than the alternative: **splitting the document instead**.

### When to split instead of over-compressing

- If a file is still well over the limit after a reasonable compression pass, splitting it into two or three parts and sending them as separate emails (or attachments within one email, if the *combined* size is the issue but the recipient can accept several attachments) is usually more practical than pushing compression to a point where quality visibly suffers.
- If the recipient only actually needs part of the document (a specific chapter, a specific exhibit), [extracting just that range](/split-pdf) is both the smallest and the most relevant option — there's no reason to send 200 pages compressed-to-the-edge of a size limit when the recipient needed 15 pages of it.
- If you need to preserve full quality (an archival document, something that will be printed, a design proof) and splitting isn't appropriate because the recipient needs the whole thing intact as one file, consider a file-sharing link instead of email entirely — most cloud storage services generate a shareable download link that sidesteps attachment size limits altogether. This isn't a FASTPDF feature, just a practical alternative worth knowing about when email genuinely isn't the right transport for a large file.

### A reasonable decision process

1. Identify why the file is big (scan vs. photos vs. text) — this tells you whether compression will even help much.
2. Compress with a setting appropriate to the content (aggressive for scanned text, lighter for photos that matter).
3. Check against your actual target — remember, the *recipient's* limit matters, which may be stricter than yours, so when in doubt aim comfortably under the lower of the two if you know both, or under the more conservative "~20 MB" figure if you're unsure of the recipient's system.
4. If still over budget and compressing further would hurt legibility, split instead — either by extracting just the relevant range, or breaking the whole document into size-appropriate chunks and sending as multiple messages.
5. For documents that must stay large, whole, and high-quality, use a shared link rather than forcing it through email attachment limits at all.

## A practical note on doing this safely

Compressing and splitting a document — especially if it's something you're about to email, like a contract, medical record, or financial statement — means handling the actual content of a sensitive file. Because [FASTPDF's compress](/compress-pdf) and [split](/split-pdf) tools run client-side in your browser rather than uploading the file to a server for processing, there's no additional exposure introduced by using them as a preparation step before attaching the result to an email — the only transmission of the file's content that occurs at all is the email attachment itself, which you were going to send regardless.

## Quick reference

- Gmail and Yahoo: roughly 25 MB. Outlook and iCloud: roughly 20 MB. Corporate systems: often lower, set by IT policy.
- The recipient's limit matters as much as yours — when unsure, aim conservatively under the smaller figure.
- Scanned and photo-heavy PDFs compress well; already-small text PDFs barely shrink, because there's little in them for compression to act on.
- If compression alone can't get you under the limit without hurting legibility, split the document or extract just the relevant pages instead of over-compressing.
- For very large documents that must stay whole and high-quality, a shared download link is often a better fit than an email attachment.
