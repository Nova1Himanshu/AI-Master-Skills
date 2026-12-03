"""CAP-3D-002: paired Blender render benchmark; no model-weight training."""
import argparse
import hashlib
import json
import math
import platform
import sys
import time
from pathlib import Path

# Original synthetic objects; units are arbitrary. Each part is kind, location, dimensions, material.
FIXTURES = [
    ("stool", "development", "Round wooden stool with four legs and a circular seat.", [
        ("cylinder", (0,0,0.6), (1.2,1.2,0.2), "wood"),
        *[("box",(x,y,0.0),(0.13,0.13,1.1),"wood") for x in (-0.38,0.38) for y in (-0.38,0.38)]]),
    ("mushroom", "development", "Mushroom with broad domed red cap and pale stem.", [
        ("sphere",(0,0,0.45),(1.8,1.8,0.7),"red"),
        ("cylinder",(0,0,-0.15),(0.36,0.36,1.0),"cream")]),
    ("rover", "holdout", "Small blue rover with four black wheels and a raised cabin.", [
        ("box",(0,0,0),(1.65,0.9,0.45),"blue"),
        ("box",(-0.2,0,0.4),(0.7,0.7,0.45),"blue"),
        *[("wheel",(x,y,-0.24),(0.7,0.7,0.22),"dark") for x in (-0.57,0.57) for y in (-0.53,0.53)]]),
    ("lamp", "holdout", "Desk lamp with round base, upright post and tapered shade.", [
        ("cylinder",(0,0,-0.7),(1.0,1.0,0.15),"dark"),
        ("cylinder",(0,0,-0.15),(0.16,0.16,1.0),"dark"),
        ("cone",(0,0,0.49),(1.15,1.15,0.55),"cream")]),
]
COLORS = {"wood":(0.46,0.22,0.08,1),"red":(0.7,0.04,0.05,1),"cream":(0.8,0.73,0.5,1),
          "blue":(0.04,0.22,0.6,1),"dark":(0.05,0.05,0.05,1)}
VIEWS = [(4,-6,3),(0,-6,0),(6,0,0),(0,0,6)]
BASELINE, CANDIDATES, REFERENCE = 8, (16,24,32), 64
TRIANGLE_BUDGET = 18000
MIN_GAIN = 0.001
MAX_LOSS = 0.005

def iou(a,b):
    if len(a) != len(b) or not a:
        raise ValueError("invalid masks")
    union = sum(x or y for x,y in zip(a,b))
    if not union:
        raise ValueError("empty masks")
    return sum(x and y for x,y in zip(a,b))/union

def mean(values):
    if not values:
        raise ValueError("no observations")
    return sum(values)/len(values)

def choose(rows):
    """Development-only selection; choose the cheapest passing resolution."""
    for segments in CANDIDATES:
        pairs = [(row["baseline"],row["candidates"][str(segments)]) for row in rows]
        if pairs and all(b["triangles"] <= TRIANGLE_BUDGET and
                         all(y >= x-MAX_LOSS for x,y in zip(a["iou"],b["iou"]))
                         for a,b in pairs):
            if mean([mean(b["iou"])-mean(a["iou"]) for a,b in pairs]) >= MIN_GAIN:
                return segments
    return None

def assess(rows, segments):
    if segments not in CANDIDATES or not rows:
        return {"passed":False,"reason":"no development-selected candidate or holdout data"}
    pairs = [(row["baseline"],row["candidates"][str(segments)]) for row in rows]
    gains = [mean(b["iou"])-mean(a["iou"]) for a,b in pairs]
    passed = (mean(gains) >= MIN_GAIN and all(
        b["triangles"] <= TRIANGLE_BUDGET and
        all(y >= x-MAX_LOSS for x,y in zip(a["iou"],b["iou"])) for a,b in pairs))
    return {"passed":passed,"mean_iou_gain":mean(gains),"per_fixture_gain":gains}

