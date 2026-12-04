"""Assemble app/index.html from the modules in src/.

    src/index.html       page markup, with <!--@css app.css--> and <!--@scripts--> markers
    src/css/app.css      all styles
    src/js/NN-name.js    app code, loaded in the order given by src/scripts.json
    src/i18n/I18Nx/<lang>.json   translations for each layer (one file per language)

Run from the repo root:  python3 tools/build_app.py   (add --check to only verify app/index.html is current)
"""
import json, pathlib, sys

root = pathlib.Path(__file__).resolve().parent.parent
src = root / "src"


def build():
    html = (src / "index.html").read_text(encoding="utf-8")
    css = (src / "css" / "app.css").read_text(encoding="utf-8")
    parts = []
    for item in json.loads((src / "scripts.json").read_text(encoding="utf-8")):
        if item.get("var"):
            d = src / item["file"]
            data = {f.stem: json.loads(f.read_text(encoding="utf-8")) for f in sorted(d.glob("*.json"))}
            body = "window.%s=%s;" % (item["var"], json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c"))
        else:
            body = (src / item["file"]).read_text(encoding="utf-8")
        attr = f' id="{item["id"]}"' if item.get("id") else ""
        parts.append(f"<script{attr}>{body}</script>")
    html = html.replace("<!--@css app.css-->", css, 1).replace("<!--@scripts-->", "\n".join(parts), 1)
    return html


if __name__ == "__main__":
    out = build()
    target = root / "app" / "index.html"
    if "--check" in sys.argv:
        if target.read_text(encoding="utf-8") != out:
            sys.exit("app/index.html is out of date - run: python3 tools/build_app.py")
        print("app/index.html is up to date")
    else:
        target.write_text(out, encoding="utf-8")
        print("app/index.html built,", len(out), "bytes")
