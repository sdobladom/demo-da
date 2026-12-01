# carousel-media

Custom **carousel** block: scroll-snap slides with sky outline prev/next arrows.

## Authoring (Document Authoring)

Model: `standalone`

One row per slide, two cells:

1. **Media**: an image; or a poster image plus video link(s) (first `.mp4` = muted teaser loop, a YouTube/Vimeo link or second `.mp4` = full video behind the play button); or several images (rendered as a white logo wall).
2. **Content**: either a caption (plain text, `**bold**` names in sky) or a heading, text and stats. A stat is a paragraph starting with a bold number: `**390** Students`.

## Looks

- Captions only: photo gallery, 530px frame, caption right-aligned under the photo, prev/next arrows (no dots) on the caption row.
- Heading/stats: media beside the content when the block is 700px or wider, stacked (media above content) in narrower blocks such as a split column or mobile, large stat numbers with dividers, arrows with an "n of N" counter.

## Supported variations

No variations.
