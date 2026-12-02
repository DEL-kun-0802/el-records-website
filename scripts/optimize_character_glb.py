#!/usr/bin/env python3
"""Keep only the character animations used by the EL Records throne scene.

The upstream generator exports its complete 261-clip library. The website needs
only seated idle, wave, and a standing idle fallback, so unused animation
accessors are pruned while preserving the skinned mesh, materials, textures,
and selected animation tracks.
"""
import json
import struct
import sys
from pathlib import Path

KEEP_ANIMATIONS = {"Idle", "Wave", "Sit idle (chair)"}


def optimize(source: Path, destination: Path) -> None:
    raw = source.read_bytes()
    if raw[:4] != b"glTF":
        raise ValueError(f"Not a GLB file: {source}")

    offset = 12
    document = binary = None
    while offset < len(raw):
        length, chunk_type = struct.unpack_from("<II", raw, offset)
        offset += 8
        chunk = raw[offset:offset + length]
        offset += length
        if chunk_type == 0x4E4F534A:
            document = json.loads(chunk.rstrip(b" \\t\\r\\n\\0"))
        elif chunk_type == 0x004E4942:
            binary = chunk
    if document is None or binary is None:
        raise ValueError("GLB must contain JSON and BIN chunks")

    document["animations"] = [
        animation for animation in document.get("animations", [])
        if animation.get("name") in KEEP_ANIMATIONS
    ]
    found = {animation.get("name") for animation in document["animations"]}
    if found != KEEP_ANIMATIONS:
        raise ValueError(f"Missing required animation(s): {sorted(KEEP_ANIMATIONS - found)}")

    accessors = set()

    def keep_accessor(index):
        if isinstance(index, int):
            accessors.add(index)

    for mesh in document.get("meshes", []):
        for primitive in mesh.get("primitives", []):
            for index in primitive.get("attributes", {}).values():
                keep_accessor(index)
            keep_accessor(primitive.get("indices"))
            for target in primitive.get("targets", []):
                for index in target.values():
                    keep_accessor(index)
    for skin in document.get("skins", []):
        keep_accessor(skin.get("inverseBindMatrices"))
    for animation in document["animations"]:
        for sampler in animation.get("samplers", []):
            keep_accessor(sampler.get("input"))
            keep_accessor(sampler.get("output"))

    views = set()
    for index in accessors:
        accessor = document["accessors"][index]
        if "bufferView" in accessor:
            views.add(accessor["bufferView"])
        sparse = accessor.get("sparse")
        if sparse:
            views.add(sparse["indices"]["bufferView"])
            views.add(sparse["values"]["bufferView"])
    for image in document.get("images", []):
        if "bufferView" in image:
            views.add(image["bufferView"])

    packed_binary = bytearray()
    view_map = {}
    packed_views = []
    for old_index, view in enumerate(document.get("bufferViews", [])):
        if old_index not in views:
            continue
        while len(packed_binary) % 4:
            packed_binary.append(0)
        new_offset = len(packed_binary)
        old_offset = view.get("byteOffset", 0)
        length = view["byteLength"]
        packed_binary.extend(binary[old_offset:old_offset + length])
        new_view = dict(view)
        new_view["buffer"] = 0
        new_view["byteOffset"] = new_offset
        view_map[old_index] = len(packed_views)
        packed_views.append(new_view)

    accessor_map = {}
    packed_accessors = []
    for old_index, accessor in enumerate(document["accessors"]):
        if old_index not in accessors:
            continue
        new_accessor = dict(accessor)
        if "bufferView" in new_accessor:
            new_accessor["bufferView"] = view_map[new_accessor["bufferView"]]
        if "sparse" in new_accessor:
            sparse = dict(new_accessor["sparse"])
            sparse["indices"] = dict(sparse["indices"])
            sparse["values"] = dict(sparse["values"])
            sparse["indices"]["bufferView"] = view_map[sparse["indices"]["bufferView"]]
            sparse["values"]["bufferView"] = view_map[sparse["values"]["bufferView"]]
            new_accessor["sparse"] = sparse
        accessor_map[old_index] = len(packed_accessors)
        packed_accessors.append(new_accessor)

    for mesh in document.get("meshes", []):
        for primitive in mesh.get("primitives", []):
            primitive["attributes"] = {
                key: accessor_map[value]
                for key, value in primitive.get("attributes", {}).items()
            }
            if "indices" in primitive:
                primitive["indices"] = accessor_map[primitive["indices"]]
            for target in primitive.get("targets", []):
                for key, value in list(target.items()):
                    target[key] = accessor_map[value]
    for skin in document.get("skins", []):
        if "inverseBindMatrices" in skin:
            skin["inverseBindMatrices"] = accessor_map[skin["inverseBindMatrices"]]
    for animation in document["animations"]:
        for sampler in animation.get("samplers", []):
            sampler["input"] = accessor_map[sampler["input"]]
            sampler["output"] = accessor_map[sampler["output"]]
    for image in document.get("images", []):
        if "bufferView" in image:
            image["bufferView"] = view_map[image["bufferView"]]

    document["accessors"] = packed_accessors
    document["bufferViews"] = packed_views
    document["buffers"] = [{"byteLength": len(packed_binary)}]

    json_chunk = json.dumps(document, separators=(",", ":")).encode("utf-8")
    json_chunk += b" " * ((4 - len(json_chunk) % 4) % 4)
    packed_binary.extend(b"\\0" * ((4 - len(packed_binary) % 4) % 4))
    total_length = 12 + 8 + len(json_chunk) + 8 + len(packed_binary)

    output = bytearray(struct.pack("<4sII", b"glTF", 2, total_length))
    output.extend(struct.pack("<II", len(json_chunk), 0x4E4F534A))
    output.extend(json_chunk)
    output.extend(struct.pack("<II", len(packed_binary), 0x004E4942))
    output.extend(packed_binary)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(output)
    print(f"Optimized {source.stat().st_size:,} -> {destination.stat().st_size:,} bytes")
    print("Retained clips:", ", ".join(sorted(found)))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("Usage: optimize_character_glb.py INPUT.glb OUTPUT.glb")
    optimize(Path(sys.argv[1]), Path(sys.argv[2]))
