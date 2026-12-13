/** Where is the launcher's striking limb (and the player) during its hit
 * window? Print the live world segment per frame vs a body at gap 34. */
import { Player } from '../../src/game/entities/player'
import { Input } from '../../src/game/core/input'
import { FX } from '../../src/game/fx/fx'
import { Enemy } from '../../src/game/entities/enemy'
import { resolveEnemyHit } from '../../src/game/combat/hit-resolution'
import { ATTACKS } from '../../src/game/combat/attacks'
import { unarmedAttack } from '../../src/game/combat/unarmed'
import type { WorldRef } from '../../src/game/core/types'
const noop = () => {}

const id = process.argv[2] ?? 'launcher'
const gap = Number(process.argv[3] ?? 34)
const input = new Input(), p = new Player() as any, fx = new FX()
const enemies: Enemy[] = []
const w = {
  time: 0, timeScale: 1, arenaMinX: -5000, arenaMaxX: 5000, enemies, input, fx,
  audio: { play: noop }, cam: { addTrauma: noop }, addHitstop: noop,
  hitEnemy: (eid: number, _b: unknown, atk: never) =>
    resolveEnemyHit(enemies.find((x) => x.id === eid)!, atk, p.face, p.x),
  enemyStrikePlayer: () => 'miss',
} as unknown as WorldRef
p.reset(400); p.swordDrawn = false
const e = new Enemy('grunt', 400 + gap, 1)
e.spawning = false; e.state = 'stand'; e.face = -1; e.hp = 999999; e.id = 1
enemies.push(e)
const def = unarmedAttack((ATTACKS as any)[id]) as any
console.log('def', id, 'win', def.hit.start, '-', def.hit.end, 'dur', def.clip.dur.toFixed(2), 'joint', def.strikeHand, def.strikeJoint)
p.startAttack(def, w)
const hp0 = e.hp
for (let f = 0; f < 200; f++) {
  w.time += 1 / 60; p.update(1 / 60, w); e.update(1 / 60, w); input.endFrame(1 / 60)
  const t = p.action?.animT ?? -1
  if (t >= 0 && t <= def.hit.end + 0.06) {
    const ls = p.blade ?? {}
    console.log(`t=${t.toFixed(3)} p=(${(p.x as number).toFixed(0)},${(p.y as number).toFixed(0)}) blade b(${ls.bx},${ls.by}) t(${ls.tx},${ls.ty}) e=(${e.x.toFixed(0)},${e.y.toFixed(0)}) hp=${e.hp}`)
  }
  if (p.state !== 'attack') break
}
console.log('dmg dealt:', hp0 - e.hp)
