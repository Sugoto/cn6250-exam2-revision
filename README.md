# CS 6250 Exam 2 Revision

Quiz site for the Module 7–12 question pools. Every question shows the correct answer and the reasoning. Modules 7 and 8 share one pool. The Exam 1 site (Modules 1–6) is in [`exam1/`](exam1/).

"Select all that apply" questions: pick every option you think is right, then press **Check answer** (or Enter). They are graded all-or-nothing.

The site works offline. Open it once while online and a service worker (`sw.js`) saves both exams, fonts and figures included. After that the same URL loads with no network. The fonts are self-hosted in `fonts/`. After changing any page, script, style, font or image, run `python tools/build_sw.py` to regenerate `sw.js`, so visitors get the new files.

To rebuild `data.js` and `img/` from the PDFs, run `pip install pymupdf && python tools/extract.py <folder-with-pdfs>`. For Exam 1, run `python exam1/tools/extract.py <folder-with-pdfs>`.
