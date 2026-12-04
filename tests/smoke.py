"""Screen tests: open every tool in every language on a phone and a desktop screen.

Fails if any page throws a JavaScript error, if a screen is wider than the phone,
or if a tool shows nothing. Run after tools/make_site.py:

    pip install playwright && python -m playwright install --with-deps chromium
    python3 tests/smoke.py            # all 8 languages
    python3 tests/smoke.py en th      # only some
"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = (ROOT / "site" / "index.html").as_uri()
LANGS = sys.argv[1:] or ["en", "th", "my", "ne", "hi", "vi", "zh", "ja"]
SIZES = {"phone": (390, 844), "desktop": (1280, 900)}
IGNORE = ("Failed to load resource", "net::ERR", "open.er-api.com", "favicon", "rates.json", "schemes.json")


async def run_one(browser, lang, size):
    page = await browser.new_page(viewport={"width": SIZES[size][0], "height": SIZES[size][1]})
    errors = []
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"console: {m.text}") if m.type == "error" and not any(s in m.text for s in IGNORE) else None)
    await page.goto(PAGE + "#home")
    await page.wait_for_timeout(2500)
    await page.evaluate("for (const d of document.querySelectorAll('dialog[open]')) d.close()")
    if lang != "en":
        await page.select_option("#lang", lang)
        await page.wait_for_timeout(300)
    views = await page.evaluate("[...document.querySelectorAll('nav.tabs a[href^=\"#\"]')].map(a => a.getAttribute('href').slice(1))")
    problems = []
    for v in views:
        await page.evaluate(f"location.hash = '#{v}'")
        await page.wait_for_timeout(120)
        info = await page.evaluate(f"""(() => {{
            const el = document.getElementById('v-{v}');
            if (!el) return {{missing: true}};
            const shown = el.classList.contains('on') || getComputedStyle(el).display !== 'none';
            return {{shown, text: (el.innerText || '').trim().length, wide: document.documentElement.scrollWidth - innerWidth}};
        }})()""")
        if info.get("missing"):
            problems.append(f"{v}: no view element")
            continue
        if not info["shown"]:
            problems.append(f"{v}: not shown")
        if info["text"] < 20:
            problems.append(f"{v}: almost empty ({info['text']} chars)")
        if size == "phone" and info["wide"] > 2:
            problems.append(f"{v}: wider than the screen by {info['wide']}px")
    await page.close()
    return len(views), problems + errors


async def main():
    failed = False
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for lang in LANGS:
            for size in SIZES:
                n, problems = await run_one(browser, lang, size)
                status = "ok" if not problems else f"{len(problems)} problem(s)"
                print(f"{lang:>2} {size:<7} {n} tools: {status}")
                for pr in problems[:15]:
                    print("    -", pr)
                failed = failed or bool(problems)
        await browser.close()
    sys.exit(1 if failed else 0)


asyncio.run(main())
