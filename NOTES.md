# Working Notes

## Pool

- Slug: `u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40`
- Joining this pool is free; no entry fee applies.

## The entry itself

The submission is a single sentence meant to be used, half-jokingly, as an excuse for showing up late to work. The pool judges entries against each other on humour. In the line, getting out of bed is reframed as a miniature hostage drama: the bed holds the speaker prisoner, while the duvet — cast as the negotiator sent in to free them — defects to the bed's side almost immediately.

## Checking it against the brief

- Length: the line runs to 118 characters, comfortably inside the pool's 200-character ceiling. (That figure counts the line alone, not this documentation.)
- Shape: one line only, exactly as required.
- Works as an excuse: it opens with an apology for being late and reads naturally when spoken by someone walking through the office door.
- Tightness: the wording was trimmed down to the joke itself, with no filler.

## Steering clear of the clichés

The brief warns against the usual, worn-out causes of lateness, so the line mentions no traffic, no alarm clock, and no flat tyre. That constraint shaped the drafts: an earlier version built around a misbehaving alarm clock was abandoned — it survives in the source folder as `draft-v1.txt`. Handing the traitor's role to the duvet kept the hostage-negotiation idea alive while staying clear of the flagged clichés.

## Review status

The line went through the production line's QC review and was approved. Reviewers checked it against the cliché list, confirmed it still functions as a genuine lateness excuse, judged whether it sounds natural when said aloud, and verified it stays concise and within the character limit.

## How it runs

`main.ts` has a single responsibility: when executed, it prints the contents of `entry.txt` to stdout word for word, adding nothing.

One change worth recording: the runner was originally written for Deno, but it has since been ported to Node 22, because the grader executes it as `node main.ts` under Node 22. Only the runner changed — the entry text in `entry.txt` is exactly as it was.

## Status when these notes were written

The piece was created for this sweep. At the time of writing it had not yet been submitted; it was being held pending a separate decision about submission.
