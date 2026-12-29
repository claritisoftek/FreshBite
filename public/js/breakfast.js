export const breakfast = [
  {
    id: 'yogurt', name: 'Berry Yogurt Bowl', type: 'Breakfast',
    minutes: 5, kcal: 340, rating: 4.8, protein: 21, carbs: 45, fat: 9,
    tags: ['Vegetarian', 'Gluten-free'],
    description: 'A spoonful of honey draws the juice from fresh berries. Swirl it through thick Greek yogurt and finish with crunchy granola.',
    ingredients: [
      { name: 'Plain Greek yogurt (2%)', qty: 170, unit: 'g' },
      { name: 'Strawberries', qty: 80, unit: 'g' },
      { name: 'Blueberries', qty: 50, unit: 'g' },
      { name: 'Honey', qty: 1, unit: 'tsp' },
      { name: 'Certified gluten-free granola', qty: 30, unit: 'g' }
    ],
    steps: [
      { text: 'Rinse and dry the berries. Trim the strawberry tops and slice the fruit.', seconds: 0 },
      { text: 'Toss the strawberries and blueberries with the honey. Let them sit for 2 minutes to release their juices.', seconds: 120 },
      { text: 'Spoon the yogurt into a bowl. Make a shallow well and swirl in the berry juices.', seconds: 0 },
      { text: 'Pile the berries on one side and sprinkle granola over the other just before serving.', seconds: 0 }
    ]
  },
  {
    id: 'toast', name: 'Avocado Toast', type: 'Breakfast',
    minutes: 10, kcal: 375, rating: 4.9, protein: 15, carbs: 39, fat: 18,
    tags: ['Vegetarian'],
    description: 'Crisp sourdough, sliced avocado and a jammy egg get a bright finish of lemon and red chili flakes.',
    ingredients: [
      { name: 'Whole-grain sourdough', qty: 2, unit: 'small slices' },
      { name: 'Large pasteurized egg', qty: 1, unit: '' },
      { name: 'Ripe avocado', qty: 0.5, unit: '' },
      { name: 'Lemon juice', qty: 1, unit: 'tsp' },
      { name: 'Red chili flakes', qty: 0.25, unit: 'tsp' },
      { name: 'Sea salt', qty: 1, unit: 'pinch' }
    ],
    steps: [
      { text: 'Bring a small saucepan of water to a boil. Gently lower in the egg with a spoon.', seconds: 0 },
      { text: 'Boil gently for 7 minutes. Meanwhile, toast the bread until crisp and golden.', seconds: 420 },
      { text: 'Cool the egg in ice water for 1 minute. While it cools, slice the avocado and toss with lemon juice.', seconds: 60 },
      { text: 'Fan the avocado over the toast. Peel and halve the egg, place a half on each slice and finish with chili flakes and salt.', seconds: 0 }
    ]
  },
  {
    id: 'pancakes', name: 'Banana Oat Pancakes', type: 'Breakfast',
    minutes: 15, kcal: 465, rating: 4.8, protein: 16, carbs: 72, fat: 13,
    tags: ['Vegetarian', 'Gluten-free'],
    description: 'Blend ripe banana and oats into a fluffy pancake stack. Top with sliced strawberries and a little maple syrup.',
    ingredients: [
      { name: 'Certified gluten-free rolled oats', qty: 50, unit: 'g' },
      { name: 'Small ripe banana', qty: 1, unit: '' },
      { name: 'Large egg', qty: 1, unit: '' },
      { name: 'Milk', qty: 30, unit: 'ml' },
      { name: 'Gluten-free baking powder', qty: 0.5, unit: 'tsp' },
      { name: 'Neutral oil', qty: 1, unit: 'tsp' },
      { name: 'Strawberries', qty: 70, unit: 'g' },
      { name: 'Maple syrup', qty: 2, unit: 'tsp' }
    ],
    steps: [
      { text: 'Blend the oats into a fine flour. Add the peeled banana, egg, milk and baking powder, then blend until smooth.', seconds: 0 },
      { text: 'Rest the batter for 3 minutes to thicken. Rinse and slice the strawberries while you wait.', seconds: 180 },
      { text: 'Brush a large nonstick skillet with oil and warm it over medium-low heat. Spoon in small rounds of batter, leaving space between them.', seconds: 0 },
      { text: 'Cook for about 3 minutes, until bubbles form on top and the edges look set.', seconds: 180 },
      { text: 'Flip and cook for another 2 minutes, until golden and cooked through. Repeat with any remaining batter.', seconds: 120 },
      { text: 'Stack the pancakes, top with the sliced strawberries and drizzle with maple syrup.', seconds: 0 }
    ]
  }
]
