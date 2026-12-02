import json
import struct
import subprocess
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "optimize_character_glb.py"


def make_glb(path: Path) -> None:
    # Five accessors are used by the mesh, skin and three retained animations.
    # One extra accessor/view is deliberately unused and should be pruned.
    binary = bytes(range(28))
    accessors = [
        {"bufferView": i, "componentType": 5126, "count": 1, "type": "VEC3"}
        for i in range(6)
    ]
    animations = []
    for name in ("Idle", "Wave", "Sit idle (chair)", "Unused clip"):
        animations.append({
            "name": name,
            "samplers": [{"input": 3, "output": 4, "interpolation": "LINEAR"}],
            "channels": [{"sampler": 0, "target": {"node": 0, "path": "translation"}}],
        })
    doc = {
        "asset": {"version": "2.0"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0, "skin": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0}, "indices": 1}]}],
        "skins": [{"joints": [0], "inverseBindMatrices": 2}],
        "animations": animations,
        "accessors": accessors,
        "bufferViews": [
            {"buffer": 0, "byteOffset": i * 4, "byteLength": 4}
            for i in range(7)
        ],
        "images": [{"bufferView": 5, "mimeType": "image/png"}],
        "buffers": [{"byteLength": len(binary)}],
    }
    js = json.dumps(doc, separators=(",", ":")).encode()
    js += b" " * ((4 - len(js) % 4) % 4)
    bin_chunk = binary + b" " * ((4 - len(binary) % 4) % 4)
    total = 12 + 8 + len(js) + 8 + len(bin_chunk)
    path.write_bytes(
        struct.pack("<4sII", b"glTF", 2, total)
        + struct.pack("<II", len(js), 0x4E4F534A) + js
        + struct.pack("<II", len(bin_chunk), 0x004E4942) + bin_chunk
    )


class OptimizeCharacterGLBTests(unittest.TestCase):
    def test_prunes_unused_clips_and_data_but_keeps_rig_mesh_and_texture(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "input.glb"
            output = Path(tmp) / "output.glb"
            make_glb(source)
            subprocess.run(["python", str(SCRIPT), str(source), str(output)], check=True)
            raw = output.read_bytes()
            self.assertEqual(raw[:4], b"glTF")
            offset = 12
            doc = None
            chunks = []
            while offset < len(raw):
                length, kind = struct.unpack_from("<II", raw, offset)
                offset += 8
                chunk = raw[offset:offset + length]
                offset += length
                chunks.append((kind, chunk))
                if kind == 0x4E4F534A:
                    doc = json.loads(chunk.rstrip(b" \t\r\n\0"))
            self.assertIsNotNone(doc)
            self.assertEqual(
                {a["name"] for a in doc["animations"]},
                {"Idle", "Wave", "Sit idle (chair)"},
            )
            self.assertEqual(len(doc["skins"]), 1)
            self.assertEqual(len(doc["meshes"]), 1)
            self.assertEqual(len(doc["accessors"]), 5)
            self.assertEqual(len(doc["bufferViews"]), 6)
            self.assertEqual(doc["images"][0]["bufferView"], 5)
            self.assertEqual(doc["buffers"][0]["byteLength"], 24)
            self.assertEqual(sum(1 for kind, _ in chunks if kind == 0x004E4942), 1)


if __name__ == "__main__":
    unittest.main()
