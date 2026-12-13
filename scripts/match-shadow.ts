/**
 * scripts/match-shadow.ts — THE SHADOW SET converter.
 *
 * Transcribes the three uploaded Shadow Ronin animator workbenches into the
 * engine's clip format, 1:1 per authored frame:
 *   · upload/animation hand.txt  — 28 punch & combo moves (frame-based)
 *   · upload/animation leg.txt   — 13 kick & dash-slash moves (frame-based)
 *   · upload/movement.txt         — 22 locomotion moves (keyframed, spline)
 *
 * Method (the match-ronin.ts house pattern, extended): each file's own
 * solvePose3D rig math is extracted VERBATIM and evaluated, so every
 * authored pose is solved by the REFERENCE's own joint solver first. The
 * resulting world-space 3D joints are then retargeted onto our 28-channel
 * rig with the same laws the engine itself uses:
 *
 *   pelvis/root     → rootX/rootY from the solved pelvis (travel damped,
 *                     rootY measured pelvis-over-lowest-foot so air poses
 *                     read as tuck/extension without double-counting the
 *                     physics-driven height)
 *   torso           → rootRot+spine from the solved pelvis→shoulder line
 *                     (0.57/0.43 house split), head from the neck line
 *   twist           → pelvisYaw/chestYaw from the reference pelvis yaw +
 *                     spine twist, sign-flipped (the two rigs rotate the
 *                     socket lateral axis in opposite directions — verified
 *                     against the ST stance: reference +ψ swings the near
 *                     hip BACK, house +ψ swings it forward)
 *   arms & legs     → two-bone law-of-cosines IK on the solved 3D chord
 *                     (shoulder→wrist, hip→ankle), horizontal-radius plane,
 *                     yaw mirrored into ±90° so backward targets ride the
 *                     swing channels; the yaw channels carry the depth
 *                     plane, compensating the rig's girdle/leg inheritance
 *   depth           → rootZ compressed into the house perspective band
 *   feet            → toe mode from the reference foot pitch (planted flat,
 *                     toe-down point, heel-first heel)
 *
 * DOCUMENTED ADAPTATIONS (rig differences, kept honest):
 *   · the reference's per-segment shin/forearm yaw planes collapse into the
 *     house's single per-limb yaw plane — ankle/wrist positions are
 *     preserved exactly by the IK; knee/elbow pole becomes the house's
 *     anatomical forward-behind-line pole
 *   · full 360° spins saturate the ±0.8 pelvisYaw limit; the spin read
 *     continues through chestYaw/armYaw channels (the VORTEX split law)
 *   · frame-based attack clips emit every authored frame as a linear key
 *     (the reference holds each frame for its durationMs); movement clips
 *     keep the authored keyframes with the reference's own eases, and the
 *     Catmull-Rom 'spline' rides the house's monotone C1 interpolation
 *
 * Run: bun scripts/match-shadow.ts → writes src/game/anim/shadow-clips.ts
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

/** process.cwd() (bun scripts run from the project root; import.meta.dir
 * is a Bun-only API tsc does not know). */
const ROOT = process.cwd()
const RAD = Math.PI / 180
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const fmt = (n: number) => (Math.round(n * 1000) / 1000).toString()

/* ---- house rig constants (PLAYER_SPEC) ---- */
const A_UA = 22, A_FA = 20            // upperArm/foreArm
const A_TH = 25, A_SH = 24            // thigh/shin

interface Vec3 { x: number; y: number; z: number }
interface RefJoint { x: number; y: number; z: number }
type RefPose = Record<string, number | string | boolean> & { [k: string]: unknown }
interface RefFrame { pose: RefPose; durationMs?: number; hitstopMs?: number; phase?: string; index?: number }
interface RefMove { id: string; name: string; frames: RefFrame[] }

/* ------------------------------------------------------------------ */
/* source extraction                                                   */
/* ------------------------------------------------------------------ */

function scriptBody(file: string): string {
  const src = readFileSync(resolve(ROOT, 'upload', file), 'utf8')
  const start = src.indexOf('<script>')
  const end = src.lastIndexOf('</script>')
  return src.slice(start + 8, end)
}

