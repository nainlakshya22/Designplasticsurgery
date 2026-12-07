"""
Procedural Classical 3D Marble Bust & Body Contour GLB Generator (V2 Seamless Anatomy)
Fixes neck-chin continuity and creates smooth classical museum proportions.
Outputs:
  - public/models/marble-bust.glb
  - public/models/body-contour.glb
"""

import json
import math
import os
import struct


def clamp(v: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, v))


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * clamp(t, 0.0, 1.0)


def gaussian(x: float, mu: float, sigma: float) -> float:
    d = (x - mu) / sigma
    return math.exp(-0.5 * d * d)


def gaussian2d(x: float, y: float, mx: float, my: float, sx: float, sy: float) -> float:
    dx = (x - mx) / sx
    dy = (y - my) / sy
    return math.exp(-0.5 * (dx * dx + dy * dy))


def ang_diff(a: float, b: float) -> float:
    return (a - b + math.pi) % (2.0 * math.pi) - math.pi


def bust_point(u: float, v: float) -> tuple[float, float, float]:
    """
    Continuous parametric classical female bust from pedestal (v=0) to crown (v=1).
    No pinched singularities between pedestal, torso, neck, and cranium.
    """
    theta = (u - 0.5) * 2.0 * math.pi
    sin_t = math.sin(theta)
    cos_t = math.cos(theta)
    abs_t = abs(theta)

    y = -1.38 + v * 2.76  # -1.38 .. +1.38

    if y < -1.02:
        # Clean circular museum plinth
        t = (y + 1.38) / 0.36
        if t < 0.25:
            r = lerp(0.52, 0.48, smoothstep(0.0, 0.25, t))
        elif t < 0.65:
            r = lerp(0.48, 0.26, smoothstep(0.25, 0.65, t))
        else:
            r = lerp(0.26, 0.42, smoothstep(0.65, 1.0, t))
        rx = r
        rz = r * 0.92
        z_offset = -0.02

    elif y < -0.30:
        # Upper torso & classical curved bust shoulders
        s = (y + 1.02) / 0.72  # 0 .. 1
        base_rx = lerp(0.42, 0.78, smoothstep(0.0, 0.52, s))
        rx = lerp(base_rx, 0.205, smoothstep(0.58, 1.0, s))

        base_rz = lerp(0.38, 0.34, smoothstep(0.0, 0.55, s))
        rz = lerp(base_rz, 0.205, smoothstep(0.62, 1.0, s))

        # Sculpted bust & clavicle contours
        chest = gaussian(s, 0.38, 0.18) * gaussian(abs_t, 0.42, 0.45)
        sternum = gaussian(s, 0.44, 0.20) * gaussian(theta, 0.0, 0.16)
        clavicle = gaussian(s, 0.72 - 0.04 * abs(sin_t), 0.05) * smoothstep(0.14, 0.40, abs_t) * (1.0 - smoothstep(0.95, 1.35, abs_t))
        rz += 0.08 * chest - 0.028 * sternum + 0.022 * clavicle

        deltoid = gaussian(s, 0.52, 0.15) * gaussian(abs_t, math.pi * 0.5, 0.35)
        rx += 0.04 * deltoid
        z_offset = lerp(-0.02, 0.015, smoothstep(0.5, 1.0, s))

    elif y < 0.04:
        # Smooth anatomical neck column
        s = (y + 0.30) / 0.34  # 0 .. 1
        waist_neck = 1.0 - 0.08 * math.sin(s * math.pi)
        rx = 0.205 * waist_neck
        rz = 0.205 * waist_neck
        z_offset = lerp(0.015, 0.06, smoothstep(0.0, 1.0, s))

        # Subtle submental / jaw blend at top of neck (s -> 1)
        jaw_t = smoothstep(0.68, 1.0, s)
        rx = lerp(rx, 0.255, jaw_t)
        rz = lerp(rz, 0.275, jaw_t)
        z_offset += 0.035 * jaw_t * gaussian(theta, 0.0, 0.75)

    else:
        # Head & Cranium (y = 0.04 .. 1.38) — seamless from neck radii (0.255, 0.275)!
        s = (y - 0.04) / 1.34  # 0 .. 1

        # Smooth ovoid envelope anchored at neck width at s=0
        cranial_x = 0.255 + 0.13 * math.sin(clamp(s, 0.0, 1.0) * math.pi * 0.92)
        cranial_z = 0.275 + 0.17 * math.sin(clamp(s, 0.0, 1.0) * math.pi * 0.90)

        # Taper cleanly ONLY at top of skull (s > 0.78)
        crown_taper = 1.0 - smoothstep(0.76, 1.0, s)
        crown_curve = math.sqrt(max(0.0, crown_taper)) if s > 0.76 else 1.0

        rx = cranial_x * (0.22 + 0.78 * crown_curve) if s > 0.76 else cranial_x
        rz = cranial_z * (0.22 + 0.78 * crown_curve) if s > 0.76 else cranial_z
        if s > 0.96:
            cap = 1.0 - smoothstep(0.96, 1.0, s)
            rx *= cap
            rz *= cap

        z_offset = lerp(0.06, 0.02, smoothstep(0.35, 0.95, s))

        # Chin & Jawline
        chin = gaussian2d(theta, s, 0.0, 0.12, 0.28, 0.085)
        jaw = gaussian(s, 0.18, 0.08) * gaussian(abs_t, 0.75, 0.35)
        rz += 0.075 * chin
        rx += 0.03 * jaw

        # Cheekbones
        cheek = gaussian2d(abs_t, s, 0.60, 0.42, 0.28, 0.095)
        rz += 0.036 * cheek
        rx += 0.018 * cheek

        # Nose bridge & tip
        nose_bridge = gaussian(theta, 0.0, 0.11) * smoothstep(0.34, 0.44, s) * (1.0 - smoothstep(0.58, 0.68, s))
        nose_tip = gaussian2d(theta, s, 0.0, 0.38, 0.09, 0.045)
        rz += 0.082 * nose_bridge + 0.095 * nose_tip

        # Eyes & Brow
        eye_socket = gaussian2d(abs_t, s, 0.34, 0.52, 0.15, 0.055)
        eyelid = gaussian2d(abs_t, s, 0.33, 0.51, 0.10, 0.024)
        brow = gaussian2d(abs_t, s, 0.35, 0.60, 0.18, 0.036)
        rz += -0.034 * eye_socket + 0.020 * eyelid + 0.024 * brow

        # Lips
        upper_lip = gaussian2d(theta, s, 0.0, 0.26, 0.21, 0.022)
        lip_line = gaussian2d(theta, s, 0.0, 0.236, 0.19, 0.010)
        lower_lip = gaussian2d(theta, s, 0.0, 0.212, 0.18, 0.024)
        rz += 0.032 * upper_lip - 0.016 * lip_line + 0.030 * lower_lip

        # Sculpted Classical Hair & Low Chignon
        hair_mask = smoothstep(0.72, 0.95, abs_t) * smoothstep(0.20, 0.45, s) * (1.0 - smoothstep(0.86, 0.98, s))
        crown_hair = smoothstep(0.68, 0.85, s) * (1.0 - smoothstep(0.92, 0.99, s)) * smoothstep(0.20, 0.55, abs_t)
        waves = 0.012 * math.sin(theta * 14.0 + s * 8.0) * (hair_mask + 0.5 * crown_hair)
        hair_vol = 0.05 * (hair_mask + 0.7 * crown_hair) + waves
        chignon = gaussian2d(ang_diff(theta, math.pi), s, 0.0, 0.36, 0.40, 0.13)

        rz += hair_vol * (0.4 + 0.6 * abs(cos_t)) + 0.11 * chignon
        rx += hair_vol * (0.6 + 0.4 * abs(sin_t)) + 0.04 * chignon

    x = rx * sin_t
    z = rz * cos_t + z_offset
    return (x, y, z)


