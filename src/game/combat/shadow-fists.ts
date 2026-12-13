/** STICKMAN RISING — THE SHADOW FIST SET (attack definitions).
 *
 * The gameplay layer for the Shadow Set clips transcribed 1:1 in
 * anim/shadow-clips.ts (converter: scripts/match-shadow.ts). These are the
 * empty-hand moves from the uploaded 28-punch / 13-kick animator workbenches,
 * wired into the existing routes so the player discovers them live:
 *
 *   · J,J,J,J,J (sheathed neutral) — the reference's own 5-hit repetitive
 *     key-press combo string: SNAP JAB → CROSS → HOOK → LIVER → DEATHFIST
 *     (punch_01..05 — "P (Hit 1)".."P×5 (Finisher)")
 *   · Air J,J — AIR SNAP JAB → AIR FOREGROUND HOOK (punch_21/22)
 *   · K routes — FRONT THRUST (forward, kick_01) · STATURE SWEEP (down,
 *     kick_02) · 360° BACKLASH (back, kick_05) · neutral cycle FLAMINGO
 *     ROUNDHOUSE → UP FLASH KICK → AXE CRESCENT
 *
 * BEAT PLACEMENT — every window/hitstop derives from SHADOW_META, i.e. the
 * reference's own authored contact frames (hitstopMs micro-stops and the
 * active/impact frame phases), on the same beat grid the clips emit.
 * Balance follows the house bands: light 8–12 dmg on 0.16–0.29s clips,
 * heavy 18–24 on 0.34–0.42s, finisher 24 with breakGuard.
 *
 * The remaining 36 transcribed clips stay exposed through the __srShadow QA
 * handle (window.__srShadow.clips) for evaluation and future wiring.
 */
import type { AttackDef, AttackHit, AttackKind } from './attacks'
import type { Traj3D } from './attacks'
import { SHADOW_KICK_CLIPS, SHADOW_META, SHADOW_PUNCH_CLIPS } from '../anim/shadow-clips'
import type { Clip } from '../anim/animator'
import type { SfxName } from '../audio/audio'

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

interface FistSpec {
  id: string
  label: string
  kind: AttackKind
  requires: 'ground' | 'air'
  clip: Clip
  dmg: number
  kb: number
  kbY?: number
  launch?: number
  juggle?: number
  stagger?: number
  shake?: number
  heavy?: boolean
  breakGuard?: boolean
  multiHit?: number
  moveX?: number
  moveXAt?: number
  moveY?: number
  moveYAt?: number
  float?: number
  chain: string[]
  sfx?: SfxName
  limb: 'left' | 'right'
  joint: 'hand' | 'foot' | 'elbow' | 'knee' | 'shoulder'
  /** Declared sword-arm trajectory for the drawn-blade read (attacks.ts
   * Traj3D). WITHOUT one, the arc solver derives its profile from the
   * clip's own right-arm channels — and an empty-hand clip leaves that arm
   * in GUARD, so the blade stays pitched near vertical (tip ~14px past the
   * grip) and the move cannot cleave past body 2 (measured: shJab 2/5,
   * shBacklash 2/5, shAxeCrescent 3/5 on the 26px pack). Declared trajs
   * aim the edge forward through the strike. */
  traj?: Traj3D
}

