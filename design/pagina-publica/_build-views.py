#!/usr/bin/env python3
"""Generate the fixed-width tablet and mobile artboards from 07-paleta-ajustada.html.

07-paleta-ajustada.html is the single source. The generated files force the tablet or
mobile layout regardless of the window width, so they look right both in the
design canvas and when opened full screen. Run after every change to 04:

    python3 design/pagina-publica/_build-views.py
"""
from pathlib import Path

HERE = Path(__file__).parent
SRC = (HERE / "07-paleta-ajustada.html").read_text(encoding="utf-8")

TABLET_MQ = "@media (max-width: 1024px) {"
MOBILE_MQ = "@media (max-width: 640px) {"
JS_MQ = "matchMedia('(max-width: 1024px)').matches"


def frame_css(width: int, h1: int, h2: int) -> str:
    # Sizes that use vw in 04 would follow the real window; pin them to the view width.
    return f"""
  /* Vista fija de {width} px generada por _build-views.py */
  html {{ background: #E9E1E5; }}
  body {{ max-width: {width}px; margin: 0 auto; box-shadow: 0 0 0 1px #D9C7CF; min-height: 100vh; }}
  .dock {{ max-width: {width}px; margin: 0 auto; }}
  h2 {{ font-size: {h2}px; }}
  .hero h1 {{ font-size: {h1}px; }}
</style>"""


def build(name: str, width: int, mobile: bool, h1: int, h2: int) -> None:
    out = SRC
    for needle in (TABLET_MQ, MOBILE_MQ, JS_MQ):
        assert out.count(needle) == 1, f"expected exactly one {needle!r} in 07-paleta-ajustada.html"
    out = out.replace(TABLET_MQ, "@media all {")
    out = out.replace(MOBILE_MQ, "@media all {" if mobile else "@media not all {")
    out = out.replace(JS_MQ, "true")
    out = out.replace("</style>", frame_css(width, h1, h2), 1)
    (HERE / name).write_text(out, encoding="utf-8")
    print(f"wrote {name} ({width}px)")


build("05-mezcla-tablet.html", 834, mobile=False, h1=46, h2=38)
build("06-mezcla-movil.html", 390, mobile=True, h1=38, h2=30)
