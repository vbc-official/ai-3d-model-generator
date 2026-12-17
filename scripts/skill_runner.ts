import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
