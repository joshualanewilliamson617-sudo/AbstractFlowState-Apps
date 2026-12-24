# Biology App: 3D Software Research and Build Guide

Researched 2026-12-14. For building the biology branch of the learning platform with Claude Code (Claude Terminal).

Reading taken: keep the structure you already use (each subject is its own app, single-file HTML where possible, merged into one site later). This guide picks the 3D tools that fit that structure.

---

## 1. Bottom line

| Job | Use this | Why |
|---|---|---|
| 3D engine in the app | **Three.js** | Biggest community by far, smallest footprint, works in a single HTML file, and Claude Code writes it very well |
| Renderer inside Three.js | **WebGLRenderer** (not WebGPU yet) | Runs on every phone and old laptop; WebGPU is newer and can be slower on scenes with many separate parts |
| Making and cleaning models | **Blender** (free) | Standard tool; exports straight to the web format |
| Model file format | **glTF / .glb** | The web standard; one file holds mesh, colors, animation |
| Shrinking models | **glTF-Transform** (Draco or Meshopt + WebP textures) | Cuts file size several times over so phones load fast |
| Molecules, DNA, proteins | **3Dmol.js** | Two lines of code to embed; made for teaching |
| Free science models | **NIH 3D**, **Z-Anatomy / BodyParts3D**, **RCSB Protein Data Bank** | Accurate, free, made for education |

---

## 2. The 3D engine choice

### Three.js (recommended)
- A lean rendering library you extend yourself. MIT license (free for any use, including selling).
- Far more downloads, tutorials and examples than any other web 3D tool, which means Claude Code has the most to draw on and makes fewer mistakes.
- Loads from a CDN with an import map, so it fits a single-file HTML app with no build step.
- Pin one exact version number in the import (r183 was the February 2026 release; newer ones exist). Never use "latest", or an update can break the app.

### Babylon.js (the alternative)
- A full engine, backed by Microsoft, Apache 2.0 license. Comes with physics, a GUI system, and a built-in Inspector for debugging scenes.
- Bigger download. Better when you want everything in the box and a team workflow.
- Pick it only if you later need heavy built-in physics or its visual editors.

### WebGL vs. WebGPU
- WebGPU now works in all major browsers, and Three.js has a WebGPURenderer that falls back to WebGL 2 automatically.
- But Three.js forum reports from 2026 show the WebGPU renderer using more CPU and taking longer on the first frame than the WebGL renderer for scenes made of many separate meshes. An anatomy body is exactly that kind of scene.
- Recommendation: build on WebGLRenderer now. Revisit WebGPU later for heavy particle effects (cells, blood flow, population sims).

### Not recommended for this project
- **Unity / Unreal / Godot web export**: huge downloads, slow on low-memory devices, and they break the single-file structure.
- **React Three Fiber**: good tool, but needs a build step and React. Only worth it when the hub website is built.

---

## 3. Getting the 3D models

### Free, accurate sources
| Source | What it has | License note |
|---|---|---|
| **NIH 3D** (3d.nih.gov) | Over 12,000 models: molecules, viruses, cells and organelles, anatomy, pollen, heart library | Free to download. **Each model carries its own license chosen by the uploader**, so check every one |
| **Z-Anatomy** (built on BodyParts3D) | Thousands of labeled human anatomy parts as a Blender file | **CC BY-SA 4.0**: you must credit it, and anything you distribute that is built from it must be shared under the same license |
| **RCSB Protein Data Bank / AlphaFold DB** | Every known protein and DNA structure | Open data; load by ID straight into 3Dmol.js |
| **Sketchfab** | Plants, animals, insects, cells | Filter to CC0 or CC BY only |

**Important for a product you may give away or sell:** the Z-Anatomy share-alike rule is the one to decide on early. If that does not suit you, use NIH 3D models with permissive licenses, or have original models made.

### Model pipeline (same steps every time)
1. Download or build the model.
2. Open in Blender. Delete hidden parts, name every piece clearly (e.g. `heart_left_ventricle`), group by body system.
3. Cut the polygon count (Decimate) until it still looks right. Target for phones: under about 150,000 triangles on screen at once.
4. Export as `.glb`.
5. Compress with glTF-Transform (Meshopt or Draco for the mesh, WebP for textures, textures no bigger than 1024 x 1024 for phones).
6. Load in Three.js with GLTFLoader.

Clear part names in step 2 matter most. They let the app do click-to-identify, system toggles, quizzes and narration from the same file.

---

## 4. Which 3D approach for which biology topic

