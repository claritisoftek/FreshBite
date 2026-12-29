import test from 'node:test'
import assert from 'node:assert/strict'
import { summarize } from '../public/js/nutrition.js'
import { breakfast } from '../public/js/breakfast.js'
import { dinner } from '../public/js/dinner.js'

const recipe = id => [...breakfast, ...dinner].find(item => item.id === id)

test('a blank nutrition log yields zero shares and an empty ring', () => {
  const result = summarize([], recipe, 1800)
  assert.equal(result.kcal, 0)
  assert.equal(result.fill, 0)
  assert.deepEqual(result.shares, [0,0,0])
})

test('nutrition totals scale with portions and energy shares are weighted by macro', () => {
  const result = summarize([{id:'yogurt', servings:0.5}, {id:'salmon', servings:1}], recipe, 1800)
  assert.equal(result.kcal, 590)
  assert.deepEqual(result.grams, {protein:45.5, carbs:29.5, fat:32.5})
  assert.equal(result.fill, 59000/1800)
  assert.equal(result.shares[2], 100 * 32.5 * 9 / (45.5 * 4 + 29.5 * 4 + 32.5 * 9))
  assert.ok(Math.abs(result.shares.reduce((a,b) => a+b,0) - 100) < 1e-8)
})

test('ring stops at 100 percent while the logged quantity remains uncapped', () => {
  const entries = [{id:'old',servings:1}, {id:'salmon',servings:2}, {id:'salmon',servings:1}, {id:'toast',servings:-3}]
  const result = summarize(entries, recipe, 1000)
  assert.equal(result.fill, 100)
  assert.equal(result.kcal, 1260)
  assert.deepEqual(result.meals.map(m => m.index), [1,2])
})
