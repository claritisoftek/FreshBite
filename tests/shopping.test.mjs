import test from 'node:test'
import assert from 'node:assert/strict'
import { cleanItem, splitList, shoppingText, shopping } from '../public/js/shopping.js'

const items = [
  { id: 'a', name: 'Spinach', checked: true },
  { id: 'b', name: '½ avocado', checked: false },
  { id: 'c', name: 'Spinach', checked: false },
  { id: 'd', name: '1 lb salmon', checked: true }
]

test('Shopping items retain their original order and individual identity within groups', () => {
  const { pending, checked } = splitList(items)
  assert.deepEqual(pending.map(i => i.id), ['b', 'c'])
  assert.deepEqual(checked.map(i => i.id), ['a', 'd'])
  assert.equal(pending[1], items[2])
  assert.deepEqual(items.map(i => i.id), ['a', 'b', 'c', 'd'])
  assert.deepEqual(splitList([]), { pending: [], checked: [] })
})

test('Shopping list export puts checked items last and preserves Unicode quantities', () => {
  assert.equal(shoppingText(items), 'FreshBite shopping list\r\n[ ] ½ avocado\r\n[ ] Spinach\r\n[x] Spinach\r\n[x] 1 lb salmon\r\n')
  assert.equal(cleanItem('  \n  '), '')
  assert.equal(cleanItem('  Frozen  peas\n  1 kg   '), 'Frozen peas 1 kg')
})

test('New items, user text and toggles are handled in the shared state', () => {
  const input = { value: '  <soup>  ', focus() {} }
  const entry = { querySelector: () => input, addEventListener(name, fn) { this[name] = fn } }
  const list = { addEventListener(name, fn) { this[name] = fn } }
  const out = {}, whats = {}
  const root = { querySelector: sel => ({
    '.shop-entry': entry, '.shop-lists': list, '.shop-progress': {}, '.shop-export': out, '.wa-list':whats
  })[sel] }
  let saves = 0
  const state = { items: [] }
  shopping(root, { state, icon: () => '', esc: s => s.replaceAll('<', '&lt;'), save: () => { saves++ } })
  assert.equal(out.disabled, true)
  assert.equal(whats.disabled,true)
  entry.submit({ preventDefault() {} })
  assert.equal(state.items[0].name, '<soup>')
  assert.match(list.innerHTML, /&lt;soup>/)
  assert.equal(out.disabled, false)
  assert.equal(whats.disabled,false)
  const target = {
    checked:true,
    closest: () => ({ dataset:{ key:state.items[0].id } }),
    matches: s => s === 'input[type=checkbox]'
  }
  list.change({ target })
  assert.equal(state.items[0].checked, true)
  assert.equal(whats.disabled,true)
  assert.match(list.innerHTML, /Clear checked/)
  target.checked = false
  list.change({ target })
  assert.equal(state.items[0].checked, false)
  assert.equal(saves, 3)
})