/** Slice the DOM-free data+solver region and evaluate it verbatim. */
function evalRegion(file: string, startMarker: string): Record<string, unknown> {
  const body = scriptBody(file)
  const a = body.indexOf(startMarker)
  const b = body.indexOf('const ghostCanvas')
  if (a < 0 || b < 0 || b <= a) throw new Error(`region not found in ${file}`)
  const region = body.slice(a, b)
  const factory = new Function(
    region + '\n' +
    'return { SPRITE_DATA: typeof SPRITE_DATA !== "undefined" ? SPRITE_DATA : undefined,' +
    ' MOVES: typeof MOVES !== "undefined" ? MOVES : undefined,' +
    ' solvePose3D: typeof solvePose3D !== "undefined" ? solvePose3D : undefined,' +
    ' __captured: typeof __captured !== "undefined" ? __captured : undefined };',
  )
  return factory() as Record<string, unknown>
}

type SolveFn = (pose: RefPose) => { w: Record<string, Vec3> }

function solve(w: { w: Record<string, Vec3> }): Record<string, Vec3> { return w.w }

/* movement.txt bakes its 60fps frames inside M(); capture the raw specs by
 * injecting one statement at the head of build60FpsFrames. */
function loadMovement(): { moves: RefMove[]; solve: SolveFn; rawSpecs: Array<{ keyframes: Array<{ t: number; ease: string; pose: RefPose }>; frameCount: number; loop: boolean }> } {
  const body = scriptBody('movement.txt')
  const a = body.indexOf('const d2r')
  const b = body.indexOf('const ghostCanvas')
  let region = body.slice(a, b)
  region = region.replace(
    'function build60FpsFrames(spec) {',
    'function build60FpsFrames(spec) { __captured.push(spec);',
  )
  const factory = new Function(
    'const __captured = [];\n' + region + '\n' +
    'return { MOVES, solvePose3D, __captured };',
  )
  const out = factory() as { MOVES: RefMove[]; solvePose3D: SolveFn; __captured: Array<{ keyframes: Array<{ t: number; ease: string; pose: RefPose }>; frameCount: number; loop: boolean }> }
  return { moves: out.MOVES, solve: out.solvePose3D, rawSpecs: out.__captured }
}

/* ------------------------------------------------------------------ */
/* the retargeter                                                      */
/* ------------------------------------------------------------------ */

interface Scales { S_LEG: number; S_ARM: number }

/** Two-bone law-of-cosines on the mirrored horizontal-radius plane —
 * the same law as combat/limb-ik.ts handPose/legPose, in 3D. */
function solveChord(dx: number, dy: number, dz: number, a: number, b: number, dMin: number, dMax: number) {
  const chordH = Math.hypot(dx, dz)
  let yaw = Math.atan2(dz, dx)
  let rh = chordH
  if (Math.abs(yaw) > Math.PI / 2) {
    yaw = yaw - Math.sign(yaw) * Math.PI
    rh = -chordH
  }
  const dRaw = Math.hypot(rh, dy)
  const d = clamp(dRaw, dMin, dMax)
  const tau = Math.atan2(rh, dy)
  const cosA = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)
  const cosG = clamp((d * d + b * b - a * a) / (2 * d * b), -1, 1)
  const alpha = Math.acos(cosA)
  const gamma = Math.acos(cosG)
  return { ang1: tau + alpha, ang2: -(alpha + gamma), yaw, d, dRaw }
}

/** mirror-compensated yaw → limb yaw channel (+ the house inheritance) */
function yawChannel(yaw: number, inherit: number): number {
  return clamp(yaw - inherit, -1.5, 1.5)
}

/** toe mode from the reference foot pitch (0 = flat, + = toe down, − = heel up) */
function toeOf(footP: number, planted: boolean): 'flat' | 'point' | 'heel' {
  if (planted) return 'flat'
  if (footP < -40) return 'heel'
  if (footP > 20) return 'point'
  return 'flat'
}

/** planted read: the Euler rigs flag it per foot; the movement rig expresses
 * it as the world-space foot lift (lift < 4 = grounded). */
