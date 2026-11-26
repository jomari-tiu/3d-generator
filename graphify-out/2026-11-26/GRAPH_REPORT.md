# Graph Report - 3d-generator  (2026-11-26)

## Corpus Check
- 151 files · ~252,468 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .ttf 8, .woff 5, (none) 1)

## Summary
- 1630 nodes · 5301 edges · 73 communities (66 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 138 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2b45d0d7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- params/types.ts
- mscage/parts.ts
- drawer/build.ts
- Hangar Dimensions
- Pattern Geometry
- Shelf Generator
- serialize
- ImageStore
- Building Plan And Rooftop
- hangar/build.ts
- ui/panel.ts
- Building Build And Cladding
- Generator
- flatten.ts
- Hangar Bridge And Tower
- facade.ts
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
- generators/registry.ts
- Building Schema
- textSolid.ts
- BuildCtx
- package.json
- OpenType Typings
- keychain/build.ts
- roundedRect
- params/types.ts
- wallclock/schema.ts
- Pattern Schema
- logokeychain.test.ts
- nametag/build.ts
- README Generators Overview
- pattern/build.ts
- pegboard.test.ts
- Kernel Design Constraints
- .export3mf
- imagetrace/schema.ts
- Shelf Schema
- 3MF Export Typings
- App Architecture Concepts
- 2D Pipeline Concepts
- Lettering Design Rules
- trace.test.ts
- relief.ts
- tagShape.ts
- Params
- hangar.test.ts
- Export Formats
- Graphify Rules
- 3MF Content Types
- pegboard/build.ts
- app.ts
- storey.ts
- mscage/build.ts
- solid.ts
- mob.test.ts
- cladding.ts
- ParamSpec
- Bitmap
- keyclicker/schema.ts
- armPose
- pattern.test.ts

## God Nodes (most connected - your core abstractions)
1. `manifold-3d` - 69 edges
2. `App` - 67 edges
3. `Params` - 57 edges
4. `coerceAll()` - 47 edges
5. `roundedRect()` - 45 edges
6. `defaultsOf()` - 44 edges
7. `build()` - 43 edges
8. `serialize()` - 42 edges
9. `BuildCtx` - 39 edges
10. `Generator` - 32 edges

## Surprising Connections (you probably didn't know these)
- `Bundled fonts (OFL / Apache-2.0)` --references--> `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md → public/fonts/LICENSE-rubik-spray-paint.txt
- `sumAreas()` --calls--> `signedArea()`  [EXTRACTED]
  test/pattern.test.ts → src/core/pattern/geom.ts
- `derived()` --calls--> `derive()`  [EXTRACTED]
  test/wasd.test.ts → src/generators/keyclicker/geometry.ts
- `paramsWith()` --calls--> `coerceAll()`  [EXTRACTED]
  test/wasd.test.ts → src/core/params/validate.ts
- `paramsWith()` --calls--> `defaultsOf()`  [EXTRACTED]
  test/wasd.test.ts → src/core/params/validate.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **NonZero fill rule shared by font, image trace and pattern pipelines** — readme_opentype_bypass, readme_image_to_svg, readme_pattern_generator, readme_nonzero_fill_rule [EXTRACTED 1.00]
- **Manifold kernel constraints and workarounds** — readme_manifold_3d_kernel, readme_prismatic_or_axisymmetric, readme_softprism, readme_tapered_extrude, readme_warp_handedness, readme_pitched_roof_halfspaces [INFERRED 0.85]

## Communities (73 total, 7 thin omitted)

### Community 0 - "params/types.ts"
Cohesion: 0.11
Nodes (29): build(), keyClickerGenerator, readouts(), validate(), BodyPiece, derive(), Derived, keyPos() (+21 more)

### Community 1 - "mscage/parts.ts"
Cohesion: 0.11
Nodes (45): BACK_T, CABIN_D, CABIN_H, COLUMN, DECK_T, Derived, FRONT_STRIP, PEG (+37 more)

### Community 2 - "drawer/build.ts"
Cohesion: 0.17
Nodes (26): buildBin(), buildClip(), clipNotches(), clipStations(), labelTab(), scoop(), shell(), build() (+18 more)

### Community 3 - "Hangar Dimensions"
Cohesion: 0.07
Nodes (48): ARM_PIN, BOOM_H, BOOM_HALF, BOOM_V, BOSS_H, BRIDGE_T, BRIDGE_W, CAB_D (+40 more)

### Community 4 - "Pattern Geometry"
Cohesion: 0.14
Nodes (37): ccw(), circle(), circleSegments(), clipHalfPlane(), dedupe(), insetConvex(), latticeRange(), mulberry32() (+29 more)

### Community 5 - "Shelf Generator"
Cohesion: 0.11
Nodes (38): build(), buildBacker(), buildCluster(), buildModule(), buildPin(), cavity(), cornerAngle(), cornerR() (+30 more)

### Community 6 - "serialize"
Cohesion: 0.06
Nodes (68): fflate, asMesh(), plateCount(), plateDir(), write3mfBundle(), writeStlBundle(), stlByteLength(), writeBinarySTL() (+60 more)

### Community 8 - "Building Plan And Rooftop"
Cohesion: 0.23
Nodes (20): rng(), area(), centredCore(), clamp(), coreEnclosure(), cornerAreas(), cornerCore(), cornerCoreWalls() (+12 more)

### Community 9 - "hangar/build.ts"
Cohesion: 0.12
Nodes (33): build(), clawOf(), fmt(), PRINT_ARM_FLAT, PRINT_ARM_PIN, PRINT_FLIPPED, PRINT_FRONT_UP, PRINT_NEG_X_UP (+25 more)

### Community 10 - "ui/panel.ts"
Cohesion: 0.08
Nodes (16): ParamValue, isVisible(), BUNDLED_FONTS, FontEntry, FontRegistry, blit(), el(), fmt() (+8 more)

### Community 11 - "Building Build And Cladding"
Cohesion: 0.15
Nodes (36): build(), CLADDING_WORDS, overallSize(), platesFor(), readouts(), SCREEN_WORDS, suggestScale(), validate() (+28 more)

### Community 13 - "flatten.ts"
Cohesion: 0.21
Nodes (12): EmptyTraceError, sectionFromRings(), dpChain(), segDist(), simplifyRing(), SmoothOptions, transformCommands(), commandsToRings() (+4 more)

### Community 14 - "Hangar Bridge And Tower"
Cohesion: 0.11
Nodes (32): box(), buildBridge(), buildCatwalkLegs(), buildGlass(), buildPin(), buildPipes(), buildRailing(), buildRoofRailing() (+24 more)

### Community 15 - "facade.ts"
Cohesion: 0.27
Nodes (22): awning(), balcony(), balconyLimit(), bandSolid(), Board, box(), canopy(), FacadeWork (+14 more)

### Community 16 - "Hangar Boom And House"
Cohesion: 0.15
Nodes (30): backWallBody(), boomBlade(), buildBoom(), buildCabGlass(), buildHeaderStripes(), buildHouse(), buildHouseLights(), buildLeaf() (+22 more)

### Community 17 - "nametag/build.ts"
Cohesion: 0.18
Nodes (16): ellipse(), ngon(), pill(), BODY, bubbleSection(), Circle, CLOUD_DOME, CLOUD_ENDS (+8 more)

### Community 18 - "Permalink And Presets"
Cohesion: 0.16
Nodes (5): changedFromDefaults(), decodeHash(), encodeParams(), generatorById(), App

### Community 19 - "keychain/schema.ts"
Cohesion: 0.19
Nodes (6): isRaisedTag(), isSeparateTag(), isTag(), isWavyTag(), keychainGroups, keychainParams

### Community 20 - "Building Roof"
Cohesion: 0.14
Nodes (33): screenRecess(), screenSolid(), bulkhead(), cornice(), flatRoof(), flatRoofTop(), guardRail(), hasParapet() (+25 more)

### Community 21 - "3D Viewer"
Cohesion: 0.13
Nodes (3): div(), printable(), Viewer

### Community 22 - "roundedRect"
Cohesion: 0.28
Nodes (26): filletProfile(), backPlate(), buildCableHolder(), buildContainer(), buildController(), buildHeadphone(), buildHook(), buildPhoneStand() (+18 more)

### Community 23 - "Building Geometry Constants"
Cohesion: 0.10
Nodes (23): buildingGenerator, BED_MM, Cladding, derive(), Derived, FT_MM, IN_MM, Joint (+15 more)

### Community 24 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, exactOptionalPropertyTypes, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+10 more)

### Community 25 - "logokeychain/build.ts"
Cohesion: 0.21
Nodes (17): segmentsForRadius(), bridgeLoose(), closestOnSegment(), extent(), nearestPair(), Pt, tieBar(), Body (+9 more)

### Community 26 - "Shared Param Helpers"
Cohesion: 0.13
Nodes (19): bool(), color(), ParamGroup, hangarGroups, hangarParams, hasBridge(), hasCatwalk(), hasJib() (+11 more)

### Community 27 - "Hangar Ceiling"
Cohesion: 0.26
Nodes (16): box(), buildCeiling(), buildColumn(), ceilingGrid(), ceilingPegs(), columnAt(), columnSocket(), extent() (+8 more)

### Community 28 - "Font Licences"
Cohesion: 0.20
Nodes (12): Architects Daughter license (Kimberly Geswein, OFL), Bebas Neue license (OFL), Bowlby One SC license (Vernon Adams, OFL), Changa One license (Eduardo Tunni, OFL), Inter license (OFL), Nunito license (OFL), Oi! license (OFL), Pacifico license (OFL) (+4 more)

### Community 29 - "generators/registry.ts"
Cohesion: 0.20
Nodes (8): isContent(), styleOf(), hangarGenerator, keychainGenerator, logoKeychainGenerator, patternGenerator, GENERATORS, ctxFor()

### Community 30 - "Building Schema"
Cohesion: 0.15
Nodes (8): STANDARD_SCALES, buildingGroups, buildingParams, groundKind(), SCALE_NOTE, trait(), windowKind(), traitsOf()

### Community 31 - "textSolid.ts"
Cohesion: 0.20
Nodes (16): xsec(), DEFAULT_TOLERANCE, EmptyTextError, fontSizeForCapHeight(), isControl(), layoutLine(), measureTextWidth(), multilineTextOutline() (+8 more)

### Community 32 - "BuildCtx"
Cohesion: 0.33
Nodes (4): BuildCtx, ctxFor(), derived(), paramsWith()

### Community 33 - "package.json"
Cohesion: 0.05
Nodes (49): dependencies, fflate@0.8.3, @jscadui/3mf-export@0.5.0, manifold-3d@3.5.3, opentype.js@2.0.0, three@0.185.1, devDependencies, @fontsource/bebas-neue@^5.3.0 (+41 more)

### Community 34 - "OpenType Typings"
Cohesion: 0.14
Nodes (8): BoundingBox, Font, FontTables, Glyph, opentype.js, Os2Table, Path, PathCommand

### Community 35 - "keychain/build.ts"
Cohesion: 0.15
Nodes (30): dropSlivers(), roundedTopPrism(), hasThinStrokes(), missingCharacters(), Body, box2(), build(), buildInitial() (+22 more)

### Community 36 - "roundedRect"
Cohesion: 0.30
Nodes (15): roundedRect(), taperedExtrude(), addLoop(), bodyFootprint(), buildBase(), buildPost(), chamferedBox(), keyOpening() (+7 more)

### Community 37 - "params/types.ts"
Cohesion: 0.33
Nodes (9): Omitted, Base, BoolParam, ChoiceParam, ColorParam, FontParam, ImageParam, NumberParam (+1 more)

### Community 38 - "wallclock/schema.ts"
Cohesion: 0.21
Nodes (11): num(), clockGroups, clockParams, craterGroups, craterParams, faceThicknessParam(), HAND_SETS, HandSet (+3 more)

### Community 40 - "logokeychain.test.ts"
Cohesion: 0.11
Nodes (15): manifold-3d, opentype.js, vitest, font(), BuildResult, Unit, wallClockGenerator, craterClockGenerator (+7 more)

### Community 41 - "nametag/build.ts"
Cohesion: 0.21
Nodes (16): slot(), build(), frameRing(), holeSection(), lines(), measureFor(), nameTagGenerator, secondLineText() (+8 more)

### Community 42 - "README Generators Overview"
Cohesion: 0.31
Nodes (5): 3D Print Generator, Building miniature generator, Key clicker generator, Mobile suit hangar generator, MS cage generator

### Community 43 - "pattern/build.ts"
Cohesion: 0.17
Nodes (20): boundsOf(), DxfLayer, DxfOptions, num(), pair(), sanitizeLayer(), writeDxf(), commandsToPathData() (+12 more)

### Community 44 - "pegboard.test.ts"
Cohesion: 0.17
Nodes (10): pegboardGenerator, shelfGenerator, built(), ctxFor(), errorsOf(), paramsWith(), ctxFor(), errorsOf() (+2 more)

### Community 46 - ".export3mf"
Cohesion: 0.16
Nodes (6): download(), safeFilename(), VectorExport, basePartId(), button(), stlMeshOf()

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

### Community 53 - "trace.test.ts"
Cohesion: 0.12
Nodes (32): DX, DY, ringAreaAbs(), traceContours(), despeckle(), hasAlpha(), inkCount(), looksLikeTile() (+24 more)

### Community 54 - "relief.ts"
Cohesion: 0.38
Nodes (6): bar(), framedBays(), M, rect(), RELIEF_MAX, ReliefLayer

### Community 55 - "tagShape.ts"
Cohesion: 0.28
Nodes (7): pointAt(), roundedRectPath(), Segment, tagOutline(), TagShape, Vec, WaveSpec

### Community 56 - "Params"
Cohesion: 0.12
Nodes (22): Params, coerce(), coerceAll(), defaultsOf(), drawerOrganizerGenerator, paramsWith(), paramsWith(), errorsOf() (+14 more)

### Community 57 - "hangar.test.ts"
Cohesion: 0.48
Nodes (5): built(), ctxFor(), errorsOf(), paramsWith(), solidOf()

### Community 61 - "pegboard/build.ts"
Cohesion: 0.09
Nodes (55): Accessory, HookStyle, build(), colours(), guideExport(), hardwareLine(), PALETTES, place() (+47 more)

### Community 62 - "app.ts"
Cohesion: 0.09
Nodes (14): initKernel(), warmKernel(), withArena(), MAX_TRACE_PIXELS, findGenerator(), sidebar, viewport, SavedPresets (+6 more)

### Community 63 - "storey.ts"
Cohesion: 0.18
Nodes (26): roofAccess(), buildRoof(), faces(), shelfClip(), windowCentres(), archHead(), bladeSigns(), buildStorey() (+18 more)

### Community 64 - "mscage/build.ts"
Cohesion: 0.15
Nodes (31): build(), clawOf(), fits(), fmt(), msCageGenerator, readouts(), validate(), derive() (+23 more)

### Community 65 - "solid.ts"
Cohesion: 0.26
Nodes (12): addStairs(), box(), cylinderX(), P2, buildFlight(), buildStairFrame(), Flight, Landing (+4 more)

### Community 66 - "mob.test.ts"
Cohesion: 0.28
Nodes (7): mobClickerGenerator, Mob, MOBS, ctxFor(), paramsWith(), placed(), solidOf()

### Community 67 - "cladding.ts"
Cohesion: 0.31
Nodes (10): claddingCutter(), claddingSize(), claddingTooThin(), faceSection(), grooveDepth(), panelJoints(), Pattern, PATTERNS (+2 more)

### Community 68 - "ParamSpec"
Cohesion: 0.39
Nodes (8): choice(), int(), hookSet(), on(), pegboardGroups, pegboardParams, placement(), V

### Community 69 - "Bitmap"
Cohesion: 0.23
Nodes (4): ImageEntry, imageId(), ImageRegistry, Bitmap

### Community 70 - "keyclicker/schema.ts"
Cohesion: 0.13
Nodes (6): text(), ParamSpec, drawerGroups, drawerParams, nameTagGroups, nameTagParams

### Community 72 - "armPose"
Cohesion: 0.42
Nodes (9): add(), armPose(), buildClaw(), buildForearm(), buildUpperArm(), buildWrist(), jointHoleAt(), link() (+1 more)

### Community 73 - "pattern.test.ts"
Cohesion: 0.14
Nodes (11): ctxFor(), loadFont(), ctxFor(), ctxFor(), ctxFor(), ctxFor(), ctxFor(), paramsWith() (+3 more)

## Ambiguous Edges - Review These
- `Bundled fonts (OFL / Apache-2.0)` → `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md · relation: references

## Knowledge Gaps
- **12 isolated node(s):** `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)`, `Bowlby One SC license (Vernon Adams, OFL)`, `Changa One license (Eduardo Tunni, OFL)` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 309 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `manifold-3d` connect `logokeychain.test.ts` to `params/types.ts`, `mscage/parts.ts`, `drawer/build.ts`, `Hangar Dimensions`, `Shelf Generator`, `serialize`, `hangar/build.ts`, `Building Build And Cladding`, `flatten.ts`, `facade.ts`, `nametag/build.ts`, `Building Roof`, `roundedRect`, `Building Geometry Constants`, `logokeychain/build.ts`, `Hangar Ceiling`, `generators/registry.ts`, `textSolid.ts`, `BuildCtx`, `package.json`, `keychain/build.ts`, `roundedRect`, `nametag/build.ts`, `pattern/build.ts`, `pegboard.test.ts`, `trace.test.ts`, `relief.ts`, `tagShape.ts`, `Params`, `hangar.test.ts`, `pegboard/build.ts`, `app.ts`, `storey.ts`, `mscage/build.ts`, `solid.ts`, `mob.test.ts`, `cladding.ts`, `pattern.test.ts`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **What connects `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `params/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10512820512820513 - nodes in this community are weakly interconnected._
- **Why does `Params` connect `Params` to `params/types.ts`, `mscage/parts.ts`, `drawer/build.ts`, `Hangar Dimensions`, `Shelf Generator`, `serialize`, `hangar/build.ts`, `ui/panel.ts`, `Building Build And Cladding`, `Permalink And Presets`, `Building Geometry Constants`, `logokeychain/build.ts`, `generators/registry.ts`, `Building Schema`, `BuildCtx`, `keychain/build.ts`, `wallclock/schema.ts`, `logokeychain.test.ts`, `nametag/build.ts`, `pattern/build.ts`, `pegboard.test.ts`, `trace.test.ts`, `hangar.test.ts`, `pegboard/build.ts`, `app.ts`, `mscage/build.ts`, `mob.test.ts`, `pattern.test.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `mscage/parts.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10638297872340426 - nodes in this community are weakly interconnected._
- **Why does `App` connect `Permalink And Presets` to `logokeychain.test.ts`, `ui/panel.ts`, `Generator`, `.export3mf`, `3D Viewer`, `Params`, `app.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Bundled fonts (OFL / Apache-2.0)` and `Rubik Spray Paint license (Rubik Filtered, OFL)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._