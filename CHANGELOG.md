# Changelog

Every release records each included pull request as a short, linked line. The
repository `release` skill describes the promotion workflow from `dev` to
`main`.

## [Unreleased]

## [0.8.5] - 2026-12-20

- Refresh the project information and clarify the launcher's analytics default ([PR #388](https://github.com/Agusx1211/NewShoes/pull/388)).
- Choose the original Generals music when both editions share an installation folder ([PR #390](https://github.com/Agusx1211/NewShoes/pull/390)).
- Fix a startup crash when restoring a custom brightness setting ([PR #393](https://github.com/Agusx1211/NewShoes/pull/393)).
- Speed up library scans and reduce progress updates during import ([PR #394](https://github.com/Agusx1211/NewShoes/pull/394)).
- Avoid invalid bit shifts when converting fractional values to integers ([PR #395](https://github.com/Agusx1211/NewShoes/pull/395)).
- Offer a reload button if the browser loses the game's graphics context ([PR #396](https://github.com/Agusx1211/NewShoes/pull/396)).
- Fix list box crashes and move rows without a temporary buffer ([PR #397](https://github.com/Agusx1211/NewShoes/pull/397)).
- Skip a default multiplayer discovery relay that rejects game announcements ([PR #399](https://github.com/Agusx1211/NewShoes/pull/399)).
- Report queued keyboard input immediately and verify the active campaign controls ([PR #402](https://github.com/Agusx1211/NewShoes/pull/402)).
- Speed up object and drawable lookups and handle invalid IDs after a reload ([PR #403](https://github.com/Agusx1211/NewShoes/pull/403)).
- Release terrain models on map changes and handle missing props safely ([PR #404](https://github.com/Agusx1211/NewShoes/pull/404)).
- Update Cloudflare deployment and relay test dependencies ([PR #405](https://github.com/Agusx1211/NewShoes/pull/405)).
- Preserve tree rotations and toppling progress when loading a saved game ([PR #406](https://github.com/Agusx1211/NewShoes/pull/406)).
- Fix missing frame profiles by checking the screenshot returned by the renderer ([PR #408](https://github.com/Agusx1211/NewShoes/pull/408)).
- Set version 0.8.5 and record the release inventory ([PR #409](https://github.com/Agusx1211/NewShoes/pull/409)).

## [0.8.4] - 2026-09-23

- Reuse overlapping particle vertex uploads and reduce guard-search overhead in large Contra battles ([PR #380](https://github.com/Agusx1211/NewShoes/pull/380)).

## [0.8.3] - 2026-09-13

- Restore complete launcher browser verification for current video tooltips, analytics consent, and desktop shortcuts ([PR #374](https://github.com/Agusx1211/NewShoes/pull/374)).
- Set version 0.8.3 and record its release inventory ([PR #376](https://github.com/Agusx1211/NewShoes/pull/376)).

## [0.8.2] - 2026-09-13

- Keep the engine worker's JavaScript and WebAssembly on the same runtime version to prevent launch failures after an update ([PR #372](https://github.com/Agusx1211/NewShoes/pull/372)).

## [0.8.1] - 2026-09-13

- Reduce spatial-query, text-rendering, and draw-queue overhead, repair worker frame flushing, and adjust frame pacing; late-game regressions remain and locked 60 FPS is not achieved ([PR #367](https://github.com/Agusx1211/NewShoes/pull/367)).
- Set version 0.8.1 and complete its release inventory ([PR #369](https://github.com/Agusx1211/NewShoes/pull/369)).

## [0.8.0] - 2026-09-13

- Index vertex-array cache entries by buffer offset to reduce late-match renderer lookup costs ([PR #345](https://github.com/Agusx1211/NewShoes/pull/345)).
- Reduce midgame AI cleanup and spatial-search costs, batch radar pixel updates, and avoid temporary shadow index uploads ([PR #365](https://github.com/Agusx1211/NewShoes/pull/365)).

## [0.7.1] - 2026-09-03

- Cache enabled dynamic lights per render pass to cut late-match scene-render CPU cost ([PR #347](https://github.com/Agusx1211/NewShoes/pull/347)).
- Fix road shroud composition ([PR #348](https://github.com/Agusx1211/NewShoes/pull/348)).
- Use saturating float-to-int conversions so NaN and out-of-range casts no longer abort the engine ([PR #354](https://github.com/Agusx1211/NewShoes/pull/354)).
- Clamp the pathfinder fast open queue bucket index to stop out-of-bounds writes on very long paths ([PR #355](https://github.com/Agusx1211/NewShoes/pull/355)).
- Scope the D3D8 executor point-sprite uniform gate and shader-pair cache per program ([PR #356](https://github.com/Agusx1211/NewShoes/pull/356)).
- Detect Y-only water grid resolution changes ([PR #357](https://github.com/Agusx1211/NewShoes/pull/357)).
- Override GameInfo::amIHost in LANGameInfo so LAN host detection works through GameInfo pointers ([PR #358](https://github.com/Agusx1211/NewShoes/pull/358)).
- Skip script diagnostic name copies when no listener is installed ([PR #359](https://github.com/Agusx1211/NewShoes/pull/359)).
- Set version 0.7.1 and complete its audited release inventory ([PR #361](https://github.com/Agusx1211/NewShoes/pull/361)).
- Audit production dependencies in the CI setup action so advisories in development-only tooling no longer block every build ([PR #362](https://github.com/Agusx1211/NewShoes/pull/362)).
- Complete the 0.7.1 inventory after the CI audit fix ([PR #363](https://github.com/Agusx1211/NewShoes/pull/363)).

## [0.7.0] - 2026-07-26

- Refresh road vertex buffers after terrain lighting changes to prevent camera-dependent bright roads ([PR #329](https://github.com/Agusx1211/NewShoes/pull/329)).
- Add a first-class custom map manager with configuration-isolated browser storage ([PR #330](https://github.com/Agusx1211/NewShoes/pull/330)).
- Prevent late-game pathfinding freezes by separating persistent obstacle state from A* scratch records ([PR #328](https://github.com/Agusx1211/NewShoes/pull/328)).
- Remove ShockWave battle stalls from D3D8 staging copies and terrain-flatten scans ([PR #332](https://github.com/Agusx1211/NewShoes/pull/332)).
- Prevent map-loading crashes by keeping non-finite FPS telemetry valid JSON ([PR #337](https://github.com/Agusx1211/NewShoes/pull/337)).
- Set version 0.7.0 and complete its audited release inventory ([PR #334](https://github.com/Agusx1211/NewShoes/pull/334)).
- Complete the 0.7.0 inventory after the FPS telemetry crash fix ([PR #338](https://github.com/Agusx1211/NewShoes/pull/338)).

## [0.6.0] - 2026-07-25

- Refresh the README and add deterministic agent codenames ([PR #300](https://github.com/Agusx1211/NewShoes/pull/300)).
- Add native WebXR stereo rendering, spatial UI, tracked controls, comfort settings, and lifecycle coverage ([PR #261](https://github.com/Agusx1211/NewShoes/pull/261)).
- Fix intermittent original game cursor rendering ([PR #301](https://github.com/Agusx1211/NewShoes/pull/301)).
- Retain directional pathfinder cache results to reduce dense-battle stalls ([PR #303](https://github.com/Agusx1211/NewShoes/pull/303)).
- Remember LLM commander selections across skirmish relaunches ([PR #306](https://github.com/Agusx1211/NewShoes/pull/306)).
- Fix intermittent smoke and dust disappearance during sorted particle replay ([PR #307](https://github.com/Agusx1211/NewShoes/pull/307)).
- Prevent black terrain during the post-load startup resize ([PR #305](https://github.com/Agusx1211/NewShoes/pull/305)).
- Make touch map navigation natural with one-finger panning ([PR #302](https://github.com/Agusx1211/NewShoes/pull/302)).
- Move experimental VR settings behind an explicit warning ([PR #309](https://github.com/Agusx1211/NewShoes/pull/309)).
- Fix automatic GLA worker supply assignment ([PR #310](https://github.com/Agusx1211/NewShoes/pull/310)).
- Redesign D3D8 draw submission for materially faster Raspberry Pi 4 rendering ([PR #314](https://github.com/Agusx1211/NewShoes/pull/314)).
- Fix D3D8 texture-coordinate precision and terrain shroud fidelity ([PR #316](https://github.com/Agusx1211/NewShoes/pull/316)).
- Preserve lit multipass depth across optimized vertex transforms ([PR #317](https://github.com/Agusx1211/NewShoes/pull/317)).
- Make cross-program vertex positions invariant for exact-depth material passes ([PR #318](https://github.com/Agusx1211/NewShoes/pull/318)).
- Set version 0.6.0 and complete its audited release inventory ([PR #320](https://github.com/Agusx1211/NewShoes/pull/320)).

## [0.5.0] - 2026-07-19

- Cache D3D8 transform uniforms per program across shader switches ([PR #258](https://github.com/Agusx1211/NewShoes/pull/258)).
- Skip unused PartitionManager distance-vector work ([PR #262](https://github.com/Agusx1211/NewShoes/pull/262)).
- Inline hot Thing template and KindOf queries ([PR #264](https://github.com/Agusx1211/NewShoes/pull/264)).
- Cache bounded player relationship lookups ([PR #267](https://github.com/Agusx1211/NewShoes/pull/267)).
- Optimize zero-mask and sparse weapon bonus hot paths ([PR #270](https://github.com/Agusx1211/NewShoes/pull/270)).
- Inline hot GeometryInfo height and center queries ([PR #274](https://github.com/Agusx1211/NewShoes/pull/274)).
- Avoid redundant terrain extra-blend sampling ([PR #278](https://github.com/Agusx1211/NewShoes/pull/278)).
- Reuse AIGroup path buffers across group members ([PR #279](https://github.com/Agusx1211/NewShoes/pull/279)).
- Inline hot WorldHeightMap flip and cliff queries ([PR #280](https://github.com/Agusx1211/NewShoes/pull/280)).
- Inline hot PlayerList indexed lookups ([PR #283](https://github.com/Agusx1211/NewShoes/pull/283)).
- Fix Contra X rider-template startup crashes caused by empty slots ([PR #290](https://github.com/Agusx1211/NewShoes/pull/290)).
- Restore authentic right-drag sensitivity and browser edge scrolling ([PR #291](https://github.com/Agusx1211/NewShoes/pull/291)).
- Set version 0.5.0 and complete its audited release inventory ([PR #293](https://github.com/Agusx1211/NewShoes/pull/293)).

## [0.4.0] - 2026-07-19

- Remember Remote Agent settings and add an authenticated pre-launch connection test ([PR #121](https://github.com/Agusx1211/NewShoes/pull/121)).
- Connect AgentBridge directly over encrypted WebRTC DataChannels ([PR #127](https://github.com/Agusx1211/NewShoes/pull/127)).
- Make the launcher desktop usable on phone-sized portrait and landscape viewports ([PR #130](https://github.com/Agusx1211/NewShoes/pull/130)).
- Add direct two-finger mobile map gestures and preserve the live device aspect ratio ([PR #134](https://github.com/Agusx1211/NewShoes/pull/134)).
- Fix DXT1 CPU-fallback startup when S3TC texture support is unavailable ([PR #133](https://github.com/Agusx1211/NewShoes/pull/133)).
- Keep smoke particles visible when water reflections render before the main scene ([PR #136](https://github.com/Agusx1211/NewShoes/pull/136)).
- Correct DXT3 and DXT5 CPU-fallback alpha and color decoding ([PR #138](https://github.com/Agusx1211/NewShoes/pull/138)).
- Fall back to exclusive OPFS access when Safari rejects read-only sync handles ([PR #123](https://github.com/Agusx1211/NewShoes/pull/123)).
- Wait for the relaunched Exit window before the threaded play gate clicks it ([PR #139](https://github.com/Agusx1211/NewShoes/pull/139)).
- Retarget the GameEngine startup-order verifier to stepped initialization ([PR #141](https://github.com/Agusx1211/NewShoes/pull/141)).
- Bound BIG directory validation allocation growth while preserving archive checks ([PR #143](https://github.com/Agusx1211/NewShoes/pull/143)).
- Retarget the GameLogic new-game verifier to stepped map loading ([PR #145](https://github.com/Agusx1211/NewShoes/pull/145)).
- Avoid Durable Object storage writes while hardening hybrid Trystero discovery ([PR #214](https://github.com/Agusx1211/NewShoes/pull/214)).
- Restore real WW3D and browser-D3D8 linkage in the GameLogic runtime smoke ([PR #146](https://github.com/Agusx1211/NewShoes/pull/146)).
- Repair the launcher Bink browser smoke with a valid test-owned fixture ([PR #147](https://github.com/Agusx1211/NewShoes/pull/147)).
- Parallelize launcher folder metadata reads with stable bounded concurrency ([PR #149](https://github.com/Agusx1211/NewShoes/pull/149)).
- Preserve the ParticleInfo dynamic type when particle-system merging fails ([PR #151](https://github.com/Agusx1211/NewShoes/pull/151)).
- Prevent Miles audio cleanup loops from stalling on null entries ([PR #153](https://github.com/Agusx1211/NewShoes/pull/153)).
- Resolve extensionless files and dotted directories by path separators ([PR #155](https://github.com/Agusx1211/NewShoes/pull/155)).
- Bound missile garrison-kill iteration by the actual occupant list ([PR #158](https://github.com/Agusx1211/NewShoes/pull/158)).
- Make oriented-box inequality the logical complement of equality ([PR #160](https://github.com/Agusx1211/NewShoes/pull/160)).
- Restore script condition-team context after subroutine calls ([PR #162](https://github.com/Agusx1211/NewShoes/pull/162)).
- Preserve cardinal spline bookkeeping through polymorphic key insertion ([PR #164](https://github.com/Agusx1211/NewShoes/pull/164)).
- Remove undefined behavior from WWMath floor conversion ([PR #166](https://github.com/Agusx1211/NewShoes/pull/166)).
- Restore SimpleSceneClass scene-ID dispatch through const base pointers ([PR #169](https://github.com/Agusx1211/NewShoes/pull/169)).
- Restore AI state-machine exit cleanup callbacks ([PR #173](https://github.com/Agusx1211/NewShoes/pull/173)).
- Fully initialize FileInfo outputs before filesystem lookup ([PR #175](https://github.com/Agusx1211/NewShoes/pull/175)).
- Build scripted shroud masks from every human player ([PR #177](https://github.com/Agusx1211/NewShoes/pull/177)).
- Reject unknown WND gadget types without returning an indeterminate window ([PR #179](https://github.com/Agusx1211/NewShoes/pull/179)).
- Make saturated network-diagnostics retention amortized constant time ([PR #181](https://github.com/Agusx1211/NewShoes/pull/181)).
- Parse WebpageURL definitions safely without a browser subsystem ([PR #183](https://github.com/Agusx1211/NewShoes/pull/183)).
- Make saturated issue-recorder event retention amortized constant time ([PR #185](https://github.com/Agusx1211/NewShoes/pull/185)).
- Initialize zero-radius EMP and leaflet attack iteration safely ([PR #187](https://github.com/Agusx1211/NewShoes/pull/187)).
- Initialize rider-stealth fallbacks when a rider has no stealth module ([PR #190](https://github.com/Agusx1211/NewShoes/pull/190)).
- Give UseRiderStealth an explicit disabled module-data default ([PR #191](https://github.com/Agusx1211/NewShoes/pull/191)).
- Cancel pending partition updates when partition data detaches ([PR #193](https://github.com/Agusx1211/NewShoes/pull/193)).
- Match GameSpy thread string-array allocation and deletion ([PR #195](https://github.com/Agusx1211/NewShoes/pull/195)).
- Keep the ThingTemplate Body discriminator outside ModuleType ([PR #197](https://github.com/Agusx1211/NewShoes/pull/197)).
- Use an in-range sentinel for old script-condition migration ([PR #199](https://github.com/Agusx1211/NewShoes/pull/199)).
- Recognize Chinook combat-drop states through their raw state IDs ([PR #201](https://github.com/Agusx1211/NewShoes/pull/201)).
- Format localized crash reasons safely in the narrow crash log ([PR #203](https://github.com/Agusx1211/NewShoes/pull/203)).
- Validate flight-deck runway layouts before indexing fixed storage ([PR #205](https://github.com/Agusx1211/NewShoes/pull/205)).
- Require scripted garrison targets to be structures ([PR #207](https://github.com/Agusx1211/NewShoes/pull/207)).
- Reject non-positive cached-file read sizes without moving the stream ([PR #209](https://github.com/Agusx1211/NewShoes/pull/209)).
- Match array allocation and deletion in the online login menu ([PR #215](https://github.com/Agusx1211/NewShoes/pull/215)).
- Match terrain-background index-array allocation and deletion ([PR #217](https://github.com/Agusx1211/NewShoes/pull/217)).
- Sort compatible GameSpy lobby games before CRC mismatches ([PR #219](https://github.com/Agusx1211/NewShoes/pull/219)).
- Return the discovered dozer command set from AcademyStats object iteration ([PR #221](https://github.com/Agusx1211/NewShoes/pull/221)).
- Re-enter guard outer states after save loading ([PR #223](https://github.com/Agusx1211/NewShoes/pull/223)).
- Reject oversized particle-cannon outer-node counts during INI parsing ([PR #225](https://github.com/Agusx1211/NewShoes/pull/225)).
- Smooth large-skirmish replay stalls and prevent Worker supply-state re-entry loops ([PR #213](https://github.com/Agusx1211/NewShoes/pull/213)).
- Preserve successfully disarmed mines, booby traps, and demo traps ([PR #228](https://github.com/Agusx1211/NewShoes/pull/228)).
- Play every configured clip in AC_ALL audio events ([PR #230](https://github.com/Agusx1211/NewShoes/pull/230)).
- Apply authored rally offsets to both AI building paths ([PR #232](https://github.com/Agusx1211/NewShoes/pull/232)).
- Reject CAMEO_FLASH actions when their command button is unavailable ([PR #235](https://github.com/Agusx1211/NewShoes/pull/235)).
- Correct Vector3 quick-length component ordering ([PR #236](https://github.com/Agusx1211/NewShoes/pull/236)).
- Reject invalid ENEMY_SIGHTED relationships before partition filtering ([PR #239](https://github.com/Agusx1211/NewShoes/pull/239)).
- Set version 0.4.0 and complete its audited release inventory ([PR #244](https://github.com/Agusx1211/NewShoes/pull/244)).
- Clear focus-latched selection modes so unit clicks and friendly transport commands recover ([PR #249](https://github.com/Agusx1211/NewShoes/pull/249)).
- Keep the main-scene smoke and dust request intact when water reflections flush first ([PR #257](https://github.com/Agusx1211/NewShoes/pull/257)).
- Finalize the 0.4.0 release inventory after the last integrated fixes ([PR #269](https://github.com/Agusx1211/NewShoes/pull/269)).

## [0.3.0] - 2026-07-16

- Prevent terrain scorch depth bias from leaking into shroud and results rendering ([PR #114](https://github.com/Agusx1211/NewShoes/pull/114)).
- Fix biased skirmish random-faction assignments while preserving deterministic RNG progression ([PR #109](https://github.com/Agusx1211/NewShoes/pull/109)).
- Add complete mobile touch controls, virtual keyboard integration, and gesture coverage ([PR #110](https://github.com/Agusx1211/NewShoes/pull/110)).
- Expand terrain rendering to cover ultrawide high-zoom and near-vertical camera views ([PR #113](https://github.com/Agusx1211/NewShoes/pull/113)).
- Set version 0.3.0 and complete its audited release inventory ([PR #116](https://github.com/Agusx1211/NewShoes/pull/116)).
- Reduce automatic iPad rendering to the CSS pixel grid to lower GPU pressure ([PR #111](https://github.com/Agusx1211/NewShoes/pull/111)).
- Add native Anonymous and Ranked multiplayer UI with LAN status and reconnect recovery ([PR #112](https://github.com/Agusx1211/NewShoes/pull/112)).
- Complete the 0.3.0 inventory after the final green integrations ([PR #117](https://github.com/Agusx1211/NewShoes/pull/117)).

## [0.2.0] - 2026-07-15

- Replace Arcade with ten themed Windows XP game apps, including five networked Internet games ([PR #55](https://github.com/Agusx1211/NewShoes/pull/55)).
- Add drag-and-drop, touch controls, animations, difficulty settings, and synthesized audio across the XP games ([PR #55](https://github.com/Agusx1211/NewShoes/pull/55)).
- Fix stale sorted particle shader replay state that intermittently hid smoke and dust effects ([PR #65](https://github.com/Agusx1211/NewShoes/pull/65)).
- Replace the hosted FFmpeg runtime with a lazy 104 KiB direct classic-Bink decoder ([PR #70](https://github.com/Agusx1211/NewShoes/pull/70)).
- Add bounded Bink video, audio, and seek playback with integrity, size, source, and deployment guards ([PR #70](https://github.com/Agusx1211/NewShoes/pull/70)).
- Restore original animated Zero Hour cursors through the threaded browser runtime with a system-pointer setting ([PR #74](https://github.com/Agusx1211/NewShoes/pull/74)).
- Preserve derived cursor packs through browser installation and encrypted device transfer ([PR #74](https://github.com/Agusx1211/NewShoes/pull/74)).
- Add a failure-only Windows-style crash dialog and downloadable diagnostics reports with no steady-state reporter work ([PR #69](https://github.com/Agusx1211/NewShoes/pull/69)).
- Add a browser mod manager with ordered content identities and original-engine `-mod` mounting ([PR #73](https://github.com/Agusx1211/NewShoes/pull/73)).
- Import practical BIG, folder, ZIP, 7z, RAR, NSIS, nested, and Clickteam mod distributions without executing native payloads ([PR #73](https://github.com/Agusx1211/NewShoes/pull/73)).
- Isolate saves, replays, device transfers, and multiplayer by exact mod composition and transfer installed mod libraries ([PR #73](https://github.com/Agusx1211/NewShoes/pull/73)).
- Base feature work on `dev` and require completed agent changes to be handed off through signed pull requests ([PR #72](https://github.com/Agusx1211/NewShoes/pull/72)).
- Set version `0.2.0` and seed its release inventory ([PR #77](https://github.com/Agusx1211/NewShoes/pull/77)).
- Select the launcher-compatible Contra X Beta 2 archive set so its custom UI renders correctly ([PR #84](https://github.com/Agusx1211/NewShoes/pull/84)).
- Generate evidence-backed public project documentation and crawler discovery resources from one canonical record ([PR #82](https://github.com/Agusx1211/NewShoes/pull/82)).
- Keep browser LAN diagnostics read-only so observation cannot desynchronize multiplayer lockstep ([PR #90](https://github.com/Agusx1211/NewShoes/pull/90)).
- Avoid synchronous WebGL buffer upload stalls by rotating in-flight dynamic buffer ranges ([PR #98](https://github.com/Agusx1211/NewShoes/pull/98)).
- Stream large issue-dump serialization in bounded chunks without exceeding JavaScript string limits ([PR #100](https://github.com/Agusx1211/NewShoes/pull/100)).
- Bound retired WebGL streaming buffers and invalidate dependent vertex arrays before deletion ([PR #101](https://github.com/Agusx1211/NewShoes/pull/101)).
- Preserve unrelated cached vertex arrays when transient renderer buffers are released ([PR #103](https://github.com/Agusx1211/NewShoes/pull/103)).
- Add configurable autonomous LLM commanders with exclusive strategy ownership and durable session evidence ([PR #95](https://github.com/Agusx1211/NewShoes/pull/95)).
- Add an opt-in semantic remote-play API with global and camera-bound control, tactical events, and a Go bridge ([PR #94](https://github.com/Agusx1211/NewShoes/pull/94)).
- Complete the audited 0.2.0 release inventory after the final integrated changes ([PR #105](https://github.com/Agusx1211/NewShoes/pull/105)).

## [0.1.0] - 2026-07-13

- Establish `dev` as the integration branch and preserve trusted PR previews ([PR #45](https://github.com/Agusx1211/NewShoes/pull/45)).
- Add the `release` skill with versioned promotions and issue-closure accounting ([PR #45](https://github.com/Agusx1211/NewShoes/pull/45)).
- Add canonical `VERSION` and linked `CHANGELOG.md` release metadata ([PR #45](https://github.com/Agusx1211/NewShoes/pull/45)).
- Record the exact build commit in local, deployed, and issue-dump metadata ([PR #45](https://github.com/Agusx1211/NewShoes/pull/45)).
- Show the version, build commit link, and release notes in the fake Windows UI ([PR #45](https://github.com/Agusx1211/NewShoes/pull/45)).
- Keep explosion scorch decals stable above terrain ([PR #32](https://github.com/Agusx1211/NewShoes/pull/32)).
- Restore river water after Shader Model 1 program switches ([PR #33](https://github.com/Agusx1211/NewShoes/pull/33)).
- Render Tech Reinforcement Pad towers without over-broad alpha cutout ([PR #42](https://github.com/Agusx1211/NewShoes/pull/42)).
- Flush threaded renderer batches per frame to prevent bright terrain blocks ([PR #41](https://github.com/Agusx1211/NewShoes/pull/41)).
- Restore authorized game audio after returning to the browser tab ([PR #38](https://github.com/Agusx1211/NewShoes/pull/38)).
- Add a persistent configurable camera zoom setting up to 500 units ([PR #44](https://github.com/Agusx1211/NewShoes/pull/44)).
- Persist, import, export, and play original replay files ([PR #39](https://github.com/Agusx1211/NewShoes/pull/39)).
- Deploy accepted `dev` builds through a trusted Cloudflare handoff ([PR #49](https://github.com/Agusx1211/NewShoes/pull/49)).
- Complete original browser save, load, overwrite, delete, and relaunch flows ([PR #46](https://github.com/Agusx1211/NewShoes/pull/46)).
- Shut down and relaunch the runtime after the original engine exits ([PR #31](https://github.com/Agusx1211/NewShoes/pull/31)).
- Add encrypted multi-device game file transfer with staged installation ([PR #50](https://github.com/Agusx1211/NewShoes/pull/50)).
- Synchronize agent GitHub identity rules from `main` back into `dev` ([PR #52](https://github.com/Agusx1211/NewShoes/pull/52)).
- Finalize version `0.1.0` and its complete release inventory ([PR #53](https://github.com/Agusx1211/NewShoes/pull/53)).
