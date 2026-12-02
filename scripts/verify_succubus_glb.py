#!/usr/bin/env python3
"""Validate the production GLB structure and required throne-scene clips."""
import json
import struct
import sys
from pathlib import Path

REQUIRED_CLIPS = {"Idle", "Wave", "Sit idle (chair)"}


def verify(path: Path) -> dict:
    raw = path.read_bytes()
    if len(raw) > 10 * 1024 * 1024:
        raise ValueError(f"GLB exceeds 10 MiB budget: {len(raw):,} bytes")
    if len(raw) < 20 or raw[:4] != b"glTF":
        raise ValueError("Missing GLB magic/header")
    _, version, declared_length = struct.unpack_from("<4sII", raw, 0)
    if version != 2 or declared_length != len(raw):
        raise ValueError("Invalid GLB version or declared file length")

    offset = 12
    document = None
    binary = None
    json_chunks = 0
    binary_chunks = 0
    while offset < len(raw):
        if offset + 8 > len(raw):
            raise ValueError("Truncated GLB chunk header")
        length, kind = struct.unpack_from("<II", raw, offset)
        offset += 8
        chunk = raw[offset:offset + length]
        if len(chunk) != length:
            raise ValueError("Truncated GLB chunk")
        offset += length
        if kind == 0x4E4F534A:
            json_chunks += 1
            document = json.loads(chunk.rstrip(b" \t\r\n\0"))
        elif kind == 0x004E4942:
            binary_chunks += 1
            binary = chunk
    if offset != len(raw) or json_chunks != 1 or binary_chunks != 1:
        raise ValueError("Expected exactly one JSON and one BIN chunk")
    if document.get("asset", {}).get("version") != "2.0":
        raise ValueError("Not a glTF 2.0 asset")
    buffers = document.get("buffers", [])
    if len(buffers) != 1 or binary is None:
        raise ValueError("Expected one embedded binary buffer")
    byte_length = buffers[0].get("byteLength", -1)
    if byte_length < 0 or byte_length > len(binary) or len(binary) - byte_length > 3:
        raise ValueError("Invalid embedded buffer length")
    if any(binary[byte_length:]):
        raise ValueError("GLB binary padding must be zero bytes")

    views = document.get("bufferViews", [])
    accessors = document.get("accessors", [])
    for view in views:
        if view.get("buffer") != 0:
            raise ValueError("Buffer view references a missing buffer")
        start = view.get("byteOffset", 0)
        end = start + view.get("byteLength", -1)
        if start < 0 or end > byte_length:
            raise ValueError("Buffer view is outside the embedded buffer")
    for accessor in accessors:
        if "bufferView" in accessor and not 0 <= accessor["bufferView"] < len(views):
            raise ValueError("Accessor references an invalid buffer view")
    skins = document.get("skins", [])
    if not skins or max(len(s.get("joints", [])) for s in skins) < 50:
        raise ValueError("Expected a genuinely rigged character with at least 50 joints")
    meshes = document.get("meshes", [])
    if not meshes or not document.get("materials"):
        raise ValueError("Character mesh/material data is missing")
    images = document.get("images", [])
    if not images or any("uri" in image or "bufferView" not in image for image in images):
        raise ValueError("All character textures must be embedded in GLB buffer views")
    clips = {animation.get("name") for animation in document.get("animations", [])}
    if not REQUIRED_CLIPS.issubset(clips):
        raise ValueError(f"Missing required animation clips: {sorted(REQUIRED_CLIPS - clips)}")
    for animation in document.get("animations", []):
        for sampler in animation.get("samplers", []):
            for key in ("input", "output"):
                index = sampler.get(key, -1)
                if not 0 <= index < len(accessors):
                    raise ValueError(f"Animation sampler has invalid {key} accessor")
    return {
        "bytes": len(raw),
        "joints": max(len(s.get("joints", [])) for s in skins),
        "meshes": len(meshes),
        "materials": len(document["materials"]),
        "embedded_images": len(images),
        "animations": sorted(clips),
    }


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: verify_succubus_glb.py assets/characters/succubus.glb")
    print(json.dumps(verify(Path(sys.argv[1])), indent=2))
