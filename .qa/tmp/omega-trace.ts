import { Player } from '../../src/game/entities/player'
import { Input } from '../../src/game/core/input'
import { FX } from '../../src/game/fx/fx'
import { Enemy } from '../../src/game/entities/enemy'
import { resolveEnemyHit } from '../../src/game/combat/hit-resolution'
import { ATTACKS } from '../../src/game/combat/attacks'
import type { WorldRef } from '../../src/game/core/types'

for (const hz of [60, 90]) {
  const dt = 1 / hz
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
  p.reset(400); p.swordDrawn = true
  const def = ATTACKS['omegaPalm']
  for (let i = 0; i < 5; i++) {
    const e = new Enemy('grunt', 400 + (34 + i * 26), 1)
    e.spawning = false; e.state = 'chase'; e.face = -1 as 1 | -1
    e.hp = 99999; enemies.push(e)
  }
  p.startAttack(def, w)
  let frames = 0
  console.log(`--- ${hz}Hz window=[${def.hit.start},${def.hit.end}] ---`)
  while (p.state === 'attack' && frames++ < 600) {
    const tPrev = frames * dt
    w.time += dt; p.update(dt, w); input.endFrame(dt)
    for (const e of enemies) { e.x = 400 + (34 + enemies.indexOf(e) * 26) }
    const t = frames * dt
    if (t > def.hit.start - 0.1 && t < def.hit.start + 0.35 && frames % Math.max(1, Math.round(0.02 / dt)) === 0) {
      const b = p.blade
      const dmg = enemies.map((e) => Math.round(99999 - e.hp)).join(' ')
      console.log(`t=${t.toFixed(3)} px=${Math.round(p.x)} grip=${Math.round(b.bx - p.x)} tip=${Math.round(Math.max(b.tx, b.bx) - 400)} yTip=${Math.round(b.ty)} dmg=[${dmg}]`)
    }
    void tPrev
  }
}
