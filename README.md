# not-faizyab.github.io

My portfolio: maths, software, teaching, manuscripts and security. It lives at <https://not-faizyab.github.io/>.

The site is plain HTML and CSS. It has no framework, no JavaScript, no cookies and no tracking, and it loads nothing
from other sites.

## Change something

All of the text is in [`tools/content.mjs`](tools/content.mjs). Edit it there, then write the pages again. You need
[Node.js](https://nodejs.org) and nothing else.

```bash
node tools/build.mjs    # writes index.html, work/*.html, 404.html and sitemap.xml
node tools/serve.mjs    # shows the site at http://localhost:8000
```

Do not edit `index.html` or the pages in `work/` by hand, because the next build replaces them.

| Where | What |
| :--- | :--- |
| `tools/content.mjs` | every word, link and picture on the site |
| `tools/build.mjs` | the structure of the pages |
| `css/site.css` | the look, by day and by night |
| `tools/art.mjs` | draws the pictures in `art/` from the data in `tools/data/` |
| `tools/glass.py` | lets GlassMax colour the stained-glass window |
| `tools/loom.mjs` | the threads behind my name |
| `tools/letters.py` | the outlines of the big words, only needed for a new big word |
| `tools/card.mjs` | takes the picture that appears when somebody shares the site |

## The pictures

The threads behind my name are a real sorting network with 34 inputs, from
[sorting-network-records](https://github.com/Not-Faizyab/sorting-network-records). The build stops with an error if they
do not come out in order. The other pictures of the maths section are drawn from the numbers of the results as well.
The sources of the photographs are in [`img/SOURCES.md`](img/SOURCES.md).

## Licences

The code is under the [MIT licence](LICENSE). The photographs belong to their libraries and have
[their own terms](img/SOURCES.md). The typefaces Commissioner and Noto Nastaliq Urdu are under the SIL Open Font
License, and their licence files are in `fonts/`.
