# AI 3D Model Generator

> **EN:** Craft multi-view image-to-3D and text-to-3D prompts, topology specs, and PBR material briefs | **VI:** Xây dựng đặc tả tạo mô hình 3D đa góc nhìn, cấu trúc lưới và vật liệu PBR chuẩn
> **Target Users / Đối tượng:** 3D Artists, Game Devs, Product Designers / Thiết kế 3D, Lập trình game | **Group:** Global Bilingual | **Categories:** `Design, Development`

Craft multi-view image-to-3D and text-to-3D prompts, topology specs, and PBR material briefs. Xây dựng đặc tả tạo mô hình 3D đa góc nhìn, cấu trúc lưới và vật liệu PBR chuẩn.

---

## When to Use / Khi nào sử dụng

- When a game developer or product designer wants to generate a 3D asset using text-to-3D or image-to-3D AI tools.
- Khi lập trình viên game hoặc nhà thiết kế sản phẩm muốn tạo mô hình 3D từ mô tả chữ hoặc ảnh tham chiếu (Meshy, Tripo, Rodin).
- When an AI-generated 3D mesh comes out melted, asymmetric, or missing back-view details because the input prompt lacked orthographic discipline.
- Khi mô hình 3D tạo ra bị méo mặt sau, lệch tỷ lệ hoặc dính nền do thiếu ảnh chuẩn đa góc nhìn.
- When preparing a technical handoff brief with polycount limits, quad topology rules, and PBR texture maps.

## Workflow / Quy trình thực hiện

1. **Isolate the Subject for Image-to-3D (Chuẩn hóa ảnh tham chiếu đơn thể):**
2. **Author Multi-View Orthographic Prompts (Tạo bộ prompt đa góc nhìn):**
3. **Define Topology & Poly-Budget Targets (Chốt cấu trúc lưới & Poly-budget):**
4. **Specify PBR Texture Maps (Đặc tả bộ vật liệu PBR chuẩn):**
5. **Run Export & Cleanup Checklist (Kiểm tra xuất file & hậu kỳ Blender):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-3d-model-generator/SKILL.md](./skills/ai-3d-model-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-3d-model-generator/references/templates.md](./skills/ai-3d-model-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-3d-model-generator.git
```

### Antigravity (Plugin)
Copy `ai-3d-model-generator/` into your plugins directory / Chép thư mục `ai-3d-model-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-3d-model-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-3d-model-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-3d-model-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-3d-model-generator/SKILL.md` and bilingual templates in `skills/ai-3d-model-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When a game developer or product designer wants to generate a 3D asset using text-to-3D or image-to-3D AI tools"*
- *"Khi lập trình viên game hoặc nhà thiết kế sản phẩm muốn tạo mô hình 3D từ mô tả chữ hoặc ảnh tham chiếu (Meshy, Tripo, Rodin)"*
- *"When an AI-generated 3D mesh comes out melted, asymmetric, or missing back-view details because the input prompt lacked orthographic discipline"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
