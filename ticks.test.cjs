const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const lifeTicks = vm.runInNewContext(fs.readFileSync(__dirname + '/ticks.js', 'utf8') + '\nlifeTicks')
for (const medium of [false,true]) {
  const n = medium ? 48 : 24
  test(n + ' marks preserve progress without relying on color', () => {
    for (const ratio of [-1,0,.25,1/3,.5,.75,.9999,1,1.5]) {
      const ticks = lifeTicks(ratio,medium)
      assert.equal(ticks.length,n)
      const expected = ratio < 0 ? 0 : ratio >= 1 ? n : ratio === .9999 ? n-1 : n*ratio
      assert.equal(ticks.filter(t=>t.height===20).length,expected)
      ticks.forEach((t,i)=>{
        assert.equal(t.color,i<expected?'#183FFF':'#CDD1DB')
        assert.equal(t.height,i<expected?20:10)
      })
    }
  })
}
