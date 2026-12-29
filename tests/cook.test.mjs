import test from 'node:test'
import assert from 'node:assert/strict'
import { countdown, displayTime } from '../public/js/cook.js'

function setup() {
  let now = 0, tick, status
  const clock = {
    Date: { now: () => now },
    setInterval(fn) { tick = fn; return 0 },
    clearInterval() { tick = null }
  }
  const timer = countdown(10, (left, running) => { status = [left, running] }, clock)
  timer.reset()
  return {
    timer,
    advance(ms) { now += ms; tick?.() },
    check(left, running) {
      assert.deepEqual(status, [left, running])
      assert.equal(Boolean(tick), running)
    }
  }
}

test('step timers survive late ticks and never display negative seconds', () => {
  const { timer, advance, check } = setup()
  check(10, false)
  timer.toggle()
  advance(4300)
  check(6, true)
  advance(9000)
  check(0, false)
  timer.toggle()
  check(10, true)
  timer.stop()
  advance(10000)
  timer.reset()
  check(10, false)
})

test('pause retains fractional seconds and reset cancels active timers', () => {
  const { timer, advance, check } = setup()
  timer.toggle()
  advance(2750)
  timer.toggle()
  advance(5000)
  check(8, false)
  timer.toggle()
  advance(260)
  check(7, true)
  timer.reset()
  check(10, false)
})

test('timer supports short steps and long refrigeration periods', () => {
  assert.equal(displayTime(0), '00:00')
  assert.equal(displayTime(330), '05:30')
  assert.equal(displayTime(7205), '02:00:05')
})

test('guide steps cancel timers, scale ingredients and log the selected meal once', async () => {
  const { cook } = await import('../public/js/cook.js')
  let handler, dialog, route, focusCount = 0
  const logs = []
  const node = {
    focus() { focusCount++ },
    style: { setProperty() {} },
    setAttribute() {},
    querySelector() { return node }
  }
  const root = {
    querySelector() { return node },
    addEventListener(type, fn) { handler = fn },
    removeEventListener() { handler = null }
  }
  const ctx = {
    id: 'meal', servings: 2,
    recipe: id => ({
      id, name:'Stew', kcal:300, ingredients:[{qty:100, unit:'g', name:'Lentils'}],
      steps:[{text:'Prep',seconds:0},{text:'Simmer',seconds:30},{text:'Serve',seconds:0}]
    }),
    esc:String, format:(amount,unit)=>amount+' '+unit, icon:() => '', image:id => id,
    dialog:html => { dialog = html },
    go:(...args) => { route = args },
    log:(...args) => logs.push(args)
  }
  const dispose = cook(root, ctx)
  const click = cook => handler({target:{ closest:() => ({dataset:{cook}}) }})
  try {
    assert.match(node.innerHTML, /Step 1 of 3/)
    click('ingredients')
    assert.match(dialog, /200 g/)
    click('next')
    click('toggle')
    click('next')
    assert.match(node.innerHTML, /Step 3 of 3/)
    click('previous')
    click('next')
    click('next')
    assert.match(node.innerHTML, /Ready to serve/)
    assert.ok(focusCount)
    click('log')
    click('log')
    assert.deepEqual(logs, [['meal',2]])
    assert.deepEqual(route,['nutrition'])
  } finally {
    dispose()
  }
  assert.equal(handler,null)
})