function plantedOf(pose: RefPose, foot: 'l' | 'r', rig: 'euler' | 'movement'): boolean {
  if (rig === 'euler') return Boolean(pose[`${foot}Planted`])
  return Number(pose[`${foot}Flift`] ?? 0) < 4
}

/** one reference pose (solved) → house PoseInput. Baselines from move frame 0. */
function convertPose(
  pose: RefPose,
  w: Record<string, Vec3>,
  S: Scales,
  base: { pelvis: Vec3; support: number },
  rig: 'euler' | 'movement',
): Record<string, number> {
  const pelvis = w.pelvis
  // pelvis-over-lowest-foot (y down): air poses read as tuck/extension only
  const support = Math.max(w.lAnk.y, w.rAnk.y)
  const rootX = S.S_LEG * (pelvis.x - base.pelvis.x) * 0.5
  const rootY = S.S_LEG * ((pelvis.y - support) - (base.pelvis.y - base.support))
  // torso line: angle from vertical-up toward facing
  const shx = w.shoulder.x - pelvis.x
  const shy = pelvis.y - w.shoulder.y
  const theta = Math.atan2(shx, Math.max(1e-6, shy))
  const rootRot = theta * 0.57
  const spine = theta * 0.43
  // head line rel shoulder, expressed rel the torso chest angle
  const nx = w.neckTop.x - w.shoulder.x
  const ny = w.shoulder.y - w.neckTop.y
  const headAng = Math.atan2(nx, Math.max(1e-6, ny))
  const head = headAng - theta
  // twist: reference yaw is opposite-sign to the house channel. The two rig
  // families name it differently: the Euler rigs chain pelvisYaw (+spineTwist
  // onto the shoulder girdle); the movement rig rotates hip sockets by
  // bodyYaw and the shoulder girdle by spineTwist alone.
  const psiP = (rig === 'euler' ? Number(pose.pelvisYaw ?? 0) : Number(pose.bodyYaw ?? 0)) * RAD
  const psiSh = (rig === 'euler'
    ? Number(pose.pelvisYaw ?? 0) + Number(pose.spineTwist ?? 0)
    : Number(pose.spineTwist ?? 0)) * RAD
  const tw = psiSh - psiP
  const pelvisYaw = clamp(-psiP, -0.8, 0.8)
  const chestYaw = clamp(-psiSh - 0.35 * pelvisYaw, -1.2, 1.2)
  const girdleYaw = 0.35 * pelvisYaw + chestYaw
  const rootZ = clamp(Number(pose.rootZ ?? 0) * 0.6, -40, 50)

  const out: Record<string, number> = {
    rootX, rootY, rootRot, spine, head,
    pelvisYaw, chestYaw, rootZ,
    wrL: 0, wrR: 0,
  }

  // ---- ARMS: shoulder → wrist 3D chord, house two-bone law ----
  const armInherit = clamp(girdleYaw, -0.62, 0.62) * 0.45
  const foreInherit = clamp(girdleYaw, -0.62, 0.62) * 0.2
  for (const [side, shJ, wrJ, chSh, chEl, chYaw, chFore] of [
    ['left', 'shL', 'lWrs', 'shL', 'elL', 'armLz', 'foreLz'],
    ['right', 'shR', 'rWrs', 'shR', 'elR', 'armRz', 'foreRz'],
  ] as const) {
    const s = w[shJ]
    const e = w[wrJ]
    const dx = (e.x - s.x) * S.S_ARM
    const dy = (e.y - s.y) * S.S_ARM
    const dz = (e.z - s.z) * S.S_ARM
    const r = solveChord(dx, dy, dz, A_UA, A_FA, 12, A_UA + A_FA - 2)
    out[chSh] = r.ang1
    out[chEl] = r.ang2
    out[chYaw] = yawChannel(r.yaw, armInherit)
    out[chFore] = clamp(-foreInherit, -1.5, 1.5)
  }

  // ---- LEGS: hip → ankle 3D chord ----
  const legInherit = 0.35 * pelvisYaw // solveLeg subtracts this from hipLz
  for (const [hipJ, ankJ, chHip, chKnee, chFoot, footKey] of [
    ['hipL', 'lAnk', 'hipL', 'kneeL', 'footL', 'lFootP'],
    ['hipR', 'rAnk', 'hipR', 'kneeR', 'footR', 'rFootP'],
  ] as const) {
    const h = w[hipJ]
    const an = w[ankJ]
    const dx = (an.x - h.x) * S.S_LEG
    const dy = (an.y - h.y) * S.S_LEG
    const dz = (an.z - h.z) * S.S_LEG
    const r = solveChord(dx, dy, dz, A_TH, A_SH, 10.5, 48.8)
    out[chHip] = r.ang1
    out[chKnee] = r.ang2
    out[chFoot] = (() => {
      const toe = toeOf(Number(pose[footKey] ?? 0), plantedOf(pose, chFoot === 'footL' ? 'l' : 'r', rig))
      const shin = r.ang1 + r.ang2
      return toe === 'point' ? 1.3 * shin : toe === 'heel' ? 1.3 * shin - 0.7 : 0.06
    })()
    out[chFoot === 'footL' ? 'hipLz' : 'hipRz'] = clamp(r.yaw + legInherit, -0.7, 0.7)
  }
  return out
}

