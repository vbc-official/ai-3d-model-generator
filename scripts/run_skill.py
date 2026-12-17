#!/usr/bin/env python3
"""Python CLI runner for ai-3d-model-generator."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "slug": "ai-3d-model-generator",
  "title": "AI 3D Model Generator - Craft multi-view image-to-3D and text-to-3D prompts, topology specs, and PBR material briefs | Xây dựng đặc tả tạo mô hình 3D đa góc nhìn, cấu trúc lưới và vật liệu PBR chuẩn",
  "description": "Craft multi-view image-to-3D and text-to-3D prompts, topology specs, and PBR material briefs. Xây dựng đặc tả tạo mô hình 3D đa góc nhìn, cấu trúc lưới và vật liệu PBR chuẩn. Target: 3D Artists, Game Devs, Product Designers / Thiết kế 3D, Lập trình game.",
  "prompts": [
    "When a game developer or product designer wants to generate a 3D asset using text-to-3D or image-to-3D AI tools",
    "Khi lập trình viên game hoặc nhà thiết kế sản phẩm muốn tạo mô hình 3D từ mô tả chữ hoặc ảnh tham chiếu (Meshy, Tripo, Rodin)",
    "When an AI-generated 3D mesh comes out melted, asymmetric, or missing back-view details because the input prompt lacked orthographic discipline"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}

def build_markdown_brief(payload: Dict[str, Any]) -> str:
    """Generate a structured Markdown brief from validated fields."""
    lines = [f"# {SKILL_SPEC['title']}", "", "## Inputs"]
    for f in SKILL_SPEC["requiredFields"]:
        lines.append(f"- **{f}**: {payload.get(f, '<missing>')}")
    lines.append("")
    lines.append("## Suggested Prompts")
    for p in SKILL_SPEC["prompts"]:
        lines.append(f"- {p}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
