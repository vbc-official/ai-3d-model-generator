# 3D Model Generator Templates & Examples (EN & VI)

## 1. English Template: Game-Ready Stylized Prop (`GLB` for Web / Unity / Unreal)

### Asset Technical Spec
- **Asset Name:** Arcane Brass Lantern
- **Target Use:** Real-time PC/Web Game Prop (`Three.js` / `Unreal Engine`)
- **Poly-Budget:** `4,500 - 7,500 tris` (retopologized quad-dominant mesh)
- **Textures:** `2048 x 2048` PBR (`1` texture set, `4 px` UV padding)
- **Scale & Pivot:** Height `0.45 m`, Pivot at bottom center `(0, 0, 0)`, `+Y` up (GLB)
- **Export Format:** `.glb` (embedded Draco compression optional)

### Image-to-3D Reference Prompt (Clean Isolated Front/3-Quarter)
```text
Single isolated 3D game asset render of an ornate arcane brass lantern, centered, solid neutral gray background #808080, flat even shadowless studio lighting, orthographic 85mm lens. Hexagonal aged brass frame, thick beveled glass panels, glowing cyan crystal core inside, leather-wrapped top handle. Stylized PBR materials, crisp edges, no floor plane, no cast shadows, no environment props. --ar 1:1
```

### Multi-View Orthographic Sheet Prompt (For Meshy / Rodin Multi-Image Input)
```text
Orthographic 4-view turnaround sheet of an arcane brass lantern: front view, right side view, back view, and top view arranged in a clean 2x2 grid on solid white background #FFFFFF. Flat even lighting, identical scale across all views, clean hard-surface silhouette, no perspective distortion.
```

### Direct Text-to-3D Prompt
```text
Stylized hexagonal arcane brass lantern with thick glass panes, glowing cyan crystal core, and leather handle, clean hard-surface geometry, game-ready PBR textures, symmetrical structure.
```

### PBR Material Breakdown
| Part / Component | Albedo (Base Color) | Metallic | Roughness | Extra Map |
| --- | --- | --- | --- | --- |
| Aged Brass Frame | Warm Bronze `#9C7A3C` | `1.0` | `0.35 - 0.55` | Normal (edge wear) |
| Glass Panels | Pale Tint `#E0F2FE` | `0.0` | `0.08` | Opacity / Transmission |
| Glowing Core | Cyan `#22D3EE` | `0.0` | `0.20` | Emissive (`Strength 2.5`) |
| Leather Handle | Dark Brown `#4A3222` | `0.0` | `0.75` | Normal (grain) |

---

## 2. Mẫu tiếng Việt: Mô hình Sản phẩm / Đạo cụ 3D Chuẩn PBR (WebAR / Game)

### Thông số kỹ thuật mô hình
- **Tên vật thể:** Ghế bành gỗ sồi phong cách Bắc Âu (Nordic Oak Lounge Chair)
- **Mục đích sử dụng:** Trưng bày Web 3D / AR Thương mại điện tử (`GLB` & `USDZ`)
- **Giới hạn lưới (Poly-Budget):** `6,000 - 10,000 tris` (lưới sạch, bo cạnh mượt `bevel`)
- **Bộ Texture PBR:** `2048 x 2048 px` (`1` UV tile gọn gàng, không chồng lấn UV)
- **Tỷ lệ & Tâm (Pivot):** Cao `0.78 m`, Rộng `0.68 m`, đặt tâm `(0, 0, 0)` tại mặt sàn dưới 4 chân ghế

### Prompt tạo ảnh tham chiếu đơn thể (Image-to-3D Input)
```text
Single isolated 3D product render of a Scandinavian oak lounge chair with cream boucle fabric cushions, 3/4 front angle, centered on a solid neutral gray background #808080, flat even softbox studio lighting, no floor shadow, no room background, clean silhouette, realistic PBR wood grain and fabric texture. --ar 1:1
```

### Prompt tạo bảng đa góc nhìn (Multi-View Orthographic)
```text
Orthographic 3-view reference sheet of a minimalist Scandinavian oak lounge chair: straight front view, side profile view, and back view side by side on pure white background #FFFFFF. Even shadowless lighting, accurate proportions, clean wood joints, no perspective distortion.
```

### Bảng thông số vật liệu PBR
| Bộ phận | Albedo (Màu gốc) | Metallic | Roughness | Ghi chú Map |
| --- | --- | --- | --- | --- |
| Khung gỗ sồi | Vàng gỗ tự nhiên `#C69C6D` | `0.0` | `0.55 - 0.65` | Normal (vân gỗ dọc) |
| Đệm vải Boucle | Trắng kem `#F3EFEA` | `0.0` | `0.85 - 0.92` | Normal + AO (độ xốp vải) |
| Ốc vít kim loại | Đen nhám `#2B2B2B` | `1.0` | `0.40` | - |

### Danh sách kiểm tra trước khi xuất file (Blender / Export Checklist)
- [ ] Đã áp dụng toàn bộ Transform (`Ctrl + A -> All Transforms` trong Blender) trước khi xuất `.glb` / `.fbx`.
- [ ] Kiểm tra hướng mặt lưới (`Face Orientation`): toàn bộ mặt ngoài phải hướng ra ngoài (màu xanh).
- [ ] Đóng gói toàn bộ texture vào file `.glb` và kiểm tra dung lượng mục tiêu `< 5 MB` cho WebAR.
