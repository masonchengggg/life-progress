// Shared by the website and the self-contained Scriptable export.
function lifeTicks(progress, medium) {
  const count = medium ? 48 : 24
  const ratio = Math.max(0, Math.min(1, progress))
  // Keep at least one unfilled mark until the goal is actually reached.
  const done = ratio === 1 ? count : Math.min(count - 1, Math.round(ratio * count))
  return Array.from({length: count}, (_, i) => ({
    color: i < done ? '#183FFF' : '#CDD1DB',
    height: i < done ? 20 : 10,
    width: 3
  }))
}
