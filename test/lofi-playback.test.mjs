import assert from "node:assert/strict"
import test from "node:test"

const { lofiPlayerCandidates } = await import("../dist/lofi.js")

test("lofi player candidates favor native players and a shell-free browser fallback per platform", () => {
  assert.deepEqual(lofiPlayerCandidates("darwin"), ["mpv", "ffplay", "afplay", "open"])
  assert.deepEqual(lofiPlayerCandidates("linux"), ["mpv", "ffplay", "afplay", "open"])
  assert.deepEqual(lofiPlayerCandidates("win32"), ["mpv", "ffplay", "browser"])
})
