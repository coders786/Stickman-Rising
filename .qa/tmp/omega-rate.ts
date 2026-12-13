import { cleave } from '../blade-cleave'
const HZ = [60, 90, 120, 144, 240]
for (const id of ['omegaPalm']) {
  for (const hz of HZ) {
    const r = cleave(id, 5, 26, 34, 1 / hz)
    console.log(hz, 'hz:', r.dmg.join(' '), 'cut4=', [0,1,2,3].filter((i) => r.dmg[i] > 0).length)
  }
}