def contour_point(u: float, v: float) -> tuple[float, float, float]:
    theta = (u - 0.5) * 2.0 * math.pi
    sin_t = math.sin(theta)
    cos_t = math.cos(theta)
    abs_t = abs(theta)

    y = -1.35 + v * 2.70
    s = v

    if s < 0.06:
        cap = smoothstep(0.0, 0.06, s)
        rx = 0.36 * cap
        rz = 0.24 * cap
    elif s > 0.94:
        cap = 1.0 - smoothstep(0.94, 1.0, s)
        rx = 0.17 * cap
        rz = 0.17 * cap
    else:
        hip = gaussian(s, 0.26, 0.14)
        waist = gaussian(s, 0.49, 0.11)
        bust = gaussian(s, 0.72, 0.12)
        shoulder = gaussian(s, 0.84, 0.08)
        neck = smoothstep(0.86, 0.94, s)

        rx = 0.34 + 0.16 * hip - 0.14 * waist + 0.08 * bust + 0.18 * shoulder
        rz = 0.22 + 0.06 * hip - 0.06 * waist + 0.05 * bust
        rx = lerp(rx, 0.17, neck)
        rz = lerp(rz, 0.17, neck)

        posterior = gaussian(s, 0.25, 0.12) * gaussian(abs_t, math.pi, 0.75)
        anterior_waist = gaussian(s, 0.50, 0.14) * gaussian(theta, 0.0, 0.65)
        anterior_bust = gaussian(s, 0.71, 0.10) * gaussian(abs_t, 0.42, 0.40)

        rz += 0.115 * posterior - 0.035 * anterior_waist + 0.075 * anterior_bust

    return (rx * sin_t, y, rz * cos_t)


