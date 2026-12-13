import { ATTACKS } from '../../src/game/combat/attacks'
const d = ATTACKS.omegaPalm
console.log('hit:', JSON.stringify({ start: d.hit.start, end: d.hit.end, multiHit: d.hit.multiHit, pad: d.hit.pad }))
console.log('clip.dur:', d.clip.dur, 'trail:', JSON.stringify(d.trail), 'cancel:', d.cancel, 'moveX:', d.moveX, 'moveXAt:', d.moveXAt)
console.log('shJab:', JSON.stringify({ start: ATTACKS.shJab.hit.start, end: ATTACKS.shJab.hit.end }), 'dur:', ATTACKS.shJab.clip.dur)
