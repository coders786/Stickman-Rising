#!/bin/bash
# scripts/livefire-scissor.sh — one-shot browser verification of the JŪJI
# GIRI chain branch (Job 510541). The sandbox recycles background processes
# between tool calls, so server + browser live inside this single run.
# Proof strategy — drive the REAL discovery route through the input system:
#   l1 (KeyJ) → l2 (KeyJ again in the cancel window) → back-held heavy
#   (KeyA + KeyK mid-l2) → the engine's scissor route must fire the JŪJI
#   GIRI. Success = action.def.id === 'scissor' observed + combo.hits
#   incrementing across the clip's double-hit window.
set -u
cd /home/z/my-project

echo "== [1] dev server =="
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000; then
  nohup bun run dev > /tmp/sr-dev2.log 2>&1 &
  for i in $(seq 1 40); do curl -s -o /dev/null --max-time 3 http://localhost:3000 && break; sleep 1; done
fi
curl -s -o /dev/null -w "server:%{http_code}\n" http://localhost:3000

echo "== [2] boot + engage =="
agent-browser open http://localhost:3000 >/dev/null 2>&1
sleep 5
agent-browser eval "const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('ENGAGE')); b?b.click():'no-btn'" >/dev/null 2>&1
for i in $(seq 1 20); do
  SR=$(agent-browser eval "typeof window.__sr" 2>/dev/null | tr -d '"')
  [ "$SR" = "object" ] && break
  sleep 1
done
agent-browser eval "JSON.stringify({phase:window.__sr?.phase})"

echo "== [3] QA-mode deterministic route: draw → l1 → l2 → back-held heavy =="
agent-browser eval "
new Promise(res => {
  const g = window.__sr
  if (!g?.player) return res('no-handle')
  const p = g.player, input = g.input
  /* runQA's controlled-arena setup: waves suppressed, no interruptions */
  g.qaMode = true; g.phase = 'playing'; g.enemies.length = 0; g.waves.reset()
  input.setVirtualAxis(0, 0)
  for (const a of ['left','right','up','down','light','heavy','dash','jump','parry','ability','ult','execute','sheathe']) input.setVirtual(a, false)
  p.reset(400); input.setEnabled(true)
  const v = (a, d) => input.setVirtual(a, d)
  let sawScissor = null, hitsBefore = -1, hitsAfter = -1, l2Seen = false, scissorFrames = 0
  const ids = []
  const iv = setInterval(() => {
    const a = p.action
    const id = a?.def?.id ?? null
    if (id !== ids[ids.length - 1]) ids.push(id + '@' + Math.round(performance.now() - t0))
    if (id === 'l2') l2Seen = true
    if (id === 'scissor') { if (!sawScissor) { sawScissor = a.def.label; hitsBefore = g.combo?.hits ?? 0 } scissorFrames++ }
    else if (sawScissor && hitsAfter < 0) hitsAfter = g.combo?.hits ?? 0
  }, 20)
  const t0 = performance.now()
  v('sheathe', true); setTimeout(() => v('sheathe', false), 30)          // draw the blade
  setTimeout(() => { v('light', true); setTimeout(() => v('light', false), 30) }, 900)   // L1
  setTimeout(() => { v('light', true); setTimeout(() => v('light', false), 30) }, 1380)  // L2 (chain)
  setTimeout(() => v('left', true), 1450)                                // hold back — through the window
  setTimeout(() => { v('heavy', true); setTimeout(() => v('heavy', false), 40) }, 1470)  // tap heavy: down+up BEFORE the window frame (~1521 dashCancel)
  setTimeout(() => v('left', false), 1750)                               // release after the check
  setTimeout(() => {
    clearInterval(iv)
    res(JSON.stringify({sawScissor, l2Seen, scissorFrames, hitsBefore, hitsAfter, qa: g.qaMode, ids}))
  }, 3400)
})"

echo "== [4] evidence =="
agent-browser screenshot research/sr-verify-scissor.png >/dev/null 2>&1 && echo saved:research/sr-verify-scissor.png
agent-browser close >/dev/null 2>&1
echo DONE