const SPECS: FistSpec[] = [
  /* ---- THE 5-HIT REPETITIVE KEY-PRESS STRING (punch_01..05) ---- */
  {
    id: 'shJab', label: 'SNAP LEAD JAB', kind: 'light', requires: 'ground',
    clip: SHADOW_PUNCH_CLIPS.shJab, dmg: 8, kb: 110, stagger: 0.16, shake: 0.06,
    // drawn-blade snap thrust: chamber up, level drive through the pack at
    // CHEST band (78) — the torso band leaves the blade tip below the body
    // spheres' mass; the chest band rides the kissaki through torso height,
    // which is what actually reaches the 4th body of a tight pack.
    traj: { a0: 1.30, a1: 0.08, y0: -0.18, y1: 0.12, e0: 0.5, e1: 0.96, band: 78 },
    chain: ['shCross', 'l1', 'launcher'], limb: 'left', joint: 'hand',
  },
  {
    id: 'shCross', label: 'REAR CROSS STRAIGHT', kind: 'light', requires: 'ground',
    clip: SHADOW_PUNCH_CLIPS.shCross, dmg: 9, kb: 130, stagger: 0.18, shake: 0.07,
    chain: ['shHook', 'l1'], limb: 'right', joint: 'hand',
  },
  {
    id: 'shHook', label: 'FOREGROUND WHIPPING HOOK', kind: 'light', requires: 'ground',
    clip: SHADOW_PUNCH_CLIPS.shHook, dmg: 11, kb: 150, stagger: 0.2, shake: 0.09,
    chain: ['shLiver', 'l2'], limb: 'right', joint: 'hand',
  },
  {
    id: 'shLiver', label: 'DEEP LIVER-BLOW RIP', kind: 'heavy', requires: 'ground',
    clip: SHADOW_PUNCH_CLIPS.shLiver, dmg: 16, kb: 170, kbY: 60, stagger: 0.26, shake: 0.12, heavy: true,
    chain: ['shDeathfist', 'h1'], limb: 'right', joint: 'hand', sfx: 'swingHeavy',
  },
  {
    id: 'shDeathfist', label: 'EXPLOSIVE DEATHFIST', kind: 'finisher', requires: 'ground',
    clip: SHADOW_PUNCH_CLIPS.shDeathfist, dmg: 24, kb: 300, stagger: 0.42, shake: 0.26,
    heavy: true, breakGuard: true, moveX: 110, moveXAt: 0.08,
    chain: ['l1', 'launcher'], limb: 'right', joint: 'hand', sfx: 'swingHeavy',
  },
  /* ---- AIR STRING (punch_21/22) ---- */
  {
    id: 'shAirSnapJab', label: 'AIR SNAP JAB', kind: 'air', requires: 'air',
    clip: SHADOW_PUNCH_CLIPS.shAirSnapJab, dmg: 8, kb: 90, stagger: 0.14, shake: 0.05, float: 0.6,
    chain: ['shAirFgHook', 'a1'], limb: 'left', joint: 'hand',
  },
  {
    id: 'shAirFgHook', label: 'AIR FOREGROUND HOOK', kind: 'air', requires: 'air',
    clip: SHADOW_PUNCH_CLIPS.shAirFgHook, dmg: 10, kb: 120, stagger: 0.16, shake: 0.07, float: 0.6,
    chain: ['a1', 'a2'], limb: 'right', joint: 'hand',
  },
  /* ---- KICK ROUTES (kick_01/02/03/05/06/07) ---- */
  {
    id: 'shFrontThrust', label: 'FRONT THRUST KICK', kind: 'light', requires: 'ground',
    clip: SHADOW_KICK_CLIPS.shFrontThrust, dmg: 12, kb: 200, stagger: 0.22, shake: 0.1,
    chain: ['l1', 'launcher'], limb: 'right', joint: 'foot',
  },
  {
    id: 'shStatureSweep', label: 'LOW STATURE SWEEP', kind: 'light', requires: 'ground',
    clip: SHADOW_KICK_CLIPS.shStatureSweep, dmg: 10, kb: 130, kbY: 40, stagger: 0.2, shake: 0.08,
    chain: ['l1'], limb: 'right', joint: 'foot',
  },
  {
    id: 'shFlamingo', label: 'FLAMINGO ROUNDHOUSE', kind: 'light', requires: 'ground',
    clip: SHADOW_KICK_CLIPS.shFlamingo, dmg: 11, kb: 170, stagger: 0.2, shake: 0.09,
    chain: ['shUpFlashKick', 'l1'], limb: 'right', joint: 'foot',
  },
  {
    id: 'shUpFlashKick', label: 'UP FLASH LAUNCHER KICK', kind: 'launcher', requires: 'ground',
    clip: SHADOW_KICK_CLIPS.shUpFlashKick, dmg: 13, kb: 90, launch: -430, kbY: -260, stagger: 0.3, shake: 0.16,
    chain: ['a1', 'shAirSnapJab'], limb: 'right', joint: 'foot', sfx: 'swingHeavy',
  },
  {
    id: 'shBacklash', label: '360° BACKLASH HEEL', kind: 'spin', requires: 'ground',
    clip: SHADOW_KICK_CLIPS.shBacklash, dmg: 19, kb: 250, kbY: -50, stagger: 0.34, shake: 0.18, heavy: true,
    // the heel wraps behind, the blade comes around level through the row
    // (the spin pattern the charged sword set uses — a0 2.8 → a1 level,
    // deep yaw wrap)
    traj: { a0: 2.8, a1: 0.05, y0: -0.75, y1: 0.7, e0: 0.5, e1: 0.92, band: 48 },
    chain: ['l1'], limb: 'right', joint: 'foot', sfx: 'swingHeavy',
  },
  {
    id: 'shAxeCrescent', label: 'AXE CRESCENT SLAM', kind: 'heavy', requires: 'ground',
    clip: SHADOW_KICK_CLIPS.shAxeCrescent, dmg: 21, kb: 230, kbY: 90, stagger: 0.38, shake: 0.22,
    heavy: true, breakGuard: true, chain: ['l1', 'h1'], limb: 'right', joint: 'foot', sfx: 'swingHeavy',
    // overhead axe: blade raised past vertical, then driven down through
    // the pack at chest height
    traj: { a0: -1.15, a1: 0.85, y0: -0.38, y1: 0.42, e0: 0.5, e1: 0.98, band: 52 },
  },
]

