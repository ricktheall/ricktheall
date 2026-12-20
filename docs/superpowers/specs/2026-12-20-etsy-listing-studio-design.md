Etsy Listing Studio, short design

Intent
Rick sells second hand decoration items. One page turns photos of an item into a ready to post Etsy listing that beats competitors: clean photos, full details, an honest story, and styling ideas for home, hotel and room.

Goals
Upload one to five photos plus known facts (measured size, price paid, known origin).
Prepare photos in the browser: auto light and colour, 4:3 crop at 2000 by 1500, soft studio background, download.
Claude (sample capability with images) writes: English Etsy title under 140 characters, 13 tags, description, dimensions in inches and cm, materials, honest condition, estimated era, origin and story clearly labelled as estimates, three styling ideas (home, hotel or lobby, bedroom or work corner), suggested price range, plus Thai summary.
Copy buttons per section. Saved listings library per person (db, private path).

Non goals
No AI generated product images. No invented provenance stated as fact. No direct posting to Etsy.

Constraints
Artifact page, sandboxed, no outside network. Photos are not stored in db (size limit); only listing text is saved.

Approaches
A. Single artifact page using sample, downloads, db, user capabilities. Picked: runs on phone, uses Claude vision, nothing to host.
B. Static site in repo calling an image AI API. Rejected: needs API keys and hosting.
C. Manual prompt template only. Rejected: no photo prep, no library.

Left to builder
Visual style, exact prompt wording, photo filter values.
