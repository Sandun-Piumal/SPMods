# SPMods website – plain HTML (no build step)

Just upload everything in this folder to GitHub (Settings -> Pages -> main / root). CNAME for spmods.download is included.

## Y-VIBE APK
Put your APK in the `downloads/` folder named `y-vibe.apk` (max 100 MB on GitHub; for bigger files use GitHub Releases and change the link in `y-vibe.html`).
Update the download box in `y-vibe.html` with the version when you release a new APK.

## Add a news post (manual)
1. Copy `news/y-vibe-complete-guide-watching-creating-sharing-videos.html`, rename it, edit title/description/date/text (and the `<title>`, canonical link, og: tags).
2. Copy one `<article class="card news-card">…</article>` block in `news.html` and in `index.html` (keep the newest 3 on the home page), point it to the new file.
3. Add the new URL to `sitemap.xml`.

## Before AdSense
- Replace the Google Play search links for Sinkey Board (search for `play.google.com`) with your real link.
- Check app descriptions match your real apps. After approval add the AdSense script inside `<head>` of every page and an `ads.txt` file.
