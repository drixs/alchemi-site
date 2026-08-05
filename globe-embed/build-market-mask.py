#!/usr/bin/env python3
"""Build the RGB market mask used by the homepage globe prototype."""

from pathlib import Path
import subprocess
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "assets" / "world-map-light.svg"
MASK_SVG = ROOT / "assets" / "market-mask.svg"
MASK_PNG = ROOT / "assets" / "market-mask-4k.png"
BASE_PNG = ROOT / "assets" / "map-texture-4k.png"

TARGETS = {
    "ph": "#ff0000",  # Philippines: red channel
    "zm": "#00ff00",  # Zambia: green channel
    "jo": "#0000ff",  # Jordan/DRC: blue channel
    "cd": "#0000ff",
}


def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def paint_shape(element: ET.Element, color: str) -> None:
    for node in element.iter():
        if local_name(node.tag) in {"path", "rect", "polygon", "circle", "ellipse"}:
            node.set("fill", color)
            node.set("fill-opacity", "1")
            node.set("stroke", "none")
            node.attrib.pop("opacity", None)


def rasterize(source: Path, destination: Path, background: str) -> None:
    """Rasterize with the centered geometry shared by the WebGL textures."""
    subprocess.run(
        [
            "magick",
            str(source),
            "-background",
            background,
            "-alpha",
            "remove",
            "-alpha",
            "off",
            # Match the original browser render: keep the 1548:816 SVG
            # aspect ratio and center it inside a 2:1 texture canvas.
            "-resize",
            "4096x2048",
            "-gravity",
            "center",
            "-extent",
            "4096x2048",
            "-depth",
            "8",
            f"PNG24:{destination}",
        ],
        check=True,
    )


def main() -> None:
    ET.register_namespace("", "http://www.w3.org/2000/svg")
    tree = ET.parse(SOURCE)
    root = tree.getroot()

    paint_shape(root, "#000000")
    by_id = {node.get("id"): node for node in root.iter() if node.get("id")}

    missing = sorted(set(TARGETS) - set(by_id))
    if missing:
        raise SystemExit(f"Missing country IDs in source SVG: {', '.join(missing)}")

    for country_id, color in TARGETS.items():
        paint_shape(by_id[country_id], color)

    tree.write(MASK_SVG, encoding="utf-8", xml_declaration=True)
    rasterize(SOURCE, BASE_PNG, "#F5F7F9")
    rasterize(MASK_SVG, MASK_PNG, "black")
    print(BASE_PNG)
    print(MASK_PNG)


if __name__ == "__main__":
    main()