/* ------------------------------------------------------------------ */
/* clip emission                                                       */
/* ------------------------------------------------------------------ */

interface ClipSpec {
  name: string                    // house clip name
  loop: boolean
  keys: Array<{ t: number; pose: Record<string, number>; ease: string }>
  dur: number
  interpolation?: 'monotone'
}

const EASE_MAP: Record<string, string> = {
  linear: 'linear',
  easeIn: 'inCubic',
  easeInOut: 'inOutCubic',
  quadIn: 'inQuad',
  quadOut: 'outQuad',
  sine: 'inOutSine',
  expoOut: 'outExpo',
  backOut: 'outBack',
  spline: 'linear', // monotone C1 rides the clip-level interpolation
}

function emitClip(c: ClipSpec): string {
  const lines: string[] = []
  const loopArg = c.loop ? ', true' : ''
  lines.push(`const ${c.name} = makeClip('${c.name}', [`)
  for (const k of c.keys) {
    const channels = Object.entries(k.pose)
      .map(([ch, v]) => `${ch}: ${fmt(v)}`)
      .join(', ')
    lines.push(`  keyframe(${fmt(k.t)}, { ${channels} }, '${k.ease}'),`)
  }
  lines.push(`]${loopArg})`)
  if (c.interpolation === 'monotone') lines.push(`${c.name}.interpolation = 'monotone'`)
  lines.push('')
  return lines.join('\n')
}

/* contact frames → hit windows for the AttackDef layer */
const CONTACT_RE = /active|impact|contact|strike|buster|hit|whip|smash|drill|grip/i
function contactWindow(frames: RefFrame[], dur: number): { start: number; end: number; hitstop: number; nContact: number } {
  let t = 0
  const times: number[] = []
  let hitstopMs = 0
  for (const f of frames) {
    if ((f.hitstopMs ?? 0) > 0 || CONTACT_RE.test(f.phase ?? '')) times.push(t)
    hitstopMs = Math.max(hitstopMs, f.hitstopMs ?? 0)
    t += (f.durationMs ?? 0) / 1000
  }
  if (times.length === 0) return { start: dur * 0.3, end: dur * 0.5, hitstop: 0.05, nContact: 0 }
  return {
    start: Math.max(0.02, times[0] - 0.04),
    end: Math.min(dur - 0.03, times[times.length - 1] + 0.09),
    hitstop: clamp(hitstopMs / 1000, 0.05, 0.13),
    nContact: times.length,
  }
}

/* ------------------------------------------------------------------ */
/* per-file pipelines                                                  */
/* ------------------------------------------------------------------ */

let report = ''

