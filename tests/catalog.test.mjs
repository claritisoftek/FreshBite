import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { breakfast } from '../public/js/breakfast.js'
import { lunch } from '../public/js/lunch.js'
import { dinner } from '../public/js/dinner.js'
import { dessert } from '../public/js/dessert.js'

import {pakistan} from '../public/js/pakistan.js'
const groups = [
  ['Breakfast', breakfast, ['yogurt', 'toast', 'pancakes']],
  ['Lunch', lunch, ['salad', 'greek', 'quinoa']],
  ['Dinner', dinner, ['salmon', 'pasta', 'soup', 'chicken']],
  ['Dessert', dessert, ['mousse', 'apples', 'chia']]
]
for(const group of groups)group[1]=group[1].concat(pakistan.filter(r=>r.type===group[0]))
const knownTags = new Set(['Vegetarian', 'Vegan', 'Gluten-free', 'Low-carb'])

function text(value, label) {
  assert.ok(typeof value === 'string' && value.trim().length > 0, label)
}

function webp(basename) {
  const file = new URL('../public/assets/' + basename + '.webp', import.meta.url)
  const data = readFileSync(file)
  assert.equal(data.toString('ascii', 0, 4), 'RIFF', file.pathname)
  assert.equal(data.toString('ascii', 8, 12), 'WEBP', file.pathname)
  assert.equal(data.readUInt32LE(4) + 8, data.length, file.pathname)
  assert.ok(['VP8 ', 'VP8L', 'VP8X'].includes(data.toString('ascii', 12, 16)), file.pathname)
}

test('recipe IDs are unique and saved references stay in their meal categories', () => {
  const seen = new Set()
  for (const [type, recipes, required] of groups) {
    assert.ok(Array.isArray(recipes), type)
    for (const id of required) assert.ok(recipes.some(row => row.id === id), id + ' missing from ' + type)
    for (const row of recipes) {
      assert.equal(row.type, type, row.id)
      assert.match(row.id, /^[a-z][a-z0-9-]*$/)
      assert.ok(!seen.has(row.id), 'duplicate ID ' + row.id)
      seen.add(row.id)
    }
  }
})

test('category icons and featured banners are local WebP files', () => {
  for (const [type] of groups) webp(type.toLowerCase() + '-icon')
  for (const id of ['salmon', 'pasta', 'soup']) webp('hero-' + id)
})

for (const [type, recipes] of groups) {
  for (const row of recipes) {
    test(type + ' / ' + row.id + ' has a photo, estimates, scalable ingredients and guided steps', () => {
      webp(row.id)
      text(row.name, 'name')
      text(row.description, 'description')
      assert.ok(Number.isInteger(row.minutes) && row.minutes > 0, 'total minutes')
      assert.ok(Number.isFinite(row.rating) && row.rating >= 0 && row.rating <= 5, 'rating')
      assert.ok(Number.isFinite(row.kcal) && row.kcal > 0, 'kcal')
      for (const key of ['protein', 'carbs', 'fat']) {
        assert.ok(Number.isFinite(row[key]) && row[key] >= 0, key)
      }
      assert.ok(Array.isArray(row.tags), 'tags')
      assert.equal(new Set(row.tags).size, row.tags.length, 'duplicate tag')
      for (const tag of row.tags) assert.ok(knownTags.has(tag), 'unknown tag ' + tag)
      assert.ok(Array.isArray(row.ingredients) && row.ingredients.length, 'ingredients')
      for (const item of row.ingredients) {
        text(item.name, 'ingredient name')
        assert.ok(Number.isFinite(item.qty) && item.qty > 0, item.name + ' quantity')
        assert.equal(typeof item.unit, 'string', item.name + ' unit')
        assert.equal(item.unit, item.unit.trim(), item.name + ' unit whitespace')
      }
      assert.ok(Array.isArray(row.steps) && row.steps.length >= 4 && row.steps.length <= 6, 'step count')
      for (const [i, step] of row.steps.entries()) {
        text(step.text, 'step ' + (i + 1))
        assert.ok(Number.isSafeInteger(step.seconds) && step.seconds >= 0, 'timer ' + (i + 1))
        assert.ok(step.seconds <= row.minutes * 60, 'timer exceeds recipe duration')
      }
      assert.ok(row.steps.some(step => step.seconds > 0), 'missing timer')
    })
  }
}
