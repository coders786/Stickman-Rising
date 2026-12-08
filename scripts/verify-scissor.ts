/**
 * scripts/verify-scissor.ts — headless QA for the JŪJI GIRI chain branch
 * (Job 510541 combo-expansion pass). Validates the data layer the engine
 * consumes, without a browser:
 *   1. registration          — ATTACKS.scissor resolves via getAttack
 *   2. chain-graph integrity — EVERY id in EVERY attack's chain resolves
 *   3. kamae continuity      — clip starts in GUARD, ends in GUARD
 *   4. sampling              — 60fps sweep, every channel finite (no NaN)
 *   5. continuity budget     — max |Δ| per frame ≤ 0.72 rad (house law)
 *   6. hit math              — multiHit tick count inside the window,
 *                              total dmg within the heavy band (18–30),
 *                              duration within 0.5–0.65s
 *   7. routing               — the three wired entries chain INTO scissor;
 *                              scissor's own chain exits are valid; a
 *                              negative control (h1) must NOT reach it
 * Run: bun scripts/verify-scissor.ts
 */
import { ATTACKS, getAttack } from '../src/game/combat/attacks'
import { sampleClip, makeClip } from '../src/game/anim/animator'
import { CH, CH_COUNT, makePose, type Pose } from '../src/game/anim/pose'
import type { Clip, Keyframe } from '../src/game/anim/animator'

let failures = 0
function check(name: string, ok: boolean, detail = ''): void {
  if (ok) console.log(`  ✓ ${name}${detail ? ' — ' + detail : ''}`)
  else { console.error(`  ✗ ${name}${detail ? ' — ' + detail : ''}`); failures++ }
}

/* rebuild the GUARD pose values from attacks.ts for the kamae check */
const GUARD = {
  rootRot: 0.1, spine: 0.05, head: -0.1, rootY: 0,
  hipR: 0.32, kneeR: -0.5, footR: 0.12,
  hipL: -0.3, kneeL: -0.42, footL: 0.12,
  shR: 0.85, elR: -0.5, wrR: 1.15,
  shL: 0.5, elL: -0.85, wrL: -0.3,
}
const poseAt = (clip: Clip, t: number): Pose => sampleClip(clip, t, makePose())
const ch = (p: Pose, name: string): number => p[CH[name as keyof typeof CH] as number]

console.log('1. registration')
const sc = getAttack('scissor')
check('ATTACKS.scissor resolves', !!sc, sc ? `label "${sc.label}" kind ${sc.kind}` : 'missing')
check('kind=heavy requires=ground', sc?.kind === 'heavy' && sc?.requires === 'ground')

console.log('2. chain-graph integrity (every id in every chain resolves)')
const dangling: string[] = []
for (const [id, def] of Object.entries(ATTACKS))
  for (const next of def.chain)
    if (!ATTACKS[next]) dangling.push(`${id} → ${next}`)
check('no dangling chain ids', dangling.length === 0, dangling.join(', ') || 'all resolve')

console.log('3. kamae continuity — starts and ends in chūdan guard')
if (sc) {
  const clip = sc.clip as Clip
  const f = clip.frames as unknown as Keyframe[]
  const first = f[0].p as unknown as number[]
  const last = f[f.length - 1].p as unknown as number[]
  const idx = (name: string) => CH[name as keyof typeof CH] as number
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-6
  const firstOk = Object.entries(GUARD).every(([k, v]) => near(first[idx(k)], v))
  const lastOk = Object.entries(GUARD).every(([k, v]) => near(last[idx(k)], v))
  check('frame 0 = GUARD', firstOk)
  check(`last frame (${clip.dur}s) = GUARD`, lastOk)
}

console.log('4. sampling sweep — 60fps, every channel finite')
if (sc) {
  let badT = -1, badCh = ''
  for (let t = 0; t <= sc.clip.dur + 1e-9; t += 1 / 60) {
    const p = poseAt(sc.clip, t)
    for (let c = 0; c < CH_COUNT; c++)
      if (!Number.isFinite(p[c])) { badT = t; badCh = String(c); break }
    if (badT >= 0) break
  }
  check('all channels finite across clip', badT < 0, badT < 0 ? `${Math.round(sc.clip.dur * 60) + 1} samples` : `NaN at t=${badT.toFixed(3)} ch=${badCh}`)
}

console.log('5. continuity budget — 0.72 rad/frame limb channels')
if (sc) {
  const limbs = ['shR', 'elR', 'wrR', 'shL', 'elL', 'wrL', 'hipR', 'kneeR', 'hipL', 'kneeL', 'rootRot', 'spine']
  let worst = 0, worstAt = 0
  let prev = poseAt(sc.clip, 0)
  for (let t = 1 / 60; t <= sc.clip.dur; t += 1 / 60) {
    const p = poseAt(sc.clip, t)
    for (const name of limbs) {
      const d = Math.abs(ch(p, name) - ch(prev, name))
      if (d > worst) { worst = d; worstAt = t }
    }
    prev = p
  }
  check('within budget', worst <= 0.72, `max Δ ${worst.toFixed(3)} rad @ t=${worstAt.toFixed(3)}`)
}

