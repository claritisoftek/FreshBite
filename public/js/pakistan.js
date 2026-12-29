// Quantities, nutrition and ingredient budgets are for one serving.
function dish(id,name,type,minutes,kcal,protein,carbs,fat,cost,rating,tags,description,ingredients,steps){
 return {id,name,type,minutes,kcal,protein,carbs,fat,cost,rating,tags,description,local:true,
  ingredients:ingredients.map(([name,qty,unit=''])=>({name,qty,unit})),steps:steps.map(([text,seconds=0])=>({text,seconds}))}
}
const veg=['Vegetarian'],gf=['Gluten-free'],both=[...veg,...gf],plant=['Vegan',...both]
export const pakistan=[
dish('omelette','Masala Omelette','Breakfast',12,219,14,6,15,135,4.8,[...both,'Low-carb'],
'Whisk green chilli, tomatoes and coriander into eggs for a quick, savoury breakfast with a little heat.',
[['Egg',2],['Tomato',0.5],['Red onion',0.25],['Green chilli',0.5],['Fresh coriander',1,'tbsp'],['Salt',1,'pinch'],['Oil',1,'tsp']],
[['Finely chop the tomato, onion, chilli and coriander.'],['Crack the eggs into a bowl and whisk with the salt and chopped vegetables.'],['Warm the oil in a nonstick frying pan over medium heat. Pour in the eggs and cook until set at the edges.',120],['Fold the omelette and cook until the middle is fully set and reaches 71°C. Serve hot.',90]]),
dish('karahi','Chicken Karahi','Dinner',35,405,38,13,22,420,4.9,gf,
'Tomatoes cook down into a thick masala that clings to the chicken. Finish the karahi with slivers of ginger and fresh green chilli.',
[['Bone-in chicken pieces',220,'g'],['Tomato',2],['Oil',1,'tbsp'],['Garlic',2,'cloves'],['Ginger',12,'g'],['Green chilli',1],['Ground coriander',0.5,'tsp'],['Cumin',0.5,'tsp'],['Chilli flakes',0.25,'tsp'],['Salt',1,'pinch'],['Fresh coriander',1,'tbsp']],
[['Chop the tomatoes, crush the garlic and cut the ginger into strips. Save a little ginger to garnish.'],['Heat the oil in a karahi or heavy pan. Brown the chicken on all sides. Wash hands and tools after touching raw chicken.',300],['Add garlic and ginger and stir for 30 seconds. Add tomatoes, cumin, ground coriander, chilli flakes and salt.'],['Cover and simmer gently, stirring occasionally. Add a splash of water if the pan looks dry.',900],['Uncover and cook down the sauce, stirring until glossy. Check for at least 74°C at the centre of each piece, away from bone. Continue cooking as needed.',300],['Finish with chopped green chilli, fresh coriander and the reserved ginger.']]),
dish('biryani','Chicken Biryani','Lunch',60,605,35,73,19,395,4.9,gf,
'Fragrant basmati rice, spiced chicken and fried onions steam together under a tight lid. Fresh mint brightens each layer.',
[['Basmati rice',80,'g'],['Boneless chicken thigh',140,'g'],['Plain yogurt',50,'g'],['Onion',0.5],['Tomato',0.5],['Oil',2,'tsp'],['Ginger garlic paste',1,'tsp'],['Biryani masala',1,'tsp'],['Fresh mint',6,'leaves'],['Turmeric',0.125,'tsp'],['Salt',1,'pinch']],
[['Rinse the rice until the water is nearly clear. Soak while you slice the onion, dice the tomato and heat a kettle.',900],['Fry the onion in oil until golden. Reserve half. Add ginger garlic paste and cubed chicken to the pan, then brown the chicken on all sides.',300],['Stir in the tomato, yogurt, masala and turmeric. Cover and simmer until the chicken reaches 74°C in the centre. Add a little water if needed.',900],['Separately, drain the soaked rice and boil in plenty of salted water until just firm in the middle. Drain again.',360],['Spread the rice over the chicken, sprinkle over the reserved onions and mint, then cover tightly. Steam on the lowest heat.',720],['Rest off the heat for 5 minutes, then lift the layers gently with a fork and serve.',300]]),
dish('chaat','Chana Chaat','Lunch',15,313,14,54,5,180,4.8,plant,
'Chickpeas, crunchy cucumber and a sharp lemon dressing make a refreshing lunch. Toss in the herbs just before serving.',
[['Cooked chickpeas',150,'g'],['Cucumber',0.5],['Tomato',0.5],['Red onion',0.25],['Lemon',0.5],['Chaat masala',0.5,'tsp'],['Fresh coriander',1,'tbsp']],
[['Drain and rinse the chickpeas and pat dry.'],['Dice cucumber and tomato. Finely chop the onion and coriander.'],['Squeeze the lemon into a serving bowl and whisk in the chaat masala. Toss through the chickpeas.'],['Fold in the vegetables and let the flavours mingle before finishing with coriander.',300]]),
dish('daal','Masoor Daal Tadka','Dinner',35,322,18,45,8,155,4.8,plant,
'Red lentils soften to a creamy yellow dal. Pour sizzling garlic and cumin over the top just before serving.',
[['Red lentils',70,'g'],['Water',320,'ml'],['Turmeric',0.25,'tsp'],['Garlic',2,'cloves'],['Cumin seeds',0.5,'tsp'],['Dried red chilli',1],['Oil',1.5,'tsp'],['Salt',1,'pinch'],['Fresh coriander',1,'tbsp']],
[['Rinse the lentils well. Bring to a gentle boil with water and turmeric and skim off the foam.'],['Partially cover and simmer on low until soft, stirring occasionally and adding water if needed.',1200],['Whisk briefly to thicken and add salt. Thinly slice the garlic.'],['Warm the oil in a small pan. Add cumin, dried chilli and garlic and stir until lightly golden.',60],['Carefully spoon the hot seasoning over the dal and sprinkle with fresh coriander.']]),
dish('paratha','Aloo Paratha','Breakfast',40,402,11,66,11,145,4.7,veg,
'A toasted whole-wheat flatbread with a cumin and potato filling. Serve warm with a spoonful of plain yogurt.',
[['Whole-wheat flour',65,'g'],['Water',40,'ml'],['Potato',100,'g'],['Cumin',0.25,'tsp'],['Green chilli',0.5],['Salt',1,'pinch'],['Ghee',1.5,'tsp'],['Plain yogurt',50,'g']],
[['Peel and dice the potato. Boil until fork-tender, then drain and let excess moisture steam off.',720],['Knead flour and water into a soft dough. Cover and rest while making the filling.',600],['Mash the potato with cumin, salt and finely chopped green chilli. Cool and shape into a ball.'],['Roll the dough into a small disc, put the potato in the centre and pinch the edges together. Gently roll out again.'],['Cook on a hot griddle, brushing with ghee and turning until golden on both sides and the dough is cooked through. Serve with yogurt.',300]]),
dish('kheer','Cardamom Kheer','Dessert',45,276,9,40,9,175,4.9,both,
'Slowly simmered rice thickens the milk into a soft pudding. A pinch of cardamom and pistachios is all it needs.',
[['Basmati rice',20,'g'],['Milk',220,'ml'],['Sugar',12,'g'],['Ground cardamom',0.125,'tsp'],['Pistachios',5,'g']],
[['Rinse and soak the rice in water. Drain it and lightly crush the grains.',600],['Bring the milk to a simmer in a heavy saucepan. Add the rice and lower the heat.'],['Stir often, scraping the base and sides, until the grains are very soft and the milk thickens.',1500],['Stir in the sugar and cardamom and simmer gently for 3 minutes.',180],['Spoon into a bowl and scatter with chopped pistachios. Serve warm or refrigerate promptly.']]),
dish('palak','Palak Paneer','Dinner',30,376,21,13,27,350,4.8,[...both,'Low-carb'],
'Soft paneer cubes in bright spinach gravy with garlic and a swirl of cream.',
[['Spinach',180,'g'],['Paneer',90,'g'],['Onion',0.5],['Garlic',2,'cloves'],['Ginger',5,'g'],['Cumin',0.25,'tsp'],['Oil',1,'tsp'],['Cream',1,'tbsp'],['Salt',1,'pinch']],
[['Wash the spinach thoroughly. Blanch in boiling water until wilted, then rinse in cold water.',90],['Drain the spinach and blend with a splash of water until smooth. Cut the paneer into cubes.'],['Heat oil in a pan and soften the diced onion until golden. Stir in crushed garlic, grated ginger and cumin.',360],['Pour in the spinach purée and salt and simmer gently.',240],['Fold in the paneer and warm through. Finish with cream.',180]]),
dish('lassi','Mango Lassi','Breakfast',8,225,8,37,6,190,4.8,both,
'Ripe mango, plain yogurt and a touch of cardamom turn into a cool, creamy breakfast drink.',
[['Ripe mango flesh',160,'g'],['Plain yogurt',150,'g'],['Milk',50,'ml'],['Ground cardamom',1,'pinch'],['Ice cubes',3]],
[['Dice the mango, setting a few cubes aside to garnish.'],['Add the remaining fruit, yogurt, cardamom and milk to a blender.'],['Secure the lid and blend until the drink is completely smooth.',40],['Pour over ice and top with the reserved mango. Serve immediately.']])
]