def build_grid_mesh(point_fn, n_u: int, n_v: int):
    positions: list[float] = []
    normals: list[float] = []
    uvs: list[float] = []
    indices: list[int] = []

    grid = [[point_fn(i / n_u, j / n_v) for i in range(n_u + 1)] for j in range(n_v + 1)]

    def sub(a, b):
        return (a[0] - b[0], a[1] - b[1], a[2] - b[2])

    def cross(a, b):
        return (
            a[1] * b[2] - a[2] * b[1],
            a[2] * b[0] - a[0] * b[2],
            a[0] * b[1] - a[1] * b[0],
        )

    def norm(a):
        l = math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
        return (0.0, 1.0, 0.0) if l < 1e-8 else (a[0] / l, a[1] / l, a[2] / l)

    min_p = [1e9, 1e9, 1e9]
    max_p = [-1e9, -1e9, -1e9]

    for j in range(n_v + 1):
        v = j / n_v
        for i in range(n_u + 1):
            u = i / n_u
            p = grid[j][i]
            positions.extend(p)
            uvs.extend((u, v))
            for k in range(3):
                min_p[k] = min(min_p[k], p[k])
                max_p[k] = max(max_p[k], p[k])

            du = sub(grid[j][(i + 1) % n_u], grid[j][(i - 1) % n_u])
            dv = sub(grid[min(n_v, j + 1)][i], grid[max(0, j - 1)][i])
            normals.extend(norm(cross(dv, du)))

    for j in range(n_v):
        for i in range(n_u):
            a = j * (n_u + 1) + i
            b = a + 1
            c = (j + 1) * (n_u + 1) + i
            d = c + 1
            indices.extend((a, b, d, a, d, c))

    return positions, normals, uvs, indices, min_p, max_p


def write_glb(path: str, name: str, positions, normals, uvs, indices, min_p, max_p):
    def pad4(b: bytes) -> bytes:
        rem = len(b) % 4
        return b if rem == 0 else b + b"\x00" * (4 - rem)

    pos_bytes = struct.pack(f"<{len(positions)}f", *positions)
    norm_bytes = struct.pack(f"<{len(normals)}f", *normals)
    uv_bytes = struct.pack(f"<{len(uvs)}f", *uvs)
    idx_bytes = struct.pack(f"<{len(indices)}I", *indices)

    pos_offset = 0
    norm_offset = len(pad4(pos_bytes))
    uv_offset = norm_offset + len(pad4(norm_bytes))
    idx_offset = uv_offset + len(pad4(uv_bytes))
    bin_chunk = pad4(pos_bytes) + pad4(norm_bytes) + pad4(uv_bytes) + pad4(idx_bytes)

    vert_count = len(positions) // 3
    idx_count = len(indices)

    gltf = {
        "asset": {"version": "2.0", "generator": "LAKSHYA Design Plastic Surgery V2"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0, "name": name}],
        "meshes": [{
            "name": name,
            "primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2}, "indices": 3, "material": 0}],
        }],
        "materials": [{
            "name": "CarraraSilverMarble",
            "pbrMetallicRoughness": {"baseColorFactor": [0.94, 0.95, 0.98, 1.0], "metallicFactor": 0.04, "roughnessFactor": 0.25},
        }],
        "buffers": [{"byteLength": len(bin_chunk)}],
        "bufferViews": [
            {"buffer": 0, "byteOffset": pos_offset, "byteLength": len(pos_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": norm_offset, "byteLength": len(norm_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": uv_offset, "byteLength": len(uv_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": idx_offset, "byteLength": len(idx_bytes), "target": 34963},
        ],
        "accessors": [
            {"bufferView": 0, "componentType": 5126, "count": vert_count, "type": "VEC3", "min": min_p, "max": max_p},
            {"bufferView": 1, "componentType": 5126, "count": vert_count, "type": "VEC3"},
            {"bufferView": 2, "componentType": 5126, "count": vert_count, "type": "VEC2"},
            {"bufferView": 3, "componentType": 5125, "count": idx_count, "type": "SCALAR"},
        ],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "

    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_chunk)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, total_len))
        f.write(struct.pack("<II", len(json_bytes), 0x4E4F534A))
        f.write(json_bytes)
        f.write(struct.pack("<II", len(bin_chunk), 0x004E4942))
        f.write(bin_chunk)
    print(f"Generated {path}: {vert_count} verts, {idx_count // 3} tris")


if __name__ == "__main__":
    p1, n1, uv1, i1, mn1, mx1 = build_grid_mesh(bust_point, n_u=144, n_v=160)
    write_glb("public/models/marble-bust.glb", "VelourineMarbleBustV2", p1, n1, uv1, i1, mn1, mx1)

    p2, n2, uv2, i2, mn2, mx2 = build_grid_mesh(contour_point, n_u=112, n_v=128)
    write_glb("public/models/body-contour.glb", "BodyContourSculptureV2", p2, n2, uv2, i2, mn2, mx2)
