# Graph Report - 3d-generator  (2026-11-11)

## Corpus Check
- 148 files · ~245,907 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .ttf 7, .woff 5, (none) 1)

## Summary
- 1592 nodes · 5159 edges · 69 communities (61 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2b45d0d7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keyclicker/build.ts
- mscage/parts.ts
- flatten.ts
- Hangar Dimensions
- Pattern Geometry
- Shelf Generator
- drawer/build.ts
- ImageStore
- Building Plan And Rooftop
- hangar/build.ts
- ui/panel.ts
- Building Build And Cladding
- Generator
- storey.ts
- Hangar Bridge And Tower
- Building Facade
- Hangar Boom And House
- nametag/build.ts
- Permalink And Presets
- keychain/schema.ts
- Building Roof
- 3D Viewer
- roundedRect
- Building Geometry Constants
- TypeScript Config
- logokeychain/build.ts
- Shared Param Helpers
- Hangar Ceiling
- Font Licences
- artwork.ts
- Building Schema
- textSolid.ts
- manifold-3d
- package.json
- OpenType Typings
- keychain/build.ts
- roundedRect
- params/types.ts
- wallclock/build.ts
- Pattern Schema
- logokeychain.test.ts
- nametag/build.ts
- README Generators Overview
- mob.ts
- pegboard.test.ts
- Kernel Design Constraints
- app.ts
- imagetrace/schema.ts
- Shelf Schema
- 3MF Export Typings
- App Architecture Concepts
- 2D Pipeline Concepts
- Lettering Design Rules
- trace.ts
- backWallBody
- bridges.ts
- serialize
- hangar.test.ts
- Export Formats
- Graphify Rules
- 3MF Content Types
- pegboard/build.ts
- coerceAll
- box
- cladding.ts
- FontRegistry
- manifold.ts
- ParamSpec
- nametag/schema.ts

## God Nodes (most connected - your core abstractions)
1. `App` - 67 edges
2. `manifold-3d` - 66 edges
3. `Params` - 55 edges
4. `coerceAll()` - 48 edges
5. `roundedRect()` - 45 edges
6. `defaultsOf()` - 45 edges
7. `build()` - 43 edges
8. `serialize()` - 39 edges
9. `BuildCtx` - 38 edges
10. `rect()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Bundled fonts (OFL / Apache-2.0)` --references--> `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md → public/fonts/LICENSE-rubik-spray-paint.txt
- `twoParts()` --calls--> `serialize()`  [EXTRACTED]
  test/export3mf.test.ts → src/core/kernel/serialize.ts
- `paramsWith()` --calls--> `defaultsOf()`  [EXTRACTED]
  test/building.test.ts → src/core/params/validate.ts
- `paramsWith()` --calls--> `defaultsOf()`  [EXTRACTED]
  test/drawer.test.ts → src/core/params/validate.ts
- `paramsWith()` --calls--> `defaultsOf()`  [EXTRACTED]
  test/hangar.test.ts → src/core/params/validate.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **NonZero fill rule shared by font, image trace and pattern pipelines** — readme_opentype_bypass, readme_image_to_svg, readme_pattern_generator, readme_nonzero_fill_rule [EXTRACTED 1.00]
- **Manifold kernel constraints and workarounds** — readme_manifold_3d_kernel, readme_prismatic_or_axisymmetric, readme_softprism, readme_tapered_extrude, readme_warp_handedness, readme_pitched_roof_halfspaces [INFERRED 0.85]

## Communities (69 total, 8 thin omitted)

### Community 0 - "keyclicker/build.ts"
Cohesion: 0.16
Nodes (20): build(), keyClickerGenerator, readouts(), validate(), BodyPiece, derive(), Derived, keyPos() (+12 more)

### Community 1 - "mscage/parts.ts"
Cohesion: 0.08
Nodes (65): build(), clawOf(), fits(), fmt(), msCageGenerator, readouts(), validate(), BACK_T (+57 more)

### Community 2 - "flatten.ts"
Cohesion: 0.26
Nodes (9): EmptyTraceError, sectionFromRings(), transformCommands(), xsec(), commandsToRings(), PathCommand, ringArea(), segsFor() (+1 more)

### Community 3 - "Hangar Dimensions"
Cohesion: 0.07
Nodes (48): ARM_PIN, BOOM_H, BOOM_HALF, BOOM_V, BOSS_H, BRIDGE_T, BRIDGE_W, CAB_D (+40 more)

### Community 4 - "Pattern Geometry"
Cohesion: 0.08
Nodes (56): boundsOf(), DxfLayer, DxfOptions, num(), pair(), sanitizeLayer(), writeDxf(), ccw() (+48 more)

### Community 5 - "Shelf Generator"
Cohesion: 0.09
Nodes (43): build(), buildBacker(), buildCluster(), buildModule(), buildPin(), cavity(), cornerAngle(), cornerR() (+35 more)

### Community 6 - "drawer/build.ts"
Cohesion: 0.12
Nodes (30): buildBin(), buildClip(), clipNotches(), clipStations(), labelTab(), scoop(), shell(), build() (+22 more)

### Community 7 - "ImageStore"
Cohesion: 0.22
Nodes (5): decodeImageFile(), Drawable, ImageStore, loadDrawable(), StoredBitmap

### Community 8 - "Building Plan And Rooftop"
Cohesion: 0.23
Nodes (20): rng(), area(), centredCore(), clamp(), coreEnclosure(), cornerAreas(), cornerCore(), cornerCoreWalls() (+12 more)

### Community 9 - "hangar/build.ts"
Cohesion: 0.11
Nodes (36): build(), clawOf(), fmt(), PRINT_ARM_FLAT, PRINT_ARM_PIN, PRINT_FLIPPED, PRINT_FRONT_UP, PRINT_NEG_X_UP (+28 more)

### Community 10 - "ui/panel.ts"
Cohesion: 0.12
Nodes (15): Issue, ParamValue, isVisible(), FontEntry, blit(), el(), fmt(), INK (+7 more)

### Community 11 - "Building Build And Cladding"
Cohesion: 0.15
Nodes (36): build(), CLADDING_WORDS, overallSize(), platesFor(), readouts(), SCREEN_WORDS, suggestScale(), validate() (+28 more)

### Community 13 - "storey.ts"
Cohesion: 0.18
Nodes (26): roofAccess(), buildRoof(), faces(), shelfClip(), windowCentres(), archHead(), bladeSigns(), buildStorey() (+18 more)

### Community 14 - "Hangar Bridge And Tower"
Cohesion: 0.12
Nodes (29): box(), buildBase(), buildBridge(), buildCatwalkLegs(), buildGlass(), buildPin(), buildPipes(), buildRailing() (+21 more)

### Community 15 - "Building Facade"
Cohesion: 0.27
Nodes (22): awning(), balcony(), balconyLimit(), bandSolid(), Board, box(), canopy(), FacadeWork (+14 more)

### Community 16 - "Hangar Boom And House"
Cohesion: 0.15
Nodes (30): boomBlade(), buildArmPin(), buildBoom(), buildBoomPin(), buildCabGlass(), buildHeaderStripes(), buildHouse(), buildHouseLights() (+22 more)

### Community 17 - "nametag/build.ts"
Cohesion: 0.18
Nodes (16): ellipse(), ngon(), pill(), BODY, bubbleSection(), Circle, CLOUD_DOME, CLOUD_ENDS (+8 more)

### Community 18 - "Permalink And Presets"
Cohesion: 0.14
Nodes (5): Params, encodeParams(), findGenerator(), generatorById(), App

### Community 20 - "Building Roof"
Cohesion: 0.14
Nodes (33): screenRecess(), screenSolid(), bulkhead(), cornice(), flatRoof(), flatRoofTop(), guardRail(), hasParapet() (+25 more)

### Community 21 - "3D Viewer"
Cohesion: 0.15
Nodes (3): div(), printable(), Viewer

### Community 22 - "roundedRect"
Cohesion: 0.34
Nodes (22): backPlate(), buildCableHolder(), buildContainer(), buildController(), buildHeadphone(), buildHook(), buildPhoneStand(), buildShelf() (+14 more)

### Community 23 - "Building Geometry Constants"
Cohesion: 0.10
Nodes (23): buildingGenerator, BED_MM, Cladding, derive(), Derived, FT_MM, IN_MM, Joint (+15 more)

### Community 24 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, exactOptionalPropertyTypes, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+10 more)

### Community 25 - "logokeychain/build.ts"
Cohesion: 0.18
Nodes (22): commandsToPathData(), escapeXml(), n(), ringsToSvg(), SvgOptions, segmentsForRadius(), build(), counterCount() (+14 more)

### Community 26 - "Shared Param Helpers"
Cohesion: 0.16
Nodes (17): bool(), choice(), color(), hasBridge(), hasCatwalk(), hasJib(), hasTower(), V (+9 more)

### Community 27 - "Hangar Ceiling"
Cohesion: 0.26
Nodes (16): box(), buildCeiling(), buildColumn(), ceilingGrid(), ceilingPegs(), columnAt(), columnSocket(), extent() (+8 more)

### Community 28 - "Font Licences"
Cohesion: 0.20
Nodes (12): Architects Daughter license (Kimberly Geswein, OFL), Bebas Neue license (OFL), Bowlby One SC license (Vernon Adams, OFL), Changa One license (Eduardo Tunni, OFL), Inter license (OFL), Nunito license (OFL), Oi! license (OFL), Pacifico license (OFL) (+4 more)

### Community 29 - "artwork.ts"
Cohesion: 0.26
Nodes (10): DX, DY, TraceResult, Background, DiagonalPolicy, Mask, MaskOptions, MaskSource (+2 more)

### Community 30 - "Building Schema"
Cohesion: 0.15
Nodes (8): STANDARD_SCALES, buildingGroups, buildingParams, groundKind(), SCALE_NOTE, trait(), windowKind(), traitsOf()

### Community 31 - "textSolid.ts"
Cohesion: 0.20
Nodes (16): taperedExtrude(), DEFAULT_TOLERANCE, EmptyTextError, fontSizeForCapHeight(), isControl(), layoutLine(), measureTextWidth(), multilineTextOutline() (+8 more)

### Community 32 - "manifold-3d"
Cohesion: 0.10
Nodes (19): manifold-3d, vitest, ctxFor(), twoParts(), FONT_IDS, fonts, kernel(), loadFont() (+11 more)

### Community 33 - "package.json"
Cohesion: 0.05
Nodes (49): dependencies, fflate@0.8.3, @jscadui/3mf-export@0.5.0, manifold-3d@3.5.3, opentype.js@2.0.0, three@0.185.1, devDependencies, @fontsource/bebas-neue@^5.3.0 (+41 more)

### Community 34 - "OpenType Typings"
Cohesion: 0.14
Nodes (8): BoundingBox, Font, FontTables, Glyph, opentype.js, Os2Table, Path, PathCommand

### Community 35 - "keychain/build.ts"
Cohesion: 0.16
Nodes (27): dropSlivers(), filletProfile(), BuildResult, hasThinStrokes(), Body, box2(), build(), buildInitial() (+19 more)

### Community 36 - "roundedRect"
Cohesion: 0.29
Nodes (15): roundedRect(), addLoop(), bodyFootprint(), buildBase(), buildPost(), chamferedBox(), keyOpening(), buildKeycap() (+7 more)

### Community 37 - "params/types.ts"
Cohesion: 0.38
Nodes (10): Omitted, Base, BoolParam, ChoiceParam, ColorParam, FontParam, ImageParam, NumberParam (+2 more)

### Community 38 - "wallclock/build.ts"
Cohesion: 0.14
Nodes (28): build(), buildBody(), clothSolid(), cuts(), fmt(), readouts(), rings(), validate() (+20 more)

### Community 40 - "logokeychain.test.ts"
Cohesion: 0.12
Nodes (12): ImageEntry, imageId(), ImageRegistry, Bitmap, logoKeychainGenerator, ctxFor(), paramsWith(), twoBlobs (+4 more)

### Community 41 - "nametag/build.ts"
Cohesion: 0.18
Nodes (18): slot(), missingCharacters(), build(), frameRing(), holeSection(), lines(), measureFor(), secondLineText() (+10 more)

### Community 42 - "README Generators Overview"
Cohesion: 0.31
Nodes (5): 3D Print Generator, Building miniature generator, Key clicker generator, Mobile suit hangar generator, MS cage generator

### Community 43 - "mob.ts"
Cohesion: 0.14
Nodes (18): BuildCtx, build(), FACE_FORWARD, keyParams(), keyringChannel(), mobClickerGenerator, mobDerived(), mobGroups (+10 more)

### Community 44 - "pegboard.test.ts"
Cohesion: 0.18
Nodes (14): pegboardGenerator, derive(), built(), ctxFor(), errorsOf(), paramsWith(), derived(), disc() (+6 more)

### Community 46 - "app.ts"
Cohesion: 0.08
Nodes (21): fflate, asMesh(), plateCount(), plateDir(), write3mfBundle(), writeStlBundle(), download(), safeFilename() (+13 more)

### Community 47 - "imagetrace/schema.ts"
Cohesion: 0.10
Nodes (9): image(), ParamGroup, imageTraceGroups, imageTraceParams, background, logoKeychainGroups, logoKeychainParams, TRACE_IDS (+1 more)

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

### Community 53 - "trace.ts"
Cohesion: 0.18
Nodes (22): ringAreaAbs(), traceContours(), despeckle(), hasAlpha(), inkCount(), looksLikeTile(), mixedOpaque(), outsidePaper() (+14 more)

### Community 54 - "backWallBody"
Cohesion: 0.18
Nodes (13): trackTop(), backWallBody(), headerHalf(), headerProfile(), prismXZ(), prismYZ(), topRailProfile(), bar() (+5 more)

### Community 55 - "bridges.ts"
Cohesion: 0.48
Nodes (6): bridgeLoose(), closestOnSegment(), extent(), nearestPair(), Pt, tieBar()

### Community 56 - "serialize"
Cohesion: 0.29
Nodes (8): stlByteLength(), deinterleave(), serialize(), KernelError, RawMesh, assembledToBufferGeometry(), laidOutToBufferGeometry(), toBufferGeometry()

### Community 57 - "hangar.test.ts"
Cohesion: 0.24
Nodes (10): hangarGenerator, derive(), buildTower(), member(), towerLadder(), built(), ctxFor(), errorsOf() (+2 more)

### Community 61 - "pegboard/build.ts"
Cohesion: 0.08
Nodes (57): Accessory, HookStyle, build(), colours(), guideExport(), hardwareLine(), PALETTES, place() (+49 more)

### Community 62 - "coerceAll"
Cohesion: 0.17
Nodes (16): changedFromDefaults(), coerce(), coerceAll(), decodeHash(), defaultsOf(), isContent(), styleOf(), imageTraceGenerator (+8 more)

### Community 63 - "box"
Cohesion: 0.17
Nodes (28): guardRail(), buildClawChain(), buildClawHub(), buildTalon(), buildTalonPin(), clawLayout(), place(), talonAxis() (+20 more)

### Community 64 - "cladding.ts"
Cohesion: 0.31
Nodes (10): claddingCutter(), claddingSize(), claddingTooThin(), faceSection(), grooveDepth(), panelJoints(), Pattern, PATTERNS (+2 more)

### Community 65 - "FontRegistry"
Cohesion: 0.20
Nodes (3): opentype.js, BUNDLED_FONTS, FontRegistry

### Community 66 - "manifold.ts"
Cohesion: 0.29
Nodes (5): initKernel(), warmKernel(), withArena(), sidebar, viewport

### Community 68 - "ParamSpec"
Cohesion: 0.29
Nodes (9): int(), num(), ParamSpec, hookSet(), on(), pegboardGroups, pegboardParams, placement() (+1 more)

## Ambiguous Edges - Review These
- `Bundled fonts (OFL / Apache-2.0)` → `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md · relation: references

## Knowledge Gaps
- **12 isolated node(s):** `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)`, `Bowlby One SC license (Vernon Adams, OFL)`, `Changa One license (Eduardo Tunni, OFL)` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 304 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `manifold-3d` connect `manifold-3d` to `keyclicker/build.ts`, `mscage/parts.ts`, `flatten.ts`, `Hangar Dimensions`, `Pattern Geometry`, `Shelf Generator`, `drawer/build.ts`, `hangar/build.ts`, `Building Build And Cladding`, `storey.ts`, `Building Facade`, `nametag/build.ts`, `Building Roof`, `roundedRect`, `Building Geometry Constants`, `logokeychain/build.ts`, `Hangar Ceiling`, `artwork.ts`, `textSolid.ts`, `package.json`, `keychain/build.ts`, `roundedRect`, `params/types.ts`, `wallclock/build.ts`, `logokeychain.test.ts`, `nametag/build.ts`, `mob.ts`, `pegboard.test.ts`, `app.ts`, `trace.ts`, `backWallBody`, `bridges.ts`, `serialize`, `hangar.test.ts`, `pegboard/build.ts`, `coerceAll`, `box`, `cladding.ts`, `manifold.ts`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **What connects `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mscage/parts.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08294209702660407 - nodes in this community are weakly interconnected._
- **Why does `Params` connect `Permalink And Presets` to `keyclicker/build.ts`, `mscage/parts.ts`, `Hangar Dimensions`, `Pattern Geometry`, `Shelf Generator`, `drawer/build.ts`, `hangar/build.ts`, `ui/panel.ts`, `Building Build And Cladding`, `Building Geometry Constants`, `logokeychain/build.ts`, `artwork.ts`, `Building Schema`, `manifold-3d`, `keychain/build.ts`, `params/types.ts`, `wallclock/build.ts`, `logokeychain.test.ts`, `nametag/build.ts`, `mob.ts`, `pegboard.test.ts`, `app.ts`, `trace.ts`, `hangar.test.ts`, `pegboard/build.ts`, `coerceAll`, `ParamSpec`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `Hangar Dimensions` be split into smaller, more focused modules?**
  _Cohesion score 0.07265306122448979 - nodes in this community are weakly interconnected._
- **Why does `App` connect `Permalink And Presets` to `manifold.ts`, `keychain/build.ts`, `ui/panel.ts`, `Generator`, `app.ts`, `3D Viewer`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Bundled fonts (OFL / Apache-2.0)` and `Rubik Spray Paint license (Rubik Filtered, OFL)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._