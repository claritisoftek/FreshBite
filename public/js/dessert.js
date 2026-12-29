export const dessert = [
  {
    id: 'mousse', name: 'Chocolate Mousse', type: 'Dessert',
    minutes: 15, kcal: 230, rating: 4.8, protein: 5, carbs: 32, fat: 13,
    tags: ['Vegetarian', 'Vegan', 'Gluten-free'],
    description: 'Ripe avocado gives this dark cocoa mousse its silky texture. Fresh raspberries add a tart finish.',
    ingredients: [
      { name: 'Ripe avocado', qty: 0.5, unit: '' },
      { name: 'Unsweetened cocoa powder', qty: 2, unit: 'tbsp' },
      { name: 'Maple syrup', qty: 1, unit: 'tbsp' },
      { name: 'Unsweetened soy milk', qty: 2, unit: 'tbsp' },
      { name: 'Fresh raspberries', qty: 40, unit: 'g' }
    ],
    steps: [
      { text: 'Scoop the avocado flesh into a small blender cup. Add the soy milk and maple syrup.', seconds: 0 },
      { text: 'Sift in the cocoa. Blend until smooth, stopping to scrape down the sides halfway through.', seconds: 60 },
      { text: 'Spoon the mousse into a serving glass. Cover and chill for 10 minutes to firm up.', seconds: 600 },
      { text: 'Rinse the raspberries, pat them dry and scatter them over the cold mousse.', seconds: 0 }
    ]
  },
  {
    id: 'apples', name: 'Cinnamon Baked Apples', type: 'Dessert',
    minutes: 35, kcal: 255, rating: 4.7, protein: 4, carbs: 48, fat: 8,
    tags: ['Vegetarian', 'Vegan', 'Gluten-free'],
    description: 'Sweet apple halves bake under a crunchy topping of cinnamon, walnuts and maple oats.',
    ingredients: [
      { name: 'Medium crisp apple', qty: 1, unit: '' },
      { name: 'Certified gluten-free rolled oats', qty: 15, unit: 'g' },
      { name: 'Chopped walnuts', qty: 10, unit: 'g' },
      { name: 'Ground cinnamon', qty: 0.5, unit: 'tsp' },
      { name: 'Maple syrup', qty: 2, unit: 'tsp' }
    ],
    steps: [
      { text: 'Heat the oven to 190°C (375°F). Halve the apple through the stem and scoop out the core with a teaspoon.', seconds: 0 },
      { text: 'Mix the oats, walnuts, cinnamon and maple syrup until the oats look evenly coated.', seconds: 0 },
      { text: 'Set the halves cut side up in a snug baking dish. Spoon the filling into each hollow and add a splash of water to the dish.', seconds: 0 },
      { text: 'Bake for 25 minutes. Check that a knife slides easily into the fruit. Bake a few minutes longer if needed.', seconds: 1500 },
      { text: 'Let the apples cool for 5 minutes, then spoon the pan juices over the top.', seconds: 300 }
    ]
  },
  {
    id: 'chia', name: 'Mango Chia Pudding', type: 'Dessert',
    minutes: 70, kcal: 235, rating: 4.9, protein: 8, carbs: 27, fat: 12,
    tags: ['Vegetarian', 'Vegan', 'Gluten-free'],
    description: 'A layer of ripe mango and lime brightens this chilled chia pudding. Toasted coconut adds crunch.',
    ingredients: [
      { name: 'Chia seeds', qty: 20, unit: 'g' },
      { name: 'Unsweetened soy milk', qty: 125, unit: 'ml' },
      { name: 'Diced ripe mango', qty: 100, unit: 'g' },
      { name: 'Lime juice', qty: 1, unit: 'tsp' },
      { name: 'Unsweetened coconut flakes', qty: 5, unit: 'g' }
    ],
    steps: [
      { text: 'Whisk the chia seeds and soy milk in a glass. Leave for 5 minutes, then stir again to break up clumps.', seconds: 300 },
      { text: 'Cover and refrigerate for 1 hour, until the pudding holds a spoonful.', seconds: 3600 },
      { text: 'Toast the coconut in a dry skillet over medium-low heat for about 2 minutes. Stir often and transfer to a plate as soon as it turns golden.', seconds: 120 },
      { text: 'Reserve a few mango cubes. Mash the rest with the lime juice and spoon over the pudding.', seconds: 0 },
      { text: 'Finish with the reserved mango and toasted coconut just before serving.', seconds: 0 }
    ]
  }
]
