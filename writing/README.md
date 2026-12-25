# Publishing on 27 Ivory

Keep drafts outside this folder. Every .html file here is treated as published, including dates in the future. This folder is excluded from the deployed site.

1. Create a file here named YYYY-MM-DD-your-slug.html. Use the publication date and a short, unique lowercase slug. Keep the slug when editing so shared links continue working.
2. Start with a plain <h1> title, then write the body in HTML. Use <p> for paragraphs, <h2> for sections and <ol> for steps. Add images to shared/writing/ and use paths starting with /shared/writing/. Use only HTML you trust.
3. Save a still JPEG cover as `shared/writing/your-slug.jpg` (create the folder if needed). For example, `2026-01-01-your-slug.html` uses `your-slug.jpg`. Use a square photo with the subject near the centre, leaving the top left for the heading and bottom third for the fade. The build requires a cover for each article.
4. In the project root run `npm run blog`. This updates the homepage carousel with all articles, /blog/ and /blog/your-slug/. Run `npm run ivory` to preview at http://localhost:4173/ (or set PORT to 4174). Refresh after rebuilding.
5. When ready, include the source, generated blog pages, updated Ivory homepage and any images in the same commit. The existing Vercel setup serves the generated files directly. To unpublish, remove the source file and rebuild.

Formatting placeholders only, never included in the archive:

```html
<h1>[Your article title]</h1>
<p>[Opening paragraph]</p>
<h2>[Optional section]</h2>
<p><a href="https://example.com/">[Link text]</a></p>
<figure>
  <img src="/shared/writing/photo.jpg" alt="[Describe the image]" loading="lazy">
  <figcaption>[Optional caption]</figcaption>
</figure>
```
