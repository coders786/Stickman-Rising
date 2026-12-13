import { cleave } from '../blade-cleave'
for (const id of ['shCross', 'shHook', 'shFrontThrust', 'srCross']) {
  const r = cleave(id)
  console.log(id.padEnd(12), `${r.cut}/5`, r.dmg.join(' '))
}
