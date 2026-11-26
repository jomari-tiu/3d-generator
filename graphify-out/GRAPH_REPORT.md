# Graph Report - 3d-generator  (2026-11-26)

## Corpus Check
- 151 files · ~253,038 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .ttf 8, .woff 5, (none) 1)

## Summary
- 1634 nodes · 5315 edges · 61 communities (54 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 138 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2b45d0d7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- roundedRect
- mscage/parts.ts
- drawer/build.ts
- Hangar Dimensions
- Pattern Geometry
- Shelf Generator
- serialize
- .onFontUpload
- Building Plan And Rooftop
- hangar/build.ts
- ui/panel.ts
- building/build.ts
- Generator
- main.ts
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
- Shared Param Helpers
- Hangar Ceiling
- Font Licences
- Building Schema
- textSolid.ts
- package.json
- OpenType Typings
- keychain/build.ts
- params/types.ts
- wallclock/schema.ts
- Pattern Schema
- manifold-3d
- nametag/build.ts
- README Generators Overview
- Kernel Design Constraints
- .export3mf
- imagetrace/schema.ts
- Shelf Schema
- 3MF Export Typings
- App Architecture Concepts
- 2D Pipeline Concepts
- Lettering Design Rules
- trace.test.ts
- backWallBody
- tagShape.ts
- pegfit.test.ts
- Export Formats
- Graphify Rules
- 3MF Content Types
- pegboard/build.ts
- app.ts
- storey.ts
- mscage.test.ts
- solid.ts
- ParamSpec
- keyclicker/schema.ts

## God Nodes (most connected - your core abstractions)
1. `App` - 69 edges
2. `manifold-3d` - 69 edges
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
- `keyX()` --calls--> `keyPos()`  [EXTRACTED]
  test/keyclicker.test.ts → src/generators/keyclicker/geometry.ts
- `derived()` --calls--> `derive()`  [EXTRACTED]
  test/building.test.ts → src/generators/building/geometry.ts
- `paramsWith()` --calls--> `coerceAll()`  [EXTRACTED]
  test/building.test.ts → src/core/params/validate.ts
- `paramsWith()` --calls--> `defaultsOf()`  [EXTRACTED]
  test/building.test.ts → src/core/params/validate.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **NonZero fill rule shared by font, image trace and pattern pipelines** — readme_opentype_bypass, readme_image_to_svg, readme_pattern_generator, readme_nonzero_fill_rule [EXTRACTED 1.00]
- **Manifold kernel constraints and workarounds** — readme_manifold_3d_kernel, readme_prismatic_or_axisymmetric, readme_softprism, readme_tapered_extrude, readme_warp_handedness, readme_pitched_roof_halfspaces [INFERRED 0.85]

## Communities (61 total, 7 thin omitted)

### Community 0 - "roundedRect"
Cohesion: 0.05
Nodes (82): commandsToPathData(), escapeXml(), n(), ringsToSvg(), SvgOptions, roundedRect(), segmentsForRadius(), taperedExtrude() (+74 more)

### Community 1 - "mscage/parts.ts"
Cohesion: 0.10
Nodes (51): build(), clawOf(), fits(), fmt(), readouts(), validate(), BACK_T, CABIN_D (+43 more)

### Community 2 - "drawer/build.ts"
Cohesion: 0.14
Nodes (27): buildBin(), buildClip(), clipNotches(), clipStations(), labelTab(), scoop(), shell(), build() (+19 more)

### Community 3 - "Hangar Dimensions"
Cohesion: 0.07
Nodes (48): ARM_PIN, BOOM_H, BOOM_HALF, BOOM_V, BOSS_H, BRIDGE_T, BRIDGE_W, CAB_D (+40 more)

### Community 4 - "Pattern Geometry"
Cohesion: 0.08
Nodes (55): boundsOf(), DxfLayer, DxfOptions, num(), pair(), sanitizeLayer(), writeDxf(), ccw() (+47 more)

### Community 5 - "Shelf Generator"
Cohesion: 0.10
Nodes (41): build(), buildBacker(), buildCluster(), buildModule(), buildPin(), cavity(), cornerAngle(), cornerR() (+33 more)

### Community 6 - "serialize"
Cohesion: 0.06
Nodes (66): fflate, asMesh(), CRLF, plateCount(), plateDir(), write3mfBundle(), write3mfFiles(), writeStlBundle() (+58 more)

### Community 7 - ".onFontUpload"
Cohesion: 0.16
Nodes (3): BUNDLED_FONTS, FontEntry, FontRegistry

### Community 8 - "Building Plan And Rooftop"
Cohesion: 0.17
Nodes (35): rng(), box(), buildRooftop(), clearOf(), deckSpan(), garden(), helipad(), overlaps() (+27 more)

### Community 9 - "hangar/build.ts"
Cohesion: 0.10
Nodes (40): build(), clawOf(), fmt(), hangarGenerator, PRINT_ARM_FLAT, PRINT_ARM_PIN, PRINT_FLIPPED, PRINT_FRONT_UP (+32 more)

### Community 10 - "ui/panel.ts"
Cohesion: 0.12
Nodes (14): ParamValue, isVisible(), printable(), blit(), el(), fmt(), INK, paintBitmap() (+6 more)

### Community 11 - "building/build.ts"
Cohesion: 0.21
Nodes (19): build(), CLADDING_WORDS, overallSize(), platesFor(), readouts(), SCREEN_WORDS, suggestScale(), validate() (+11 more)

### Community 14 - "Hangar Bridge And Tower"
Cohesion: 0.11
Nodes (32): box(), buildBridge(), buildCatwalkLegs(), buildGlass(), buildPipes(), buildRailing(), buildRightWall(), buildRoofRailing() (+24 more)

### Community 15 - "facade.ts"
Cohesion: 0.29
Nodes (20): awning(), balcony(), bandSolid(), Board, box(), canopy(), FacadeWork, fascia() (+12 more)

### Community 16 - "Hangar Boom And House"
Cohesion: 0.16
Nodes (29): boomBlade(), buildArmPin(), buildBoom(), buildBoomPin(), buildCabGlass(), buildHeaderStripes(), buildHouse(), buildHouseLights() (+21 more)

### Community 17 - "nametag/build.ts"
Cohesion: 0.18
Nodes (16): ellipse(), ngon(), pill(), BODY, bubbleSection(), Circle, CLOUD_DOME, CLOUD_ENDS (+8 more)

### Community 18 - "Permalink And Presets"
Cohesion: 0.16
Nodes (4): Params, findGenerator(), generatorById(), App

### Community 19 - "keychain/schema.ts"
Cohesion: 0.19
Nodes (6): isRaisedTag(), isSeparateTag(), isTag(), isWavyTag(), keychainGroups, keychainParams

### Community 20 - "Building Roof"
Cohesion: 0.14
Nodes (35): roofAccess(), screenRecess(), screenSolid(), buildRoof(), bulkhead(), cornice(), flatRoof(), flatRoofTop() (+27 more)

### Community 21 - "3D Viewer"
Cohesion: 0.16
Nodes (3): laidOutToBufferGeometry(), div(), Viewer

### Community 22 - "roundedRect"
Cohesion: 0.24
Nodes (30): buildBase(), floorMarks(), floorPattern(), knob(), backPlate(), buildCableHolder(), buildContainer(), buildController() (+22 more)

### Community 23 - "Building Geometry Constants"
Cohesion: 0.09
Nodes (28): BED_MM, Cladding, Derived, FT_MM, IN_MM, Joint, LANDING_FT, Layout (+20 more)

### Community 24 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, exactOptionalPropertyTypes, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+10 more)

### Community 26 - "Shared Param Helpers"
Cohesion: 0.14
Nodes (19): bool(), color(), num(), hangarGroups, hangarParams, hasBridge(), hasCatwalk(), hasJib() (+11 more)

### Community 27 - "Hangar Ceiling"
Cohesion: 0.21
Nodes (19): box(), buildCeiling(), buildColumn(), ceilingGrid(), ceilingPegs(), columnAt(), columnSocket(), extent() (+11 more)

### Community 28 - "Font Licences"
Cohesion: 0.20
Nodes (12): Architects Daughter license (Kimberly Geswein, OFL), Bebas Neue license (OFL), Bowlby One SC license (Vernon Adams, OFL), Changa One license (Eduardo Tunni, OFL), Inter license (OFL), Nunito license (OFL), Oi! license (OFL), Pacifico license (OFL) (+4 more)

### Community 30 - "Building Schema"
Cohesion: 0.15
Nodes (8): STANDARD_SCALES, buildingGroups, buildingParams, groundKind(), SCALE_NOTE, trait(), windowKind(), traitsOf()

### Community 31 - "textSolid.ts"
Cohesion: 0.20
Nodes (16): DEFAULT_TOLERANCE, EmptyTextError, fontSizeForCapHeight(), isControl(), layoutLine(), measureTextWidth(), missingCharacters(), multilineTextOutline() (+8 more)

### Community 33 - "package.json"
Cohesion: 0.05
Nodes (49): dependencies, fflate@0.8.3, @jscadui/3mf-export@0.5.0, manifold-3d@3.5.3, opentype.js@2.0.0, three@0.185.1, devDependencies, @fontsource/bebas-neue@^5.3.0 (+41 more)

### Community 34 - "OpenType Typings"
Cohesion: 0.14
Nodes (8): BoundingBox, Font, FontTables, Glyph, opentype.js, Os2Table, Path, PathCommand

### Community 35 - "keychain/build.ts"
Cohesion: 0.14
Nodes (32): dropSlivers(), filletProfile(), roundedTopPrism(), hasThinStrokes(), Body, box2(), build(), buildInitial() (+24 more)

### Community 37 - "params/types.ts"
Cohesion: 0.38
Nodes (10): Omitted, Base, BoolParam, ChoiceParam, ColorParam, FontParam, ImageParam, NumberParam (+2 more)

### Community 38 - "wallclock/schema.ts"
Cohesion: 0.20
Nodes (11): choice(), clockGroups, clockParams, craterGroups, craterParams, faceThicknessParam(), HAND_SETS, HandSet (+3 more)

### Community 40 - "manifold-3d"
Cohesion: 0.10
Nodes (24): manifold-3d, opentype.js, vitest, mobClickerGenerator, ctxFor(), FONT_IDS, fonts, kernel() (+16 more)

### Community 41 - "nametag/build.ts"
Cohesion: 0.21
Nodes (16): slot(), build(), frameRing(), holeSection(), lines(), measureFor(), nameTagGenerator, secondLineText() (+8 more)

### Community 42 - "README Generators Overview"
Cohesion: 0.31
Nodes (5): 3D Print Generator, Building miniature generator, Key clicker generator, Mobile suit hangar generator, MS cage generator

### Community 46 - ".export3mf"
Cohesion: 0.15
Nodes (7): download(), safeFilename(), writeBinarySTL(), VectorExport, basePartId(), button(), stlMeshOf()

### Community 47 - "imagetrace/schema.ts"
Cohesion: 0.10
Nodes (10): image(), ParamSpec, imageTraceGroups, imageTraceParams, background, logoKeychainGroups, logoKeychainParams, TRACE_IDS (+2 more)

### Community 48 - "Shelf Schema"
Cohesion: 0.27
Nodes (8): hasBack(), isModular(), isShelf(), isWall(), pinned(), shelfGroups, shelfParams, V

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
Cohesion: 0.05
Nodes (59): DX, DY, ringAreaAbs(), traceContours(), despeckle(), hasAlpha(), inkCount(), looksLikeTile() (+51 more)

### Community 54 - "backWallBody"
Cohesion: 0.18
Nodes (13): trackTop(), backWallBody(), headerHalf(), headerProfile(), prismXZ(), prismYZ(), topRailProfile(), bar() (+5 more)

### Community 55 - "tagShape.ts"
Cohesion: 0.28
Nodes (7): pointAt(), roundedRectPath(), Segment, tagOutline(), TagShape, Vec, WaveSpec

### Community 56 - "pegfit.test.ts"
Cohesion: 0.31
Nodes (9): pegboardGenerator, PEG_FIT, disc(), escapes(), P, profiles(), rect(), separated() (+1 more)

### Community 61 - "pegboard/build.ts"
Cohesion: 0.09
Nodes (55): Accessory, HookStyle, build(), colours(), guideExport(), hardwareLine(), PALETTES, place() (+47 more)

### Community 62 - "app.ts"
Cohesion: 0.12
Nodes (20): changedFromDefaults(), coerce(), coerceAll(), decodeHash(), defaultsOf(), encodeParams(), isContent(), styleOf() (+12 more)

### Community 63 - "storey.ts"
Cohesion: 0.15
Nodes (32): claddingCutter(), CladdingSize, faceSection(), panelJoints(), Pattern, PATTERNS, placeOnFace(), faceOut() (+24 more)

### Community 64 - "mscage.test.ts"
Cohesion: 0.29
Nodes (7): msCageGenerator, knobYs(), built(), ctxFor(), issuesOf(), paramsWith(), solidOf()

### Community 65 - "solid.ts"
Cohesion: 0.19
Nodes (25): buildClawChain(), buildClawHub(), buildTalon(), buildTalonPin(), clawLayout(), place(), talonAxis(), talonLugs() (+17 more)

### Community 68 - "ParamSpec"
Cohesion: 0.43
Nodes (7): int(), hookSet(), on(), pegboardGroups, pegboardParams, placement(), V

### Community 70 - "keyclicker/schema.ts"
Cohesion: 0.10
Nodes (7): font(), text(), ParamGroup, drawerGroups, drawerParams, nameTagGroups, nameTagParams

## Ambiguous Edges - Review These
- `Bundled fonts (OFL / Apache-2.0)` → `Rubik Spray Paint license (Rubik Filtered, OFL)`  [AMBIGUOUS]
  README.md · relation: references

## Knowledge Gaps
- **12 isolated node(s):** `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)`, `Bowlby One SC license (Vernon Adams, OFL)`, `Changa One license (Eduardo Tunni, OFL)` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 310 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `manifold-3d` connect `manifold-3d` to `roundedRect`, `mscage/parts.ts`, `drawer/build.ts`, `Hangar Dimensions`, `Pattern Geometry`, `Shelf Generator`, `serialize`, `Building Plan And Rooftop`, `hangar/build.ts`, `building/build.ts`, `facade.ts`, `nametag/build.ts`, `Building Roof`, `roundedRect`, `Building Geometry Constants`, `Hangar Ceiling`, `textSolid.ts`, `package.json`, `keychain/build.ts`, `params/types.ts`, `nametag/build.ts`, `trace.test.ts`, `backWallBody`, `tagShape.ts`, `pegboard/build.ts`, `app.ts`, `storey.ts`, `mscage.test.ts`, `solid.ts`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `fileForContentTypes`, `Architects Daughter license (Kimberly Geswein, OFL)`, `Bebas Neue license (OFL)` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `roundedRect` be split into smaller, more focused modules?**
  _Cohesion score 0.05171717171717172 - nodes in this community are weakly interconnected._
- **Why does `Params` connect `Permalink And Presets` to `roundedRect`, `mscage/parts.ts`, `drawer/build.ts`, `Hangar Dimensions`, `Pattern Geometry`, `Shelf Generator`, `serialize`, `hangar/build.ts`, `ui/panel.ts`, `building/build.ts`, `Building Geometry Constants`, `Building Schema`, `keychain/build.ts`, `params/types.ts`, `wallclock/schema.ts`, `manifold-3d`, `nametag/build.ts`, `trace.test.ts`, `pegfit.test.ts`, `pegboard/build.ts`, `app.ts`, `mscage.test.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `mscage/parts.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10033670033670034 - nodes in this community are weakly interconnected._
- **Why does `App` connect `Permalink And Presets` to `.onFontUpload`, `ui/panel.ts`, `Generator`, `main.ts`, `.export3mf`, `trace.test.ts`, `3D Viewer`, `app.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Bundled fonts (OFL / Apache-2.0)` and `Rubik Spray Paint license (Rubik Filtered, OFL)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._