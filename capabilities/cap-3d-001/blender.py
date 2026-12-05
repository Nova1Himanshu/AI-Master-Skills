"""Run with Blender in background mode to create a Boolean union from fixture boxes."""
import json
import sys
from pathlib import Path

import bpy

source, destination = map(Path, sys.argv[sys.argv.index("--") + 1:])
boxes = json.loads(source.read_text(encoding="utf-8"))["boxes"]

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()
parts = []
for box in boxes:
    center = [(box[i] + box[i + 3]) / 2 for i in range(3)]
    bpy.ops.mesh.primitive_cube_add(size=1, location=center)
    part = bpy.context.object
    part.scale = [box[i + 3] - box[i] for i in range(3)]
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    parts.append(part)

base, *tools = parts
bpy.context.view_layer.objects.active = base
for tool in tools:
    boolean = base.modifiers.new(name="Fixture union", type="BOOLEAN")
    boolean.operation = "UNION"
    boolean.solver = "EXACT"
    boolean.object = tool
    if "FINISHED" not in bpy.ops.object.modifier_apply(modifier=boolean.name):
        raise RuntimeError("Blender Boolean union failed")
    bpy.data.objects.remove(tool, do_unlink=True)

base.data.calc_loop_triangles()
lines = ["# Blender " + bpy.app.version_string]
for vertex in base.data.vertices:
    point = base.matrix_world @ vertex.co
    lines.append("v " + " ".join(format(component, ".9g") for component in point))
for triangle in base.data.loop_triangles:
    lines.append("f " + " ".join(str(index + 1) for index in triangle.vertices))
destination.write_text("\n".join(lines) + "\n", encoding="ascii")
