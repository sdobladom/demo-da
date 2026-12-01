# cards-stats

Big-number stats (Gotham Bold numbers in the IE palette). Fork of **cards**.

## Authoring (Document Authoring)

One row per stat, one cell per row:

1. optional eyebrow paragraph (e.g. ranking source)
2. optional bold title paragraph (`**International Students**`)
3. the value in its own paragraph (`95%`, `+2,000`, `#1`) - detected automatically
4. the label paragraph(s)

## Layouts

Picked automatically from the content, or forced with a variant (`Cards Stats (dense)`):

- `single` - one stat: huge number, muted label, left aligned
- `grid` - 2-5 stats: up to three per row, centred; on `dark-blue` sections numbers and labels cycle sky-pale / green / peach / rose. With 5+ stats the first two pair up as a chart legend (sky numbers, white labels with dot / dash markers, left aligned), then green, then sky-pale
- `dense` - 6+ stats: compact numbers over a sky rule, 1-5 columns; in a `.section.split` column two columns filled top to bottom
- `ranked` - stats with eyebrow/title: label bottom-left, number bottom-right over a sky rule, 2 columns

Numbers scale to the card width (container queries), so the block works full width, in `.section.split` columns and on mobile. Works on white and `dark-blue` sections.