function framesPipeline(
  file: string,
  startMarker: string,
  S: Scales,
  idMap: Array<{ refId: string; clipName: string }>,
): { clips: ClipSpec[]; meta: Array<{ clipName: string; refId: string; window: ReturnType<typeof contactWindow>; dur: number; rootTravel: number }> } {
  const { SPRITE_DATA, solvePose3D } = evalRegion(file, startMarker) as never as {
    SPRITE_DATA: { attacks: Array<{ id: string; name: string; weight: string; input: string; hitLevel: string; tekkenData: { startupF: number; activeF: number; recoveryF: number }; frames: RefFrame[] }> }
    solvePose3D: SolveFn
  }
  const byId = new Map<string, { clipName: string }>()
  for (const m of idMap) byId.set(m.refId, { clipName: m.clipName })
  const clips: ClipSpec[] = []
  const metas: Array<{ clipName: string; refId: string; window: ReturnType<typeof contactWindow>; dur: number; rootTravel: number }> = []
  for (const atk of SPRITE_DATA.attacks) {
    const mapping = byId.get(atk.id)
    if (!mapping) continue
    const frames = atk.frames
    const solved = frames.map(f => solvePose3D(f.pose as RefPose).w)
    const base = { pelvis: solved[0].pelvis, support: Math.max(solved[0].lAnk.y, solved[0].rAnk.y) }
    let t = 0
    const keys: ClipSpec['keys'] = []
    for (let i = 0; i < frames.length; i++) {
      keys.push({ t, pose: convertPose(frames[i].pose as RefPose, solved[i], S, base, 'euler'), ease: 'linear' })
      t += (frames[i].durationMs ?? 0) / 1000
    }
    // drop a degenerate final zero-length frame if present
    while (keys.length > 1 && keys[keys.length - 1].t === keys[keys.length - 2].t) keys.pop()
    const dur = t
    const win = contactWindow(frames, dur)
    const rootTravel = (solved[solved.length - 1].pelvis.x - solved[0].pelvis.x) * S.S_LEG
    clips.push({ name: mapping.clipName, loop: false, keys, dur })
    metas.push({ clipName: mapping.clipName, refId: atk.id, window: win, dur, rootTravel })
    report += `  ${atk.id} → ${mapping.clipName}: ${frames.length} frames, ${fmt(dur)}s, window ${fmt(win.start)}–${fmt(win.end)}\n`
  }
  return { clips, meta: metas }
}

function movementPipeline(): { clips: ClipSpec[]; ids: Array<{ short: string; refId: string; loop: boolean }> } {
  const { moves, solve, rawSpecs } = loadMovement()
  const S: Scales = { S_LEG: (A_TH + A_SH) / 208, S_ARM: (A_UA + A_FA) / 130 }
  const clips: ClipSpec[] = []
  const ids: Array<{ short: string; refId: string; loop: boolean }> = []
  for (let mi = 0; mi < moves.length; mi++) {
    const mv = moves[mi]
    const spec = rawSpecs[mi]
    const kfs = spec.keyframes
    const dur = spec.frameCount / 60
    const solved = kfs.map(kf => solve(kf.pose).w)
    const base = { pelvis: solved[0].pelvis, support: Math.max(solved[0].lAnk.y, solved[0].rAnk.y) }
    const usesSpline = kfs.some(k => (k.ease || 'sine') === 'spline')
    const keys: ClipSpec['keys'] = kfs.map((kf, i) => ({
      t: kf.t * dur,
      pose: convertPose(kf.pose, solved[i], S, base, 'movement'),
      ease: EASE_MAP[kf.ease ?? 'sine'] ?? 'inOutSine',
    }))
    const short = mv.id.replace(/^move_\d+_/, '').replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase()
    const clipName = 'sm' + short.replace(/(^|_)([a-z])/g, (_m, p1, p2) => p2.toUpperCase()).replace(/^sm/, 'sm')
    clips.push({ name: clipName, loop: spec.loop, keys, dur, interpolation: usesSpline ? 'monotone' : undefined })
    ids.push({ short: clipName, refId: mv.id, loop: spec.loop })
    report += `  ${mv.id} → ${clipName}: ${kfs.length} keys, ${fmt(dur)}s, loop ${spec.loop}\n`
  }
  return { clips, ids }
}

/* ------------------------------------------------------------------ */
/* build                                                               */
/* ------------------------------------------------------------------ */

const HAND_S: Scales = { S_LEG: (A_TH + A_SH) / 182, S_ARM: (A_UA + A_FA) / 114 }
const LEG_S: Scales = HAND_S

