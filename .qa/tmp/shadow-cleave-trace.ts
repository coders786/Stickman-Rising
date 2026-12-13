/** SCRATCH: trace blade tip + window for a shadow-set cleave failure.
 * Run: bun .qa/tmp/shadow-cleave-trace.ts shJab
 */
import { Player } from '../../src/game/entities/player'
import { Input } from '../../src/game/core/input'
import { FX } from '../../src/game/fx/fx'
import { Enemy } from '../../src/game/entities/enemy'
import { resolveEnemyHit } from '../../src/game/combat/hit-resolution'
import { ATTACKS } from '../../src/game/combat/attacks'
import type { WorldRef } from '../../src/game/core/types'

const id = process.argv[2] ?? 'shJab'
const dt = 1 / 60
const input = new Input(), p = new Player(), fx = new FX(), noop = () => {}
const enemies: Enemy[] = []
const w = {
  time: 0, timeScale: 1, arenaMinX: -5000, arenaMaxX: 5000, enemies, input, fx,
  audio: { play: noop }, cam: { addTrauma: noop },
  hitEnemy: (eid: number, _b: unknown, atk: Parameters<typeof resolveEnemyHit>[1]) => {
    const e = enemies.find((x) => x.id === eid)!
    return resolveEnemyHit(e, atk, p.face, p.x)
  },
} as unknown as WorldRef
p.reset(400)
p.swordDrawn = true
const def = ATTACKS[id]
console.log(`${id}: clip.dur=${def.clip.dur.toFixed(3)} window=[${def.hit.start},${def.hit.end}] pad=${def.hit.pad ?? '-'} moveX=${def.moveX ?? '-'} kind=${def.kind}`)
for (let i = 0; i < 5; i++) {
  const e = new Enemy('grunt', 400 + p.face * (34 + i * 26), 1)
  e.spawning = false; e.state = 'chase'; e.face = -1 as 1 | -1
  e.hp = 99999
  enemies.push(e)
}
p.startAttack(def, w)
let frames = 0
while (p.state === 'attack' && frames++ < 400) {
  w.time += dt; p.update(dt, w); input.endFrame(dt)
  for (const e of enemies) { e.x = 400 + p.face * (34 + enemies.indexOf(e) * 26) }
  const b = p.blade
  const tipD = Math.round(Math.max(b.tx, b.bx) - 400) // tip x distance from player center
  const dmg = enemies.map((e) => Math.round(99999 - e.hp)).join(' ')
  const inWin = p.state === 'attack' ? (frames * dt >= def.hit.start && frames * dt <= def.hit.end + 0.06 ? 'WIN' : '...') : 'END'
  const pose = (p as unknown as { pose: number[] }).pose
  /* channels: shR=14 elR=15 wrR=16 */
  const sum = pose ? (pose[14] + pose[15] + pose[16]) : NaN
  console.log(`t=${(frames * dt).toFixed(3)} ${inWin} grip=${Math.round(b.bx - 400)} tip=${tipD} yTip=${Math.round(b.ty)} shR=${pose?.[14]?.toFixed(2)} elR=${pose?.[15]?.toFixed(2)} wrR=${pose?.[16]?.toFixed(2)} sum=${sum.toFixed(2)} dmg=[${dmg}]`)
}