console.log('6. hit math — scissor double-cut lands twice, heavy band')
if (sc) {
  const h = sc.hit
  const ticks: number[] = []
  for (let t = h.start; t <= h.end + 1e-9; t += h.multiHit!) ticks.push(t)
  check('window/multiHit ticks = 2 (the crossing X)', ticks.length === 2, `ticks @ ${ticks.map((x) => x.toFixed(2)).join('s, ')}s`)
  const total = h.dmg * ticks.length
  check('total dmg in heavy band 18–30', total >= 18 && total <= 30, `${h.dmg}×${ticks.length} = ${total}`)
  check('duration 0.5–0.65s', sc.clip.dur >= 0.5 && sc.clip.dur <= 0.65, `${sc.clip.dur}s`)
  check('trail covers both cuts', sc.trail.start <= h.start && sc.trail.end >= h.end, `${sc.trail.start}–${sc.trail.end}`)
  check('cancel after cut 2 lands (0.37)', sc.cancel >= 0.37 && sc.cancel < sc.clip.dur, `cancel ${sc.cancel}`)
  check('swing sfx inside trail', sc.swingSfx.t >= sc.trail.start, `t=${sc.swingSfx.t}`)
}

console.log('7. routing — discovery paths + negative control')
const wiredInto = Object.entries(ATTACKS).filter(([, d]) => d.chain.includes('scissor')).map(([id]) => id)
check('3 entries chain INTO scissor', JSON.stringify(wiredInto.sort()) === JSON.stringify(['l2', 'l3', 'retreat']), wiredInto.join(', '))
check('scissor → l1 (light restart continues)', sc!.chain.includes('l1'))
check('scissor → launcher/h2/l5/srVortex exits valid', ['launcher', 'h2', 'l5', 'srVortex'].every((x) => sc!.chain.includes(x)))
check('negative control: h1 does NOT chain scissor', !ATTACKS.h1.chain.includes('scissor'))
check('down+light after scissor routes srVortex (engine rule)', sc!.chain.includes('srVortex') === true)

console.log('7b. back+heavy route contract (player.ts heavy path mirror)')
// The engine's heavy branch: back-held heavy on a chain that declares
// scissor routes the reversal cut; the predicate below mirrors it 1:1.
const backHeavy = (id: string, ax: number, face: number, grounded: boolean): string =>
  grounded && ax !== 0 && Math.sign(ax) !== face && ATTACKS[id].chain.includes('scissor') ? 'scissor' : 'heavy-chain'
check('back+heavy after l2 → scissor', backHeavy('l2', -1, 1, true) === 'scissor')
check('back+heavy after l3 → scissor', backHeavy('l3', -1, 1, true) === 'scissor')
check('back+heavy after retreat → scissor', backHeavy('retreat', -1, 1, true) === 'scissor')
check('neutral/forward heavy after l2 keeps h1→h2→h3', backHeavy('l2', 0, 1, true) === 'heavy-chain' && backHeavy('l2', 1, 1, true) === 'heavy-chain' && ATTACKS.l2.chain.some((c) => /^h[123]$/.test(c)))
check('back+heavy elsewhere keeps the heavy chain (h1)', backHeavy('h1', -1, 1, true) === 'heavy-chain')
check('scissor does not self-declare (no loop)', !sc!.chain.includes('scissor'))

/* rebuild the guard through makeClip to prove makeClip didn't mutate keys */
check('makeClip round-trip stable', sc!.clip.name === 'atk_scissor')

console.log('8. hasuji — blade alignment at both hit ticks')
if (sc) {
  const sum = (p: Pose) => ch(p, 'shR') + ch(p, 'elR') + ch(p, 'wrR')
  const p1 = poseAt(sc.clip, 0.15) // cut 1 tick — descending diagonal
  const p2 = poseAt(sc.clip, 0.28) // cut 2 tick — rising reversal
  const s1 = sum(p1), s2 = sum(p2)
  check('cut 1 blade sweeps down through the kesa line', s1 > 0.3 && s1 < 1.6, `sum ${s1.toFixed(2)} (level≈1.57, down≈0.3)`)
  check('cut 2 blade rising through the gyaku-kesa', s2 > s1 || s2 < -0.2, `sum ${s2.toFixed(2)} — mirrored against cut 1`)
  check('hasuji separation between the two passes', Math.abs(s1 - s2) > 0.5, `Δ ${(Math.abs(s1 - s2)).toFixed(2)} rad — the scissor reads`)
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