const PUNCH_IDS: Array<{ refId: string; clipName: string }> = [
  { refId: 'punch_01_combo_jab', clipName: 'shJab' },
  { refId: 'punch_02_combo_cross', clipName: 'shCross' },
  { refId: 'punch_03_combo_fg_hook', clipName: 'shHook' },
  { refId: 'punch_04_combo_liver_blow', clipName: 'shLiver' },
  { refId: 'punch_05_combo_deathfist', clipName: 'shDeathfist' },
  { refId: 'punch_06_skill_low_hammer', clipName: 'shLowHammer' },
  { refId: 'punch_07_skill_ewgf_upper', clipName: 'shEwgf' },
  { refId: 'punch_08_skill_chain_rush', clipName: 'shChainRush' },
  { refId: 'punch_09_skill_slip_dual', clipName: 'shSlipDual' },
  { refId: 'punch_10_skill_spin_backfist', clipName: 'shSpinBackfist' },
  { refId: 'punch_11_arrow_fwd_spear', clipName: 'shFwdSpear' },
  { refId: 'punch_12_arrow_back_evade', clipName: 'shBackEvade' },
  { refId: 'punch_13_arrow_down_chin', clipName: 'shDownChin' },
  { refId: 'punch_14_arrow_up_shoryu', clipName: 'shShoryu' },
  { refId: 'punch_15_arrow_df_shoulder', clipName: 'shDfShoulder' },
  { refId: 'punch_16_arrow_run_superman', clipName: 'shSuperman' },
  { refId: 'punch_17_dash_gale_jab', clipName: 'shGaleJab' },
  { refId: 'punch_18_dash_hold_lv1', clipName: 'shDashHold' },
  { refId: 'punch_19_power_dash_max', clipName: 'shPowerDashMax' },
  { refId: 'punch_20_dash_low_slide', clipName: 'shLowSlide' },
  { refId: 'punch_21_air_snap_jab', clipName: 'shAirSnapJab' },
  { refId: 'punch_22_air_fg_hook', clipName: 'shAirFgHook' },
  { refId: 'punch_23_air_double_hammer', clipName: 'shAirHammer' },
  { refId: 'punch_24_djump_sky_upper', clipName: 'shSkyUpper' },
  { refId: 'punch_25_air_dive_drill', clipName: 'shDiveDrill' },
  { refId: 'punch_26_air_back_backfist', clipName: 'shAirBackfist' },
  { refId: 'punch_27_djump_air_rush', clipName: 'shAirRush' },
  { refId: 'punch_28_djump_air_dash', clipName: 'shAirDash' },
]

const KICK_IDS: Array<{ refId: string; clipName: string }> = [
  { refId: 'kick_01_light_front_thrust', clipName: 'shFrontThrust' },
  { refId: 'kick_02_light_stature_sweep', clipName: 'shStatureSweep' },
  { refId: 'kick_03_light_flamingo_roundhouse', clipName: 'shFlamingo' },
  { refId: 'kick_04_heavy_air_black_wing', clipName: 'shBlackWing' },
  { refId: 'kick_05_heavy_backlash_360', clipName: 'shBacklash' },
  { refId: 'kick_06_heavy_axe_crescent', clipName: 'shAxeCrescent' },
  { refId: 'kick_07_pos_up_flash_kick', clipName: 'shUpFlashKick' },
  { refId: 'kick_08_pos_back_counter_thrust', clipName: 'shBackCounterThrust' },
  { refId: 'kick_09_air_neutral_meteor_heel', clipName: 'shMeteorHeel' },
  { refId: 'kick_10_double_jump_tornado_540', clipName: 'shTornado540' },
  { refId: 'kick_11_double_jump_up_scissor', clipName: 'shUpScissor' },
  { refId: 'kick_12_air_dive_drill_kick', clipName: 'shDiveDrillKick' },
  { refId: 'kick_13_special_dash_slash_kick', clipName: 'shDashSlashKick' },
]

const punches = framesPipeline('animation hand.txt', 'const BASE_POSE', HAND_S, PUNCH_IDS)
const kicks = framesPipeline('animation leg.txt', 'const SPRITE_DATA', LEG_S, KICK_IDS)
const movement = movementPipeline()