function buildDef(s: FistSpec): AttackDef {
  const meta = SHADOW_META[s.id]
  const win = meta
    ? { start: meta.window.start, end: meta.window.end }
    : { start: 0.3, end: 0.5 }
  const dur = meta?.dur ?? s.clip.dur
  const hit: AttackHit = {
    start: win.start,
    end: win.end,
    dmg: s.dmg,
    stagger: s.stagger ?? (s.heavy ? 0.4 : 0.2),
    kb: s.kb,
    kbY: s.kbY,
    launch: s.launch,
    juggle: s.juggle,
    hitstop: meta?.hitstop ?? (s.heavy ? 0.09 : 0.06),
    shake: s.shake ?? (s.heavy ? 0.15 : 0.07),
    heavy: !!s.heavy,
    multiHit: s.multiHit ?? (meta && meta.nContact >= 3 ? 0.1 : undefined),
    breakGuard: s.breakGuard,
    pad: s.joint === 'foot' ? 6 : 5,
  }
  const trail = {
    start: Math.max(0.02, win.start - 0.08),
    end: win.end + 0.1,
  }
  return {
    id: s.id,
    label: s.label,
    kind: s.kind,
    requires: s.requires,
    clip: s.clip,
    hit,
    trail,
    traj: s.traj,
    swingSfx: {
      t: Math.max(0.02, trail.start - 0.03),
      name: (s.sfx ?? (s.heavy ? 'swingHeavy' : 'swing')) as SfxName,
    },
    cancel: Math.max(win.end, Math.min(dur - 0.02, win.end + 0.12)),
    chain: s.chain,
    moveX: s.moveX,
    moveXAt: s.moveXAt,
    moveY: s.moveY,
    moveYAt: s.moveYAt,
    float: s.float,
    strikeHand: s.limb,
    strikeJoint: s.joint,
  }
}

/** The Shadow Fist set — registered into ATTACKS and reachable through the
 * sheathed J-string / K-routes (see Player.pickPunch / pickKick edits). */
export const SHADOW_FIST_ATTACKS: Record<string, AttackDef> = {}
for (const s of SPECS) SHADOW_FIST_ATTACKS[s.id] = buildDef(s)

/* ------------------------------------------------------------------ */
/* QA handle (console): the full transcription library +
 *   __srShadow.attacks.shDeathfist → e.g.
 *   __sr.player.startAttack(__srShadow.attacks.shJab, __sr.worldRef)     */
/* ------------------------------------------------------------------ */
if (typeof window !== 'undefined') {
  const w = window as unknown as Record<string, unknown>
  if (w.__srShadow === undefined) {
    w.__srShadow = {
      punches: SHADOW_PUNCH_CLIPS,
      kicks: SHADOW_KICK_CLIPS,
      attacks: SHADOW_FIST_ATTACKS,
    }
  }
}
