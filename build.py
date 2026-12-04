#!/usr/bin/env python3
"""Inline src/ into index.html (GitHub Pages) and ../ba-roadmap.html (Claude artifact body)."""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
CONTENT = ["p1", "p2", "p3", "p4", "p5", "p6", "interview"]

def js(p):
    return re.sub(r"</(script)", r"<\\/\1", p.read_text(encoding="utf-8"), flags=re.I)

css = (SRC / "styles.css").read_text(encoding="utf-8")
scripts = "\n".join(f"<script>\n{js(SRC / 'content' / (n + '.js'))}\n</script>" for n in CONTENT)
scripts += f"\n<script>\n{js(SRC / 'app.js')}\n</script>"

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">')

SHELL = """<header class="top"><div class="wrap topin">
  <a class="brand" href="#home"><i></i>Analyst Ascent</a>
  <nav class="tabs" id="tabs" aria-label="Sections">
    <a href="#home">Map</a><a href="#today">Today</a>
    <a href="#review">Review<span class="badge" id="revbadge" hidden></span></a>
    <a href="#interview">Interview</a><a href="#advanced">Advanced</a>
  </nav>
  <div class="xpchip" id="xpchip"></div>
  <button class="btn ghost sm" id="gear" aria-label="Settings">Settings</button>
</div></header>
<main class="wrap" id="app"></main>"""

TITLE = "<title>Analyst Ascent</title>"
DESC = '<meta name="description" content="A 30-day senior business analyst programme with scenarios, mastery gates, spaced review, an AI tutor and voice mock interviews.">'

site = f"""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
{TITLE}
{DESC}
{FONTS}
<style>
[hidden]{{display:none!important}}
{css}
</style>
</head>
<body>
{SHELL}
{scripts}
</body>
</html>
"""
(ROOT / "index.html").write_text(site, encoding="utf-8")

artifact = f"""{TITLE}
<meta name="claude:viewport-fit-sides" content="cover">
{FONTS}
<style>
[hidden]{{display:none!important}}
{css}
</style>
{SHELL}
{scripts}
"""
(ROOT.parent / "ba-roadmap.html").write_text(artifact, encoding="utf-8")
print("index.html", len(site), "bytes; ba-roadmap.html", len(artifact), "bytes")