/* movement clips re-named onto the house locomotion names for the swap set */
const SWAP: Array<[string, string]> = [
  ['smIdleCombat', 'idle'],
  ['smIdleCombat', 'combatIdle'],
  ['smRunForward', 'run'],
  ['smWalkRetreat', 'backpedal'],
  ['smJumpVertical', 'jump'],
  ['smJumpForward', 'jumpLeap'],
  ['smDoubleJumpFlip', 'airJump'],
  ['smLandingImpact', 'land'],
  ['smBrakeSkid', 'brake'],
]

function main(): void {
  const out: string[] = []
  out.push(`/** STICKMAN RISING — THE SHADOW SET (generated; do not hand-edit).
 *
 * A 1:1 transcription of the three uploaded Shadow Ronin animator workbenches
 * (upload/animation hand.txt · animation leg.txt · movement.txt) into this
 * engine's clip format — matched with scripts/match-shadow.ts. Every authored
 * frame/keyframe is solved by the reference's own solvePose3D rig and
 * retargeted through the house's two-bone laws; see the converter header for
 * the channel map and documented adaptations.
 *
 * Coverage: ${punches.clips.length} punches · ${kicks.clips.length} kicks · ${movement.clips.length} locomotion moves.
 * The locomotion swap set (idle/run/backpedal/jump/jumpLeap/airJump/land/brake)
 * carries the HOUSE clip names so the player, gait planner, equipment
 * variants and crossfades pick them up transparently.
 *
 * Conversion report (auto-generated):
 *${report.split('\n').filter(Boolean).map(l => l).join('\n * ')}
 */

import { keyframe, makeClip, type Clip } from './animator'
`)

  // punch clips
  for (const c of punches.clips) out.push(emitClip(c))
  out.push(`export const SHADOW_PUNCH_CLIPS: Record<string, Clip> = {`)
  for (const c of punches.clips) out.push(`  ${c.name},`)
  out.push(`}`)
  out.push('')

  // kick clips (full leg.txt set: registered ids + the remaining kicks)
  for (const c of kicks.clips) out.push(emitClip(c))
  out.push(`export const SHADOW_KICK_CLIPS: Record<string, Clip> = {`)
  for (const c of kicks.clips) out.push(`  ${c.name},`)
  out.push(`}`)
  out.push('')

  // movement clips
  for (const c of movement.clips) out.push(emitClip(c))
  out.push(`export const SHADOW_MOVE_CLIPS: Record<string, Clip> = {`)
  for (const c of movement.clips) out.push(`  ${c.name},`)
  out.push(`}`)
  out.push('')

  // house-name locomotion swap aliases
  out.push(`/* ---- the player locomotion swap set (house clip names) ---- */`)
  out.push(`function rename(base: Clip, name: string): Clip {`)
  out.push(`  return { ...base, name }`)
  out.push(`}`)
  out.push(``)
  for (const [src, house] of SWAP) {
    const varName = 'SHADOW_' + house.replace(/(^|_)([a-z])/g, (_m: string, _p1: string, p2: string) => p2.toUpperCase()) + '_CLIP'
    out.push(`export const ${varName}: Clip = rename(${src}, '${house}')`)
  }
  out.push('')

  // metadata for the AttackDef layer
  out.push(`export interface ShadowMetaEntry { refId: string; dur: number; window: { start: number; end: number }; hitstop: number; nContact: number; rootTravel: number }`)
  out.push(`export const SHADOW_META: Record<string, ShadowMetaEntry> = {`)
  const allMeta = [...punches.meta, ...kicks.meta]
  for (const m of allMeta) {
    out.push(`  ${m.clipName}: { refId: '${m.refId}', dur: ${fmt(m.dur)}, window: { start: ${fmt(m.window.start)}, end: ${fmt(m.window.end)} }, hitstop: ${fmt(m.window.hitstop)}, nContact: ${m.window.nContact}, rootTravel: ${fmt(m.rootTravel)} },`)
  }
  out.push(`}`)
  out.push('')

  const text = out.join('\n')
  writeFileSync(resolve(ROOT, 'src/game/anim/shadow-clips.ts'), text)
  console.log(`wrote src/game/anim/shadow-clips.ts (${(text.length / 1024).toFixed(1)} KB)`)
  console.log(report)
}
main()