| Topic | Approach |
|---|---|
| Human body systems | Real glTF models (Z-Anatomy / NIH 3D), toggle systems on and off |
| Cells and organelles | Built in code from simple shapes plus a few glTF organelles; cutaway view |
| DNA, proteins, enzymes | 3Dmol.js viewer loading real structures by ID |
| Mitosis, meiosis, protein synthesis | Step-by-step animation built in code, one stage per spoken sentence |
| Plants, photosynthesis | Stylized models with particle flows for water, CO2, sugar |
| Ecosystems, food webs, populations | Instanced meshes (thousands of copies drawn as one) with simple simulation rules |
| Genetics | 2D Punnett squares and pedigrees; 3D only for chromosomes |
| Virtual labs (microscope, osmosis, enzymes) | 3D bench with sliders that change real variables and show a live data graph |

Not everything needs 3D. Use it where shape or position is the lesson.

---

## 5. Structure to hand Claude Code

Keeps your current way of building and adds only what 3D models require.

```
biology-app/
  index.html          <- the app (code stays here)
  CLAUDE.md           <- project rules Claude Code reads every session
  models/             <- compressed .glb files
  data/
    lessons.json      <- lesson text, narration lines, quiz questions
    parts.json        <- part name -> label, description, system, grade level
  docs/
    this-guide.md
```

Why models sit outside the HTML: a real anatomy model is too large to paste inside one file. Code can stay single-file; models load from the `models/` folder. This still works on GitHub Pages.

Keeping lesson content in JSON means the same engine can later run physics, chemistry and Earth science lessons, which is what connects the branches.

---

## 6. How to get top-grade output from Claude Code

1. **Put the rules in CLAUDE.md.** Tech stack and pinned version, folder layout, naming rules, the platform voice and caption rules, target devices. Claude Code reads it at the start of every session.
2. **Plan before building.** Use plan mode (Shift+Tab until the status bar shows plan mode). Have it explore and write the plan, review it, then let it build.
3. **Build in stages, one per session.** Suggested order:
   1. Scene shell: camera, lights, orbit controls, resize handling, loading screen
   2. Model loader with one test model
   3. Click-to-identify and labels
   4. System toggles and basic/advanced setting
   5. Lesson player (narration, captions, wait-for-sentence rule)
   6. Labs
   7. Quizzes and progress saving
4. **Give it a way to check its own work.** Tell it what "done" looks like for each stage (for example: model loads with no console errors, holds a steady frame rate on the phone, every part is clickable).
5. **Keep sessions focused.** Long sessions fill the context and quality drops. Start fresh for each stage and point it at the plan file.
6. **Do this work on its own branch or worktree** so Claude Code work stays separate from Grok Build work.

### Performance rules to include in the prompt
- Cap pixel ratio at 2.
- Render only when something changes (no constant redraw when idle).
- Dispose geometry, materials and textures when a lesson closes.
- Use InstancedMesh for anything repeated (cells, particles, organisms).
- Lazy-load each model only when its lesson opens.
- Test on the phone, not only the laptop.

---

## 7. Open decisions

1. Z-Anatomy (share-alike license) or permissive-only models?
2. Single-file HTML with a `models/` folder, or fully self-contained with only code-built shapes?
3. Which biology topic gets built first?

---

## Sources

- [Three.js WebGPURenderer manual](https://threejs.org/manual/en/webgpurenderer)
- [Three.js releases](https://www.github.com/mrdoob/three.js/releases)
- [Three.js forum: WebGPURenderer performance threads](https://discourse.threejs.org/tag/webgpu-renderer/1686)
- [Getting started with Three.js on WebGPU (ICS Media)](https://ics.media/en/entry/250501/)
- [What's New in Three.js 2026 (Utsubo)](https://www.utsubo.com/blog/threejs-2026-what-changed)
- [Three.js vs Babylon.js 2026 (Cinevva)](https://app.cinevva.com/guides/threejs-vs-babylonjs)
- [Three.js vs Babylon.js (LogRocket)](https://blog.logrocket.com/three-js-vs-babylon-js/)
- [NIH 3D](https://3d.nih.gov/) and [NIH 3D terms](https://3d.nih.gov/terms)
- [Z-Anatomy Blender template](https://github.com/Z-Anatomy/The-blend)
- [Z-Anatomy license (CC BY-SA 4.0)](https://github.com/LluisV/Z-Anatomy)
- [3Dmol.js documentation](https://3dmol.csb.pitt.edu/doc/)
- [Mol* viewer](https://molstar.org)
- [Khronos glTF-Compressor](https://github.com/khronosgroup/gltf-compressor)
- [Claude Code best practices](https://code.claude.com/docs/en/best-practices.md)
