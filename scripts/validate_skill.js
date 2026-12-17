#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
