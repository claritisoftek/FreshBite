import test from 'node:test'
import assert from 'node:assert/strict'
import { period, shiftDate, planner } from '../public/js/planner.js'

const key = date => [date.getFullYear(), date.getMonth()+1, date.getDate()]
test('planner week begins Monday and can cross years', () => {
  const days = period(new Date(2027, 0, 3, 12), 'week')
  assert.equal(days.length, 7)
  assert.deepEqual(key(days[0]), [2026,12,28])
  assert.deepEqual(key(days.at(-1)), [2027,1,3])
  assert.deepEqual(key(shiftDate(days[0],'week',1)), [2027,1,4])
})
test('planner month clamps day at month end and respects leap years', () => {
  const end = new Date(2028,0,31,12)
  assert.deepEqual(key(shiftDate(end,'month',1)), [2028,2,29])
  assert.deepEqual(key(shiftDate(end,'month',-1)), [2027,12,31])
  assert.equal(period(new Date(2028,1,1),'month').length,29)
  assert.equal(period(new Date(2027,1,1),'month').length,28)
  assert.equal(period(new Date(2027,3,1),'month').length,30)
  assert.equal(period(end,'month').length,31)
  assert.deepEqual(key(end), [2028,1,31])
})
test('planner weeks keep local calendar dates across daylight saving changes', () => {
  for (const start of [new Date(2027,2,8,12),new Date(2027,10,1,12)]) {
    const next = shiftDate(start,'week',1)
    assert.equal(next.getDate(), start.getDate()+7)
    assert.equal(next.getHours(),12)
    assert.equal(period(start,'week').at(-1).getHours(),12)
  }
})

test('picking, shopping and removing apply to the selected date and period', () => {
  const node = (dataset = {}) => ({
    dataset, addEventListener(type, fn) { this[type] = fn }, focus() {},
    setAttribute() {}, close() {}, closest() { return this },
  })
  const root = node()
  const modal = node()
  const parts = {}
  root.querySelector = modal.querySelector = selector => parts[selector] ??= node()
  modal.querySelectorAll = () => []
  const item = {id:'salmon', name:'Salmon',type:'Dinner',minutes:30,kcal:420}
  const plan = {'2027-01-07':[{id:'salmon',servings:3}]}
  let saved = 0
  let grocery
  const ctx = {
    id:'2026-12-29',today:() => '2026-12-29',
    dateKey:day => key(day).map(x => String(x).padStart(2,'0')).join('-'),
    state:{plan},recipe:() => item, recipes:[item],image:() => '',esc:x => x,
    icon:() => '',dialog:() => modal,toast() {},save:() => ++saved,
    addItems(rows) { grocery = [...rows]; return rows.length },
  }
  planner(root,ctx)
  root.click({target:node({add:ctx.id})})
  const click = target => parts['.mp-picker'].click({target})
  click(node({choice:item.id}))
  click(parts['[data-more]'])
  click(parts['[data-confirm]'])
  assert.equal(saved,1)
  assert.deepEqual(plan[ctx.id],[{id:'salmon',servings:2}])
  const act = dataset => root.click({target:node(dataset)})
  act({cart:''})
  assert.deepEqual(grocery,plan[ctx.id])
  act({view:'month'})
  act({shift:'1'})
  act({cart:''})
  assert.deepEqual(grocery,plan['2027-01-07'])
  act({day:'2027-01-07'})
  act({key:'2027-01-07',remove:'0'})
  assert.equal(saved,2)
  assert.deepEqual(Object.keys(plan),[ctx.id])
})
