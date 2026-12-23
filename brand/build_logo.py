# Copyright Alejandro Martínez Corriá and the Thinkube contributors
# SPDX-License-Identifier: Apache-2.0
"""Export the approved, outlined logo and product lockups. No font dependency."""
import argparse
from copy import deepcopy
from pathlib import Path
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parent
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)


def export(out: Path, color: str) -> None:
    root = ET.parse(HERE / "artwork/master.svg").getroot()
    mark = next(e for e in root if e.get("id") == "mark")
    word = next(e for e in root if e.get("id") == "wordmark")
    out.mkdir(parents=True, exist_ok=True)

    def write(name, label, box, elements):
        svg = ET.Element(f"{{{NS}}}svg", {"viewBox": box, "role": "img"})
        ET.SubElement(svg, f"{{{NS}}}title").text = label
        group = ET.SubElement(svg, f"{{{NS}}}g", {"fill": color, "fill-rule": "evenodd"})
        for element in elements:
            node = deepcopy(element)
            node.attrib.pop("fill", None)
            group.append(node)
        ET.ElementTree(svg).write(out / f"{name}.svg", encoding="unicode")

    write("tk_logo", "thinkube", "116 212 445 310", [mark])
    write("tk_text_logo", "thinkube", "618 245 1422 277", [word])
    write("tk_full_logo", "thinkube", "116 212 1924 310", [mark, word])
    for key, label in (("ai_studio", "AI studio"), ("trainer", "trainer")):
        descriptor = ET.parse(HERE / f"artwork/{key}.svg").getroot()
        descriptor_group = ET.SubElement(ET.Element("temp"), f"{{{NS}}}g", {"transform": "translate(618 550)"})
        descriptor_group.extend(list(descriptor))
        write(f"tk_{key}_logo", f"thinkube {label}", "116 212 1924 520",
              [mark, word, descriptor_group])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--color", default="#102f35")
    parser.add_argument("--out", type=Path, default=HERE.parent / "public/icons")
    args = parser.parse_args()
    export(args.out, args.color)
