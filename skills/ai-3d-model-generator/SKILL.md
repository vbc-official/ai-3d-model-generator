---
name: ai-3d-model-generator
description: "Craft multi-view image-to-3D and text-to-3D prompts, topology specs, and PBR material briefs. Xây dựng đặc tả tạo mô hình 3D đa góc nhìn, cấu trúc lưới và vật liệu PBR chuẩn."
metadata:
  title: "AI 3D Model Generator"
  group: "Global Bilingual"
  target_users: "3D Artists, Game Devs, Product Designers / Thiết kế 3D, Lập trình game"
  menu_categories: ["Design", "Development"]
  version: "1.0.0"
---

# AI 3D Model Generator

Bridge concept art and production-ready 3D assets by generating orthographic multi-view reference prompts, topology budgets, PBR texture specifications, and export checklists for AI 3D tools (Meshy, Tripo, Rodin, Hunyuan3D) and Blender/Unreal/Unity pipelines.
Kết nối ý tưởng với mô hình 3D thực tế bằng cách chuẩn hóa prompt đa góc nhìn (orthographic), ngân sách đa giác (poly-budget), bộ map vật liệu PBR và quy trình kiểm tra xuất file (GLB/FBX/USDZ).

**Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When a game developer or product designer wants to generate a 3D asset using text-to-3D or image-to-3D AI tools.
- Khi lập trình viên game hoặc nhà thiết kế sản phẩm muốn tạo mô hình 3D từ mô tả chữ hoặc ảnh tham chiếu (Meshy, Tripo, Rodin).
- When an AI-generated 3D mesh comes out melted, asymmetric, or missing back-view details because the input prompt lacked orthographic discipline.
- Khi mô hình 3D tạo ra bị méo mặt sau, lệch tỷ lệ hoặc dính nền do thiếu ảnh chuẩn đa góc nhìn.
- When preparing a technical handoff brief with polycount limits, quad topology rules, and PBR texture maps.
- Khi cần bảng đặc tả kỹ thuật cho họa sĩ 3D hoặc lập trình viên trước khi đưa mô hình vào Three.js, Unity, Unreal hoặc máy in 3D.
- **Example Triggers / Ví dụ yêu cầu:**
  - *"Write an image-to-3D multi-view prompt and PBR spec for a stylized arcane lantern in Three.js."*
  - *"Tạo bộ prompt đa góc nhìn và thông số vật liệu PBR cho ghế gỗ sồi xuất file GLB/USDZ."*
  - *"Give me a Blender cleanup and poly-budget checklist before exporting my AI 3D asset."*

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Required / Bắt buộc | Smart Default / Mặc định thông minh |
| --- | --- | --- |
| Asset description / Mô tả vật thể 3D | Yes / Có | Single isolated hero prop or character |
| Target engine or use / Mục đích sử dụng | No / Không | Real-time Game Asset (`GLB/FBX`) |
| Visual style / Phong cách | No / Không | Stylized PBR or Clean Hard-Surface |
| Polycount tier / Mức độ chi tiết lưới | No / Không | Game-ready Mid-poly (`5k - 15k tris`) |
| Rigging / Animation need | No / Không | Static Prop (or A-pose if character) |

- If the user gives a short prompt (e.g., "a sci-fi treasure chest"), immediately produce the full 3D generation brief with smart defaults.
- Nếu người dùng chỉ mô tả ngắn gọn vật thể, lập tức xuất bản đặc tả 3D hoàn chỉnh kèm giả định mặc định rõ ràng.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Isolate the Subject for Image-to-3D (Chuẩn hóa ảnh tham chiếu đơn thể):**
   - Instruct the reference image prompt to render a **single isolated object**, centered, on a **solid neutral gray (`#808080`) or pure white background**, with **flat even studio lighting** (no harsh cast shadows, no fog, no environment props).
   - Avoid perspective distortion (`orthographic` or `long focal length 85mm`) so depth estimation in image-to-3D models stays accurate.
   - Tuyệt đối không dùng ảnh có nền phức tạp, ánh sáng gắt hoặc nhiều vật thể chồng chéo vì AI dựng khối sẽ gộp nhầm nền vào lưới 3D.
2. **Author Multi-View Orthographic Prompts (Tạo bộ prompt đa góc nhìn):**
   - Provide **Front, Side, Back, and 3/4 Hero** view descriptors (or a 2x2 orthographic turnaround grid) so the back of the object is never hallucinated randomly.
   - For characters or creatures, enforce a symmetrical **T-pose or A-pose** with clear separation between arms, torso, and legs.
3. **Define Topology & Poly-Budget Targets (Chốt cấu trúc lưới & Poly-budget):**
   - **Mobile / WebXR (Three.js):** `1,500 - 5,000 tris`, 1 material slot, `1024x1024` textures, Draco compression.
   - **PC / Console Game Prop:** `5,000 - 20,000 tris`, quad-dominant retopology for deformation/subdivision, clean UV islands with `>= 4 px` padding.
   - **3D Printing (STL/OBJ):** Watertight manifold mesh, zero non-manifold edges, minimum wall thickness `>= 1.5 mm`.
