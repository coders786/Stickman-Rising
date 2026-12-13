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
  const def = ATTACKS.omegaPalm
  for (let i = 0; i < 5; i++) {
    const e = new Enemy('grunt', 400 + (34 + i * 26), 1)
    e.spawning = false; e.state = 'chase'; e.face = -1 as 1 | -1
    e.hp = 99999; enemies.push(e)
  }
  p.startAttack(def, w)
  let frames = 0
  console.log(`--- ${hz}Hz ---`)
  while (p.state === 'attack' && frames++ < 600) {
    w.time += dt; p.update(dt, w); input.endFrame(dt)
    for (const e of enemies) { e.x = 400 + (34 + enemies.indexOf(e) * 26) }
    const t = frames * dt
    const d1 = Math.round(99999 - enemies[0].hp)
    const se = (p as unknown as any).sweptEdge
    const act = (p as unknown as any).action
    const animT = act?.animT
    if (t > 0.42 && t < 0.6 && (d1 > 0 || (t > 0.44 && t < 0.52))) {
      const pts = se.pts, when = se.when, count = se.count
      const rows: string[] = []
      for (let i = count - 1; i >= 0 && when[i] > w.time - 0.2; i--) {
        const o = i * 4
        rows.push(`${when[i].toFixed(3)}:[${Math.round(pts[o])},${Math.round(pts[o+2])}]`)
      }
      console.log(`t=${t.toFixed(3)} animT=${animT?.toFixed(3)} body1=${d1} samples(latest first): ${rows.join(' ')}`)
    }
  }
}
