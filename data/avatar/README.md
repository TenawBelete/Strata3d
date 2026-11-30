# Your avatar

See myself (key **P**, or More → See myself) shows you on the map at your height. It uses, in this order:

1. **me.spz** — a 3D capture of you, made by `Eutopia-Me.command` from photos in `me-in/`
   (how to take them: `docs/capture-me.md`). Photoreal, still pose. Private: not in git, not published.
2. **me.glb** — a rigged, Mixamo-compatible GLB (any avatar maker that exports GLB). It walks and runs.
3. A stand-in character when neither exists.

**me.json** holds your height in metres (`{"height": 1.75}`); the capture pipeline adds how to stand the scan up.
Earlier scans are kept in `old/`.
