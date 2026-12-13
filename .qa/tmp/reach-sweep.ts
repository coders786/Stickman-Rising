/** At which standoff does each chain attack actually connect?
 * Enemies orbit at ~70px (grunt), not 34 — sweep the real range. */
import { Player } from '../../src/game/entities/player'
import { Input } from '../../src/game/core/input'
import { FX } from '../../src/game/fx/fx'
import { Enemy } from '../../src/game/entities/enemy'
import { resolveEnemyHit } from '../../src/game/combat/hit-resolution'
import { ATTACKS } from '../../src/game/combat/attacks'
import { unarmedAttack } from '../../src/game/combat/unarmed'
import type { WorldRef } from '../../src/game/core/types'
const noop = () => {}

function connect(id: string, gap: number, drawn: boolean) {
  const input = new Input(), p = new Player() as any, fx = new FX()
  const enemies: Enemy[] = []
  const w = {
    time: 0, timeScale: 1, arenaMinX: -5000, arenaMaxX: 5000, enemies, input, fx,
    audio: { play: noop }, cam: { addTrauma: noop }, addHitstop: noop,
    hitEnemy: (eid: number, _b: unknown, atk: never) =>
      resolveEnemyHit(enemies.find((x) => x.id === eid)!, atk, p.face, p.x),
    enemyStrikePlayer: () => 'miss',
  } as unknown as WorldRef
  p.reset(400); p.swordDrawn = drawn
  const e = new Enemy('grunt', 400 + gap, 1)
  e.spawning = false; e.state = 'stand'; e.face = -1; e.hp = 999999; e.id = 1
  enemies.push(e)
  const base = ATTACKS[id] as any
  const def = drawn ? base : unarmedAttack(base) as any
  if (!def) return null
  p.startAttack(def, w)
  const hp0 = e.hp
  for (let f = 0; f < 200; f++) {
    w.time += 1 / 60; p.update(1 / 60, w); e.update(1 / 60, w); input.endFrame(1 / 60)
    if (p.state !== 'attack') break
  }
  return e.hp < hp0
}

const GAPS = [34, 48, 60, 70, 80, 92]
const IDS = ['l1', 'l2', 'l3', 'l4', 'l5', 'h1', 'h2', 'h3', 'launcher', 'spin', 'riposte', 'srIai', 'srCross', 'srVortex', 'shLiver', 'shJab', 'shCross', 'hishoGiri']
for (const drawn of [true, false]) {
  console.log(drawn ? '--- ARMED (sword) ---' : '--- SHEATHED (fists) ---')
  for (const id of IDS) {
    if (!(ATTACKS as any)[id]) continue
    const row = GAPS.map(g => (connect(id, g, drawn) ? 'H' : '.')).join('')
    console.log(id.padEnd(10), row, ' gaps', GAPS.join('/'))
  }
}