def dump(path, value):
    path.write_text(json.dumps(value,indent=2,allow_nan=False)+"\n",encoding="utf-8")

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def self_test():
    assert iou([1,0],[1,1]) == 0.5
    assert iou([1,0],[1,0]) == 1
    try: iou([0],[0])
    except ValueError: pass
    else: raise AssertionError("empty-mask negative control failed")
    row = {"baseline":{"iou":[0.8]*4,"triangles":100},
           "candidates":{str(n):{"iou":[0.9]*4,"triangles":1000} for n in CANDIDATES}}
    assert choose([row]) == 16
    assert assess([row],16)["passed"]
    row["candidates"]["16"]["iou"] = [0.7,1.0,1.0,1.0]
    assert not assess([row],16)["passed"]
    row["candidates"]["24"]["triangles"] = TRIANGLE_BUDGET+1
    assert choose([row]) == 32
    assert choose([]) is None and not assess([],16)["passed"]
    print("CAP-3D-002 metric and selection self-test passed")

def run(out):
    import bpy
    from mathutils import Vector
    out.mkdir(parents=True,exist_ok=False)
    source = Path(__file__).resolve()
    manifest = {"benchmark":"CAP-3D-002","schema":1,"state":"running",
                "source_sha256":sha(source),"blender":bpy.app.version_string,
                "platform":platform.platform(),"python":sys.version,
                "fixtures":FIXTURES,"views":VIEWS,"pixels":128,"cycles_samples":4,
                "baseline_segments":BASELINE,"candidate_segments":CANDIDATES,
                "reference_segments":REFERENCE,"rows":[],"failures":[],
                "limitations":["structured primitive recipes, not text-to-3D inference",
                  "reference shares procedural design; public holdout is not sealed",
                  "silhouette IoU does not measure texture, watertightness or aesthetics",
                  "human prompt rubric not yet scored"]}
    dump(out/"manifest.json",manifest)

    def render_asset(parts,segments,directory):
        directory.mkdir()
        start=time.perf_counter()
        bpy.ops.wm.read_factory_settings(use_empty=True)
        scene=bpy.context.scene
        materials={}
        for name,rgba in COLORS.items():
            mat=bpy.data.materials.new(name)
            mat.diffuse_color=rgba
            mat.use_nodes=True
            mat.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value=rgba
            materials[name]=mat
        objects=[]
        for kind,loc,dim,material in parts:
            if kind=="box":
                bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
            elif kind=="sphere":
                bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=max(4,segments//2),radius=0.5,location=loc)
            elif kind=="cone":
                bpy.ops.mesh.primitive_cone_add(vertices=segments,radius1=0.5,radius2=0.18,depth=1,location=loc)
            else:
                bpy.ops.mesh.primitive_cylinder_add(vertices=segments,radius=0.5,depth=1,location=loc)
            obj=bpy.context.object
            obj.scale=dim
            if kind=="wheel":
                obj.rotation_euler.x=math.pi/2
            obj.data.materials.append(materials[material])
            if kind!="box":
                for face in obj.data.polygons:
                    face.use_smooth=(len(face.vertices)<=4)
            objects.append(obj)
        triangles=0
        lines=["# CAP-3D-002"]
        offset=1
        for obj in objects:
            obj.data.calc_loop_triangles()
            triangles+=len(obj.data.loop_triangles)
            bpy.context.view_layer.update()
            for v in obj.data.vertices:
                p=obj.matrix_world @ v.co
                lines.append("v "+" ".join(format(x,".9g") for x in p))
            for face in obj.data.loop_triangles:
                lines.append("f "+" ".join(str(offset+i) for i in face.vertices))
            offset+=len(obj.data.vertices)
        mesh=directory/"mesh.obj"
        mesh.write_text("\n".join(lines)+"\n",encoding="ascii")
        generation_seconds=time.perf_counter()-start
        scene.render.engine="CYCLES"
        scene.cycles.device="CPU"
        scene.cycles.samples=4
        scene.cycles.seed=0
        scene.render.resolution_x=scene.render.resolution_y=128
        scene.render.resolution_percentage=100
        scene.render.image_settings.file_format="PNG"
        scene.render.image_settings.color_mode="RGBA"
        scene.render.film_transparent=True
        scene.render.threads_mode="FIXED"
        scene.render.threads=2
        scene.world=bpy.data.worlds.new("World")
        scene.world.use_nodes=True
        scene.world.node_tree.nodes.get("Background").inputs[0].default_value=(0.6,0.6,0.6,1)
        bpy.ops.object.light_add(type="AREA",location=(3,-4,5))
        light=bpy.context.object
        light.data.energy=500
        light.data.shape="DISK"
        light.data.size=5
        light.rotation_euler=(-light.location).to_track_quat("-Z","Y").to_euler()
        bpy.ops.object.camera_add()
        cam=bpy.context.object
        cam.data.type="ORTHO"
        cam.data.ortho_scale=3.0
        scene.camera=cam
        masks=[]; artifacts={}
        start=time.perf_counter()
        for index,view in enumerate(VIEWS):
            cam.location=Vector(view)
            cam.rotation_euler=(-cam.location).to_track_quat("-Z","Y").to_euler()
            png=directory/("view-%d.png"%index)
            scene.render.filepath=str(png.resolve())
            bpy.ops.render.render(write_still=True)
            img=bpy.data.images.load(str(png.resolve()),check_existing=False)
            pixels=list(img.pixels)
            bpy.data.images.remove(img)
            mask=[a>=0.5 for a in pixels[3::4]]
            if not any(mask) or all(mask):
                raise ValueError("empty or full render mask")
            masks.append(mask)
            artifacts[png.name]=sha(png)
        return masks,{"triangles":triangles,"mesh_sha256":sha(mesh),
                      "render_sha256":artifacts,"generation_seconds":generation_seconds,
                      "render_seconds":time.perf_counter()-start}

    selected=None
    # Holdout never affects candidate selection. Store every execution error.
    for split in ("development","holdout"):
        if split=="holdout":
            selected=choose([row for row in manifest["rows"] if row["split"]=="development"])
            manifest["selected_segments"]=selected
            dump(out/"manifest.json",manifest)
        for fixture,group,prompt,parts in FIXTURES:
            if group!=split: continue
            try:
                folder=out/fixture
                folder.mkdir()
                reference,refmeta=render_asset(parts,REFERENCE,folder/"reference")
                # One paired observation; alternate order across fixtures.
                resolutions=[BASELINE]+(list(CANDIDATES) if split=="development" else ([selected] if selected else []))
                if len(manifest["rows"])%2: resolutions.reverse()
                results={}
                for segments in resolutions:
                    masks,metrics=render_asset(parts,segments,folder/str(segments))
                    metrics["iou"]=[iou(a,b) for a,b in zip(reference,masks)]
                    results[str(segments)]=metrics
                row={"id":fixture,"split":split,"prompt":prompt,"reference":refmeta,
                     "baseline":results.pop(str(BASELINE)),"candidates":results,
                     "human_rubric":{"prompt_adherence":None,"surface_quality":None,"visual_quality":None}}
                manifest["rows"].append(row)
            except Exception as error:
                manifest["failures"].append({"id":fixture,"split":split,"error":repr(error)})
            dump(out/"manifest.json",manifest)
    holdout=[row for row in manifest["rows"] if row["split"]=="holdout"]
    verdict=assess(holdout,selected)
    if manifest["failures"] or len(manifest["rows"])!=len(FIXTURES):
        verdict={"passed":False,"reason":"incomplete observations"}
    manifest["gate"]=verdict
    manifest["state"]="complete"
    manifest["proposal"]={"segments":selected,"gate":verdict,"activation":False,
        "next":"Human review of all renders and independent sealed fixtures before versioned promotion."}
    dump(out/"manifest.json",manifest)
    if manifest["failures"]:
        raise RuntimeError("Benchmark execution failed; see manifest.json")

if __name__=="__main__":
    args=sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else sys.argv[1:]
    parser=argparse.ArgumentParser()
    parser.add_argument("--out",type=Path)
    parser.add_argument("--self-test",action="store_true")
    options=parser.parse_args(args)
    if options.self_test: self_test()
    elif options.out: run(options.out)
    else: parser.error("supply --out or --self-test")
