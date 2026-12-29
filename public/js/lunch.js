export const lunch = [
  {
    id: 'salad',
    name: 'Grilled Chicken Salad',
    type: 'Lunch',
    minutes: 15, kcal: 400, rating: 4.8,
    protein: 41, carbs: 16, fat: 20,
    tags: ['Gluten-free', 'Low-carb'],
    description: 'Sliced grilled chicken and creamy avocado sit on crisp romaine with a bright lemon dressing.',
    ingredients: [
      { name: 'Plain grilled chicken breast, fully cooked', qty: 120, unit: 'g' },
      { name: 'Romaine lettuce', qty: 70, unit: 'g' },
      { name: 'Cucumber', qty: 75, unit: 'g' },
      { name: 'Cherry tomatoes', qty: 80, unit: 'g' },
      { name: 'Ripe avocado', qty: 0.5, unit: '' },
      { name: 'Lemon juice', qty: 1, unit: 'tbsp' },
      { name: 'Olive oil', qty: 1, unit: 'tsp' },
      { name: 'Salt', qty: 1, unit: 'pinch' },
      { name: 'Black pepper', qty: 1, unit: 'pinch' }
    ],
    steps: [
      { text: 'Wash and dry the produce. Tear the romaine into bite-sized pieces, slice the cucumber and halve the tomatoes.', seconds: 0 },
      { text: 'Whisk the lemon juice, olive oil, salt and pepper in a salad bowl. Reserve half the dressing for the chicken.', seconds: 0 },
      { text: 'Toss the tomatoes and cucumber in the bowl. Let them sit for 2 minutes while you slice the cooked chicken and avocado.', seconds: 120 },
      { text: 'Fold in the romaine. Arrange the chicken and avocado on top and drizzle with the reserved dressing.', seconds: 0 }
    ]
  },
  {
    id: 'greek',
    name: 'Greek Salad',
    type: 'Lunch',
    minutes: 10, kcal: 325, rating: 4.8,
    protein: 11, carbs: 16, fat: 25,
    tags: ['Vegetarian', 'Gluten-free', 'Low-carb'],
    description: 'Juicy tomatoes, cool cucumber and salty olives make a simple base for feta and oregano.',
    ingredients: [
      { name: 'Tomatoes', qty: 150, unit: 'g' },
      { name: 'Cucumber', qty: 100, unit: 'g' },
      { name: 'Red onion', qty: 20, unit: 'g' },
      { name: 'Pitted black olives', qty: 30, unit: 'g' },
      { name: 'Feta with vegetarian rennet', qty: 60, unit: 'g' },
      { name: 'Olive oil', qty: 2, unit: 'tsp' },
      { name: 'Red wine vinegar', qty: 1, unit: 'tsp' },
      { name: 'Dried oregano', qty: 0.5, unit: 'tsp' }
    ],
    steps: [
      { text: 'Thinly slice the red onion and toss it with the vinegar in a serving bowl.', seconds: 0 },
      { text: 'Let the onion mellow for 5 minutes. Meanwhile, rinse the tomatoes and cucumber and cut them into chunky pieces.', seconds: 300 },
      { text: 'Add the tomatoes, cucumber and olives to the onion. Drizzle with olive oil and toss gently.', seconds: 0 },
      { text: 'Cut the feta into cubes and scatter over the salad. Rub the oregano between your palms and sprinkle it on top.', seconds: 0 }
    ]
  },
  {
    id: 'quinoa',
    name: 'Harvest Quinoa Bowl',
    type: 'Lunch',
    minutes: 35, kcal: 615, rating: 4.7,
    protein: 19, carbs: 79, fat: 28,
    tags: ['Vegetarian', 'Vegan', 'Gluten-free'],
    description: 'Crispy chickpeas and roasted sweet potato meet peppery arugula and a lemon tahini drizzle.',
    ingredients: [
      { name: 'Sweet potato', qty: 120, unit: 'g' },
      { name: 'Canned chickpeas, drained', qty: 80, unit: 'g' },
      { name: 'Olive oil', qty: 1, unit: 'tsp' },
      { name: 'Smoked paprika', qty: 0.5, unit: 'tsp' },
      { name: 'Salt', qty: 1, unit: 'pinch' },
      { name: 'Cooked quinoa', qty: 100, unit: 'g' },
      { name: 'Arugula', qty: 30, unit: 'g' },
      { name: 'Ripe avocado', qty: 0.5, unit: '' },
      { name: 'Tahini', qty: 1, unit: 'tbsp' },
      { name: 'Lemon juice', qty: 1, unit: 'tbsp' },
      { name: 'Water', qty: 1, unit: 'tbsp' }
    ],
    steps: [
      { text: 'Heat the oven to 220°C (425°F). Scrub the sweet potato and cut it into 1 cm cubes. Rinse and dry the drained chickpeas.', seconds: 0 },
      { text: 'Toss the sweet potato and chickpeas with olive oil, paprika and salt. Spread in one layer on a baking sheet and roast for 12 minutes.', seconds: 720 },
      { text: 'Stir and roast for another 10 minutes, until the potato is tender and the chickpeas are crisp.', seconds: 600 },
      { text: 'Whisk the tahini and lemon juice, adding water gradually until smooth. Wash the arugula and slice the avocado.', seconds: 0 },
      { text: 'Spoon the cooked quinoa into a bowl. Add the arugula, roasted sweet potato, chickpeas and avocado. Finish with the tahini dressing.', seconds: 0 }
    ]
  }
]
