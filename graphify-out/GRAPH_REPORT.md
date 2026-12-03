# Graph Report - 3d-generator  (2026-12-03)

## Corpus Check
- 153 files · ~256,611 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .ttf 8, .woff 5, (none) 1)

## Summary
- 1656 nodes · 5389 edges · 65 communities (56 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 143 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `efb07852`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- mob.ts
- mscage/parts.ts
- drawer/build.ts
- Hangar Dimensions
- Pattern Geometry
- Shelf Generator
- serialize
- bundle.ts
- Building Plan And Rooftop
- hangar/build.ts
- ui/panel.ts
- roundedRect
- Generator
- app.ts
- Hangar Bridge And Tower
- facade.ts
- Hangar Boom And House
- nametag/build.ts
- App
- keychain/schema.ts
- Building Roof
- 3D Viewer
- roundedRect
- Building Geometry Constants
- TypeScript Config
- building.test.ts
- Shared Param Helpers
- Hangar Ceiling
- Font Licences
- FontRegistry
- Building Schema
- textSolid.ts
- roofScreen
- package.json
- OpenType Typings
- keychain/build.ts
- params/types.ts
- params/types.ts
- wallclock/schema.ts
- Pattern Schema
- building.test.ts
- README Generators Overview
- trace.test.ts
- Kernel Design Constraints
- .export3mf
- imagetrace/schema.ts
- Shelf Schema
- 3MF Export Typings
- App Architecture Concepts
- 2D Pipeline Concepts
- Lettering Design Rules
- backWallBody
- choice
- Export Formats
- Graphify Rules
- 3MF Content Types
- pegboard/build.ts
- coerceAll
- pegfit.test.ts
- mscage.test.ts
- solid.ts
- armPose
- manifold-3d
- ImageStore
- ParamSpec

## God Nodes (most connected - your core abstractions)
1. `App` - 70 edges
2. `manifold-3d` - 69 edges
3. `Params` - 58 edges
4. `coerceAll()` - 47 edges
5. `roundedRect()` - 45 edges
6. `defaultsOf()` - 44 edges
7. `build()` - 43 edges
8. `serialize()` - 42 edges
9. `BuildCtx` - 39 edges
10. `Generator` - 34 edges

## Surprising Connections (you probably didn't know these)
- `Bundled fonts (OFL / Apache-2.0)` --references--> `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md → public/fonts/LICENSE-rubik-spray-paint.txt
- `derived()` --calls--> `derive()`  [EXTRACTED]
  test/wasd.test.ts → src/generators/keyclicker/geometry.ts
- `keyX()` --calls--> `keyPos()`  [EXTRACTED]
  test/keyclicker.test.ts → src/generators/keyclicker/geometry.ts
- `paramsWith()` --calls--> `coerceAll()`  [EXTRACTED]
  test/keyclicker.test.ts → src/core/params/validate.ts
- `paramsWith()` --calls--> `defaultsOf()`  [EXTRACTED]
  test/keyclicker.test.ts → src/core/params/validate.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **NonZero fill rule shared by font, image trace and pattern pipelines** — readme_opentype_bypass, readme_image_to_svg, readme_pattern_generator, readme_nonzero_fill_rule [EXTRACTED 1.00]
- **Manifold kernel constraints and workarounds** — readme_manifold_3d_kernel, readme_prismatic_or_axisymmetric, readme_softprism, readme_tapered_extrude, readme_warp_handedness, readme_pitched_roof_halfspaces [INFERRED 0.85]

## Communities (65 total, 9 thin omitted)

### Community 0 - "mob.ts"
Cohesion: 0.09
Nodes (38): build(), keyClickerGenerator, readouts(), validate(), clickerColours(), Combo, COMBO_OPTIONS, COMBOS (+30 more)

### Community 1 - "mscage/parts.ts"
Cohesion: 0.10
Nodes (62): build(), clawOf(), fits(), fmt(), readouts(), validate(), BACK_T, CABIN_D (+54 more)

### Community 2 - "drawer/build.ts"
Cohesion: 0.15
Nodes (28): buildBin(), buildClip(), clipNotches(), clipStations(), labelTab(), scoop(), shell(), build() (+20 more)

### Community 3 - "Hangar Dimensions"
Cohesion: 0.07
Nodes (48): ARM_PIN, BOOM_H, BOOM_HALF, BOOM_V, BOSS_H, BRIDGE_T, BRIDGE_W, CAB_D (+40 more)

### Community 4 - "Pattern Geometry"
Cohesion: 0.06
Nodes (70): boundsOf(), DxfLayer, DxfOptions, num(), pair(), sanitizeLayer(), writeDxf(), EmptyTraceError (+62 more)

### Community 5 - "Shelf Generator"
Cohesion: 0.11
Nodes (38): build(), buildBacker(), buildCluster(), buildModule(), buildPin(), cavity(), cornerAngle(), cornerR() (+30 more)

### Community 6 - "serialize"
Cohesion: 0.05
Nodes (85): commandsToPathData(), escapeXml(), n(), ringsToSvg(), SvgOptions, ngon(), serialize(), Issue (+77 more)

### Community 7 - "bundle.ts"
Cohesion: 0.18
Nodes (16): fflate, asMesh(), CRLF, mergeByFile(), plateCount(), plateDir(), write3mfBundle(), write3mfFiles() (+8 more)

### Community 8 - "Building Plan And Rooftop"
Cohesion: 0.22
Nodes (21): rng(), area(), centredCore(), clamp(), coreEnclosure(), cornerAreas(), cornerCore(), cornerCoreWalls() (+13 more)

### Community 9 - "hangar/build.ts"
Cohesion: 0.12
Nodes (33): build(), clawOf(), fmt(), PRINT_ARM_FLAT, PRINT_ARM_PIN, PRINT_FLIPPED, PRINT_FRONT_UP, PRINT_NEG_X_UP (+25 more)

### Community 10 - "ui/panel.ts"
Cohesion: 0.12
Nodes (14): ParamValue, isVisible(), FontEntry, blit(), el(), fmt(), INK, paintBitmap() (+6 more)

### Community 11 - "roundedRect"
Cohesion: 0.22
Nodes (20): pill(), roundedRect(), segmentsForRadius(), taperedExtrude(), keyPos(), addLoop(), bodyFootprint(), buildBase() (+12 more)

### Community 13 - "app.ts"
Cohesion: 0.07
Nodes (22): deinterleave(), parsePicks(), setPick(), changedFromDefaults(), decodeHash(), isContent(), styleOf(), GENERATORS (+14 more)

### Community 14 - "Hangar Bridge And Tower"
Cohesion: 0.11
Nodes (32): box(), buildBridge(), buildCatwalkLegs(), buildGlass(), buildPin(), buildPipes(), buildRailing(), buildRoofRailing() (+24 more)

### Community 15 - "facade.ts"
Cohesion: 0.17
Nodes (36): awning(), balcony(), bandSolid(), Board, box(), canopy(), FacadeWork, faceOut() (+28 more)

### Community 16 - "Hangar Boom And House"
Cohesion: 0.15
Nodes (30): backWallBody(), boomBlade(), buildBoom(), buildCabGlass(), buildHeaderStripes(), buildHouse(), buildHouseLights(), buildLeaf() (+22 more)

### Community 17 - "nametag/build.ts"
Cohesion: 0.10
Nodes (31): ellipse(), slot(), build(), frameRing(), holeSection(), lines(), measureFor(), secondLineText() (+23 more)

### Community 18 - "App"
Cohesion: 0.15
Nodes (4): encodeParams(), findGenerator(), generatorById(), App

### Community 19 - "keychain/schema.ts"
Cohesion: 0.21
Nodes (5): font(), isRaisedTag(), isSeparateTag(), isTag(), isWavyTag()

### Community 20 - "Building Roof"
Cohesion: 0.16
Nodes (37): roofAccess(), buildRoof(), bulkhead(), cornice(), flatRoof(), flatRoofTop(), guardRail(), hasBulkhead() (+29 more)

### Community 22 - "roundedRect"
Cohesion: 0.34
Nodes (22): backPlate(), buildCableHolder(), buildContainer(), buildController(), buildHeadphone(), buildHook(), buildPhoneStand(), buildShelf() (+14 more)

### Community 23 - "Building Geometry Constants"
Cohesion: 0.10
Nodes (26): BED_MM, Cladding, Derived, FT_MM, IN_MM, Joint, LANDING_FT, Layout (+18 more)

### Community 24 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, exactOptionalPropertyTypes, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+10 more)

### Community 25 - "building.test.ts"
Cohesion: 0.14
Nodes (40): build(), CLADDING_WORDS, overallSize(), platesFor(), readouts(), SCREEN_WORDS, suggestScale(), validate() (+32 more)

### Community 26 - "Shared Param Helpers"
Cohesion: 0.14
Nodes (18): bool(), color(), hangarGroups, hangarParams, hasBridge(), hasCatwalk(), hasJib(), hasTower() (+10 more)

### Community 27 - "Hangar Ceiling"
Cohesion: 0.26
Nodes (16): box(), buildCeiling(), buildColumn(), ceilingGrid(), ceilingPegs(), columnAt(), columnSocket(), extent() (+8 more)

### Community 28 - "Font Licences"
Cohesion: 0.20
Nodes (12): Architects Daughter license (Kimberly Geswein, OFL), Bebas Neue license (OFL), Bowlby One SC license (Vernon Adams, OFL), Changa One license (Eduardo Tunni, OFL), Inter license (OFL), Nunito license (OFL), Oi! license (OFL), Pacifico license (OFL) (+4 more)

### Community 30 - "Building Schema"
Cohesion: 0.15
Nodes (8): STANDARD_SCALES, buildingGroups, buildingParams, groundKind(), SCALE_NOTE, trait(), windowKind(), traitsOf()

### Community 31 - "textSolid.ts"
Cohesion: 0.21
Nodes (15): DEFAULT_TOLERANCE, EmptyTextError, fontSizeForCapHeight(), isControl(), layoutLine(), measureTextWidth(), multilineTextOutline(), PlacedGlyph (+7 more)

### Community 32 - "roofScreen"
Cohesion: 0.53
Nodes (6): screenRecess(), screenSolid(), member(), raisedScreen(), roofScreen(), roofScreenDepths()

### Community 33 - "package.json"
Cohesion: 0.05
Nodes (49): dependencies, fflate@0.8.3, @jscadui/3mf-export@0.5.0, manifold-3d@3.5.3, opentype.js@2.0.0, three@0.185.1, devDependencies, @fontsource/bebas-neue@^5.3.0 (+41 more)

### Community 34 - "OpenType Typings"
Cohesion: 0.14
Nodes (8): BoundingBox, Font, FontTables, Glyph, opentype.js, Os2Table, Path, PathCommand

### Community 35 - "keychain/build.ts"
Cohesion: 0.11
Nodes (40): dropSlivers(), filletProfile(), roundedTopPrism(), hasThinStrokes(), missingCharacters(), Body, box2(), build() (+32 more)

### Community 36 - "params/types.ts"
Cohesion: 0.13
Nodes (12): opentype.js, KernelError, RawMesh, BuildCtx, Params, Unit, built(), ctxFor() (+4 more)

### Community 37 - "params/types.ts"
Cohesion: 0.36
Nodes (8): Omitted, Base, BoolParam, ChoiceParam, ColorParam, FontParam, NumberParam, TextParam

### Community 38 - "wallclock/schema.ts"
Cohesion: 0.21
Nodes (11): num(), clockGroups, clockParams, craterGroups, craterParams, faceThicknessParam(), HAND_SETS, HandSet (+3 more)

### Community 40 - "building.test.ts"
Cohesion: 0.11
Nodes (16): ctxFor(), derived(), issuesOf(), paramsWith(), loadFont(), ctxFor(), errorsOf(), paramsWith() (+8 more)

### Community 42 - "README Generators Overview"
Cohesion: 0.31
Nodes (5): 3D Print Generator, Building miniature generator, Key clicker generator, Mobile suit hangar generator, MS cage generator

### Community 43 - "trace.test.ts"
Cohesion: 0.09
Nodes (35): DX, DY, ringAreaAbs(), traceContours(), despeckle(), hasAlpha(), inkCount(), looksLikeTile() (+27 more)

### Community 46 - ".export3mf"
Cohesion: 0.17
Nodes (5): download(), safeFilename(), VectorExport, basePartId(), stlMeshOf()

### Community 47 - "imagetrace/schema.ts"
Cohesion: 0.10
Nodes (9): image(), imageTraceGroups, imageTraceParams, background, logoKeychainGroups, logoKeychainParams, TRACE_IDS, traceParams (+1 more)

### Community 48 - "Shelf Schema"
Cohesion: 0.36
Nodes (6): hasBack(), isModular(), isShelf(), isWall(), pinned(), V

### Community 49 - "3MF Export Typings"
Cohesion: 0.25
Nodes (5): Child3MF, FileForRelThumbnail, Header, @jscadui/3mf-export, Mesh3MF

### Community 50 - "App Architecture Concepts"
Cohesion: 0.29
Nodes (3): index.html app shell (sidebar + viewport), Model picker (generator front page), URL permalink state

### Community 51 - "2D Pipeline Concepts"
Cohesion: 0.29
Nodes (4): Clipper2 2D kernel / offset, Image to SVG generator (crack-following tracer), NonZero fill rule, Pattern generator (pitch and web)

### Community 52 - "Lettering Design Rules"
Cohesion: 0.33
Nodes (3): Lettering keychain generator, Name tag generator, Piece-count assertions in npm test

### Community 54 - "backWallBody"
Cohesion: 0.38
Nodes (6): bar(), framedBays(), M, rect(), RELIEF_MAX, ReliefLayer

### Community 56 - "choice"
Cohesion: 0.57
Nodes (6): choice(), int(), hookSet(), on(), placement(), V

### Community 61 - "pegboard/build.ts"
Cohesion: 0.08
Nodes (58): Accessory, HookStyle, build(), colours(), guideExport(), hardwareLine(), PALETTES, place() (+50 more)

### Community 62 - "coerceAll"
Cohesion: 0.16
Nodes (18): coerce(), coerceAll(), defaultsOf(), paramsWith(), paramsWith(), paramsWith(), paramsWith(), paramsWith() (+10 more)

### Community 63 - "pegfit.test.ts"
Cohesion: 0.27
Nodes (10): pegboardGenerator, Derived, PEG_FIT, disc(), escapes(), P, profiles(), rect() (+2 more)

### Community 64 - "mscage.test.ts"
Cohesion: 0.39
Nodes (5): built(), ctxFor(), issuesOf(), paramsWith(), solidOf()

### Community 65 - "solid.ts"
Cohesion: 0.20
Nodes (23): buildClawChain(), buildClawHub(), buildTalon(), buildTalonPin(), clawLayout(), place(), talonAxis(), talonLugs() (+15 more)

### Community 66 - "armPose"
Cohesion: 0.42
Nodes (9): add(), armPose(), buildClaw(), buildForearm(), buildUpperArm(), buildWrist(), jointHoleAt(), link() (+1 more)

### Community 67 - "manifold-3d"
Cohesion: 0.11
Nodes (15): manifold-3d, vitest, BuildResult, FONT_IDS, fonts, kernel(), ctxFor(), twoBlobs (+7 more)

### Community 70 - "ParamSpec"
Cohesion: 0.11
Nodes (6): text(), ParamGroup, ParamSpec, SIZE_SCALE, SIZE_SCALED, baseParams

## Ambiguous Edges - Review These
- `Bundled fonts (OFL / Apache-2.0)` → `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md · relation: references

## Knowledge Gaps
- **12 isolated node(s):** `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)`, `Bowlby One SC license (Vernon Adams, OFL)`, `Changa One license (Eduardo Tunni, OFL)` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 316 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `manifold-3d` connect `manifold-3d` to `mob.ts`, `mscage/parts.ts`, `drawer/build.ts`, `Hangar Dimensions`, `Pattern Geometry`, `Shelf Generator`, `serialize`, `hangar/build.ts`, `roundedRect`, `facade.ts`, `nametag/build.ts`, `Building Roof`, `roundedRect`, `Building Geometry Constants`, `building.test.ts`, `Hangar Ceiling`, `textSolid.ts`, `package.json`, `keychain/build.ts`, `params/types.ts`, `building.test.ts`, `trace.test.ts`, `backWallBody`, `pegboard/build.ts`, `coerceAll`, `mscage.test.ts`, `solid.ts`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mob.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `Params` connect `params/types.ts` to `mob.ts`, `mscage/parts.ts`, `drawer/build.ts`, `Hangar Dimensions`, `Pattern Geometry`, `Shelf Generator`, `serialize`, `hangar/build.ts`, `ui/panel.ts`, `app.ts`, `nametag/build.ts`, `App`, `Building Geometry Constants`, `building.test.ts`, `Building Schema`, `keychain/build.ts`, `wallclock/schema.ts`, `building.test.ts`, `trace.test.ts`, `pegboard/build.ts`, `coerceAll`, `pegfit.test.ts`, `mscage.test.ts`, `manifold-3d`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `mscage/parts.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09603729603729604 - nodes in this community are weakly interconnected._
- **Why does `App` connect `App` to `manifold-3d`, `params/types.ts`, `ui/panel.ts`, `Generator`, `app.ts`, `.export3mf`, `3D Viewer`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Bundled fonts (OFL / Apache-2.0)` and `Rubik Spray Paint license (Rubik Filtered, OFL)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._