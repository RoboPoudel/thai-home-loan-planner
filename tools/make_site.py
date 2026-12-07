"""Build site/index.html (GitHub Pages, PWA, Android and Windows apps) from app/index.html.

Adds the web-app manifest, icons and the offline service worker. Run from the repo root:
    python3 tools/make_site.py
"""
import os, pathlib, re, shutil

root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "app" / "index.html").read_text(encoding="utf-8")

version = os.environ.get("VERSION_NAME", "web")
store = os.environ.get("STORE", "")  # "play" for the Google Play build: no self-updates, no APK/exe downloads
head = f"""<script>window.APP_VERSION={version!r};window.APP_STORE={store!r};</script>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#2E5BE6">
<link rel="icon" type="image/png" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Home Loan Planner">
"""
sw = """<script>
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/androidplatform\\.net$/.test(location.hostname)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
</script>
"""
# fonts ship with the site and the apps (offline, no Google request): swap the Google Fonts link for local files
fonts_dir = root / "site" / "fonts"
fonts_dir.mkdir(exist_ok=True)
for f in (root / "assets" / "fonts").iterdir():
    shutil.copy(f, fonts_dir / f.name)
LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
THAI = "U+0E01-0E5B,U+200C-200D,U+25CC"
faces = ['@font-face{font-family:"Sora";font-weight:%d;font-display:swap;src:url(fonts/sora-latin-%d-normal.woff2) format("woff2")}' % (w, w) for w in (600, 700)]
for w in (400, 500, 600):
    faces.append('@font-face{font-family:"IBM Plex Sans Thai";font-weight:%d;font-display:swap;src:url(fonts/ibm-plex-sans-thai-thai-%d-normal.woff2) format("woff2");unicode-range:%s}' % (w, w, THAI))
    faces.append('@font-face{font-family:"IBM Plex Sans Thai";font-weight:%d;font-display:swap;src:url(fonts/ibm-plex-sans-thai-latin-%d-normal.woff2) format("woff2");unicode-range:%s}' % (w, w, LATIN))
src = re.sub(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\s*<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\s*<link href="https://fonts\.googleapis\.com/[^"]*"[^>]*>',
             "<style>" + "".join(faces) + "</style>", src, count=1)
out = src.replace("</head>", head + "</head>", 1).replace("</body>", sw + "</body>", 1)
out = out.replace("</footer>", '</footer>\n<footer style="padding-top:0"><a href="Mortgage_Planner.xlsx" download>⬇ Excel planner (Mortgage_Planner.xlsx)</a> · <a href="https://github.com/RoboPoudel/thai-home-loan-planner">GitHub</a> · <a href="https://robopoudel.github.io/thai-home-loan-planner/privacy.html">Privacy</a></footer>', 1)
(root / "site" / "index.html").write_text(out, encoding="utf-8")
print("site/index.html written,", len(out), "bytes")
import make_download  # noqa: E402  (tools/ is on the path when run as a script)
make_download.build()
