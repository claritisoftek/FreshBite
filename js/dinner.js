export const dinner = [
  {
    id: 'salmon', name: 'Baked Salmon with Asparagus', type: 'Dinner',
    minutes: 30, kcal: 420, rating: 4.8, protein: 35, carbs: 7, fat: 28,
    tags: ['Gluten-free', 'Low-carb'],
    description: 'Garlic and lemon butter coat the salmon and asparagus as they roast together. Finish with fresh parsley and the juices from the tray.',
    ingredients: [
      { name: 'Salmon fillet', qty: 150, unit: 'g' },
      { name: 'Asparagus', qty: 125, unit: 'g' },
      { name: 'Butter', qty: 10, unit: 'g' },
      { name: 'Lemon', qty: 0.5, unit: '' },
      { name: 'Garlic', qty: 1, unit: 'clove' },
      { name: 'Fresh parsley', qty: 1, unit: 'tbsp' },
      { name: 'Sea salt', qty: 1, unit: 'pinch' },
      { name: 'Black pepper', qty: 1, unit: 'pinch' }
    ],
    steps: [
      { text: 'Heat the oven to 200°C (400°F). Line a rimmed tray with parchment and trim the woody ends off the asparagus.', seconds: 0 },
      { text: 'Cut a thin slice of lemon and juice the rest. Melt the butter and stir in the juice, minced garlic, salt and pepper.', seconds: 0 },
      { text: 'Lay the salmon skin side down with the asparagus alongside. Spoon the lemon butter over both and place the lemon slice on the fish.', seconds: 0 },
      { text: 'Bake for 12 minutes. Check the thickest part of the salmon with a food thermometer. Continue baking as needed until it reaches 63°C (145°F).', seconds: 720 },
      { text: 'Transfer the fish and tender asparagus to a plate. Spoon over the pan juices and scatter with chopped parsley.', seconds: 0 }
    ]
  },
  {
    id: 'pasta', name: 'Creamy Tomato Pasta', type: 'Dinner',
    minutes: 20, kcal: 510, rating: 4.7, protein: 18, carbs: 69, fat: 18,
    tags: ['Vegetarian'],
    description: 'A splash of cream softens the tang of tomato sauce. Fresh basil and finely grated cheese cling to each strand of spaghetti.',
    ingredients: [
      { name: 'Dry spaghetti', qty: 80, unit: 'g' },
      { name: 'Tomato passata', qty: 150, unit: 'ml' },
      { name: 'Garlic', qty: 1, unit: 'clove' },
      { name: 'Olive oil', qty: 1, unit: 'tsp' },
      { name: 'Heavy cream', qty: 25, unit: 'ml' },
      { name: 'Parmesan-style cheese (vegetarian rennet)', qty: 10, unit: 'g' },
      { name: 'Fresh basil', qty: 6, unit: 'leaves' },
      { name: 'Sea salt', qty: 0.5, unit: 'tsp' }
    ],
    steps: [
      { text: 'Bring a pot of water to a boil and add the salt. Mince the garlic and finely grate the cheese.', seconds: 0 },
      { text: 'Add the spaghetti and cook according to the packet until just tender. Start the sauce in a separate pan while the pasta cooks.', seconds: 0 },
      { text: 'Warm the olive oil over medium heat. Stir in the garlic for 30 seconds, just until fragrant.', seconds: 30 },
      { text: 'Pour in the passata and simmer for 5 minutes, stirring occasionally. Reserve a little pasta water before draining the spaghetti.', seconds: 300 },
      { text: 'Turn the heat to low, stir in the cream and toss with the spaghetti. Add a splash of pasta water to loosen the sauce.', seconds: 0 },
      { text: 'Take the pan off the heat. Fold in the grated cheese and finish with torn basil leaves.', seconds: 0 }
    ]
  },
  {
    id: 'soup', name: 'Roasted Pumpkin Soup', type: 'Dinner',
    minutes: 45, kcal: 315, rating: 4.9, protein: 8, carbs: 37, fat: 15,
    tags: ['Vegan', 'Vegetarian', 'Gluten-free'],
    description: 'Roast pumpkin and carrot until golden, then blend with coconut milk. Toasted pumpkin seeds add crunch to each spoonful.',
    ingredients: [
      { name: 'Peeled pumpkin', qty: 300, unit: 'g' },
      { name: 'Carrot', qty: 70, unit: 'g' },
      { name: 'Onion', qty: 50, unit: 'g' },
      { name: 'Olive oil', qty: 1, unit: 'tsp' },
      { name: 'Ground cumin', qty: 0.25, unit: 'tsp' },
      { name: 'Gluten-free vegetable stock', qty: 200, unit: 'ml' },
      { name: 'Coconut milk', qty: 35, unit: 'ml' },
      { name: 'Toasted pumpkin seeds', qty: 10, unit: 'g' }
    ],
    steps: [
      { text: 'Heat the oven to 220°C (425°F). Cut the pumpkin and carrot into 2 cm cubes and the onion into thick wedges.', seconds: 0 },
      { text: 'Toss the vegetables with olive oil and cumin on a sheet pan. Spread them out and roast for 25 minutes, until tender and golden.', seconds: 1500 },
      { text: 'Tip the vegetables into a saucepan and add the stock. Bring to a simmer and cook for 5 minutes.', seconds: 300 },
      { text: 'Take the pan off the heat. Reserve a spoonful of coconut milk, add the rest and blend with an immersion blender until smooth.', seconds: 0 },
      { text: 'Ladle the soup into a bowl. Swirl in the reserved coconut milk and sprinkle over the toasted seeds.', seconds: 0 }
    ]
  },
  {
    id: 'chicken', name: 'Lemon Garlic Chicken', type: 'Dinner',
    minutes: 35, kcal: 472, rating: 4.8, protein: 43, carbs: 48, fat: 12,
    tags: ['Gluten-free'],
    description: 'Golden chicken, baby potatoes and green beans share a skillet. Lemon and garlic turn the browned bits into a quick pan sauce.',
    ingredients: [
      { name: 'Boneless skinless chicken breast', qty: 155, unit: 'g' },
      { name: 'Baby potatoes', qty: 200, unit: 'g' },
      { name: 'Green beans', qty: 100, unit: 'g' },
      { name: 'Garlic', qty: 2, unit: 'cloves' },
      { name: 'Lemon', qty: 0.5, unit: '' },
      { name: 'Olive oil', qty: 2, unit: 'tsp' },
      { name: 'Sea salt', qty: 2, unit: 'pinches' },
      { name: 'Black pepper', qty: 1, unit: 'pinch' }
    ],
    steps: [
      { text: 'Halve the potatoes, trim the beans and mince the garlic. Boil the potatoes in a saucepan for 10 minutes, until nearly tender.', seconds: 600 },
      { text: 'Add the beans to the potatoes. Cook for 3 minutes, then drain. Pat the chicken dry and season with salt and pepper.', seconds: 180 },
      { text: 'Warm half the oil in a skillet over medium heat. Sear the chicken for about 5 minutes, until golden underneath.', seconds: 300 },
      { text: 'Flip and cook for 5 more minutes. Check the thickest part with a food thermometer and keep cooking until it reaches 74°C (165°F). Set aside on a clean plate.', seconds: 300 },
      { text: 'Add the remaining oil and the drained potatoes and beans. Cook for 3 minutes, stirring in the garlic for the last 30 seconds.', seconds: 180 },
      { text: 'Squeeze in the lemon juice and add a splash of water. Scrape up the browned bits, return the chicken and spoon over the sauce.', seconds: 0 }
    ]
  }
]