4. **Specify PBR Texture Maps (Đặc tả bộ vật liệu PBR chuẩn):**
   - List required maps: **Albedo/Base Color** (no baked lighting/shadows), **Roughness** (matte vs. glossy contrast), **Metallic** (binary `0` or `1` for non-metals vs. pure metals), **Normal** (OpenGL/DirectX noted), and optional **AO / Emissive**.
   - Remind the user to strip baked directional shadows out of AI-generated Albedo maps so dynamic engine lighting looks natural.
5. **Run Export & Cleanup Checklist (Kiểm tra xuất file & hậu kỳ Blender):**
   - Verify scale (`1 unit = 1 meter`), pivot point at bottom-center `(0, 0, 0)` for props, applied transforms (`Ctrl+A`), and target format (`GLB` for Web/Three.js, `FBX` for Unity/Unreal, `USDZ` for Apple AR, `STL` for 3D print).
   - Check face normals (`Face Orientation` outward) and merge duplicate vertices (`Merge by Distance`) before final export.
   - **Common AI 3D Generation Pitfalls (Lỗi thường gặp khi tạo 3D bằng AI):**
     - Feeding a dramatic 3/4 photo with heavy floor shadows, causing the 3D generator to extrude a black blob under the object.
     - Leaving thin floating parts (like antennas or straps) disconnected without overlapping geometry, breaking 3D prints or physics colliders.
     - Exporting raw `200k+ tris` triangle soup directly into a Three.js or mobile game scene without decimation or quad retopology.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

- **1. Asset Technical Spec:** Target platform, poly-budget (`tris`), scale/pivot, and export format.
- **2. Clean Image-to-3D Reference Prompt:** Isolated single-object prompt + multi-view orthographic sheet prompt.
- **3. Direct Text-to-3D Prompt:** Concise geometry-and-material-focused prompt for Meshy/Tripo/Rodin.
- **4. PBR Material Breakdown:** Part-by-part Albedo, Roughness, Metallic, and Normal map values.
- **5. Post-Generation Cleanup Checklist:** Retopology, UV check, pivot alignment, and engine import checks.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Reference prompt enforces isolated object, neutral solid background, and even shadowless lighting.
- [ ] Polycount budget and texture resolution match the target platform (Web/Mobile vs. PC/Print).
- [ ] PBR material table separates Albedo (color only) from Metallic (`0` or `1`) and Roughness values.
- [ ] Export format (`GLB`, `FBX`, `USDZ`, or `STL`) and pivot origin `(0, 0, 0)` are explicitly specified.
- [ ] Includes Blender/DCC cleanup checks (applied transforms, outward normals, manifold check).
- [ ] Reference templates checked in [references/templates.md](./references/templates.md).

### Target Format & Poly-Budget Guide (Bảng tham chiếu định dạng & lưới)
- **Web / Three.js / WebAR:** `.glb` (Draco + KTX2/WebP textures), `1.5k - 8k tris`, file size `< 5 MB`.
- **Apple AR Quick Look:** `.usdz` (converted from `.glb` via Reality Converter or Blender), `5k - 15k tris`, real-world meters.
- **Unity / Unreal Engine:** `.fbx` (Y-up/Z-up matched to engine) + separate `2048x2048` PBR PNG maps, `5k - 25k tris`.
- **3D Printing (FDM / Resin):** `.stl` or `.obj`, watertight manifold mesh, `>= 1.5 mm` wall thickness, no textures required.

### Blender Post-Generation Cleanup Steps (Quy trình làm sạch lưới trong Blender)
- **Step 1 - Import & Center:** Import the AI-generated `.glb`/`.obj`, set `Origin to Geometry` or place pivot at bottom-center `(0, 0, 0)`, then apply scale (`Ctrl + A -> All Transforms`).
- **Step 2 - Decimate / Retopo:** If mesh exceeds budget (e.g., `150k tris`), use `QuadriFlow` or `Decimate` modifier to reach target `5k-15k tris` while preserving silhouette edges.
- **Step 3 - Fix Normals & Doubles:** Enter Edit Mode (`Tab`), select all (`A`), run `Mesh -> Clean Up -> Merge by Distance`, then `Shift + N` to recalculate normals outward.
- **Step 4 - Texture & Export:** Verify `Base Color` has no harsh baked shadows, pack textures if exporting `.glb`, and test in a neutral HDRI viewer (e.g., `gltf-viewer` or Three.js editor) before shipping.
- **Step 5 - Collider & LOD Note:** For game engines, generate a simplified convex hull collider instead of using the raw visual mesh for physics.
- **Step 6 - Glass & Emissive Materials:** Separate transparent glass and glowing emissive parts into distinct material slots so Three.js or Unity shaders can render transmission and bloom cleanly.
- **Step 7 - Symmetric Mirroring:** For symmetric props (swords, chairs, helmets), mirror one clean half across the X-axis in Blender to cut UV space in half and double texel density.
- **Step 8 - Naming & Hierarchy:** Name meshes clearly (`SM_PropName_01`, `M_PropName_Mat`) and remove stray cameras, lights, or empty empties before exporting.
