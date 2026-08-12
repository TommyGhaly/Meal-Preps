/* =========================================================================
   RECIPE DATABASE
   -------------------------------------------------------------------------
   diet levels (inclusive):  vegan  <  pescatarian  <  omnivore
     - the "Vegan" tab shows only `vegan`
     - the "Pescatarian" tab shows `vegan` + `pescatarian`
     - the "No Restrictions" tab shows everything
   nutrition + micros are PER SERVING.
   ingredient quantities are for the FULL recipe (recipe.servings).
   ========================================================================= */

const DV = {
  fiber:     { label: 'Fiber',      unit: 'g',  dv: 28   },
  sugar:     { label: 'Sugars',     unit: 'g',  dv: 50   },
  sodium:    { label: 'Sodium',     unit: 'mg', dv: 2300 },
  potassium: { label: 'Potassium',  unit: 'mg', dv: 4700 },
  calcium:   { label: 'Calcium',    unit: 'mg', dv: 1300 },
  iron:      { label: 'Iron',       unit: 'mg', dv: 18   },
  vitaminC:  { label: 'Vitamin C',  unit: 'mg', dv: 90   },
  vitaminA:  { label: 'Vitamin A',  unit: 'µg', dv: 900  }
};

const RECIPES = [

/* ============================ VEGAN — BREAKFAST ========================== */
{
  id: 'v-b-1',
  name: 'Golden Turmeric Overnight Oats',
  diet: 'vegan', meal: 'breakfast', emoji: '🥣',
  time: 10, servings: 2, difficulty: 'Easy',
  blurb: 'Creamy no-cook oats with turmeric, mango and toasted coconut. Made the night before, ready when you are.',
  tags: ['No Cook', 'Meal Prep', 'High Fiber'],
  nutrition: { calories: 412, protein: 14, carbs: 58, fat: 14 },
  micros: { fiber: 10, sugar: 18, sodium: 105, potassium: 620, calcium: 380, iron: 3.6, vitaminC: 24, vitaminA: 62 },
  ingredients: [
    { item: 'Rolled oats',            qty: 1,   unit: 'cup',  aisle: 'Grains & Bread' },
    { item: 'Unsweetened soy milk',   qty: 1.5, unit: 'cup',  aisle: 'Dairy Alternatives' },
    { item: 'Chia seeds',             qty: 2,   unit: 'tbsp', aisle: 'Nuts & Seeds' },
    { item: 'Ground turmeric',        qty: 0.5, unit: 'tsp',  aisle: 'Spices & Herbs' },
    { item: 'Ground cinnamon',        qty: 0.5, unit: 'tsp',  aisle: 'Spices & Herbs' },
    { item: 'Maple syrup',            qty: 1,   unit: 'tbsp', aisle: 'Pantry' },
    { item: 'Mango',                  qty: 1,   unit: 'cup',  aisle: 'Produce' },
    { item: 'Unsweetened coconut flakes', qty: 2, unit: 'tbsp', aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Whisk the soy milk, chia seeds, turmeric, cinnamon and maple syrup together in a bowl until no chia clumps remain.',
    'Stir in the rolled oats until every oat is coated. The mixture should look soupy — it thickens overnight.',
    'Divide between two jars, seal, and refrigerate at least 6 hours (or up to 4 days).',
    'Toast the coconut flakes in a dry pan over medium heat for 2 minutes, shaking often, until golden.',
    'Top each jar with diced mango and toasted coconut just before eating.'
  ]
},
{
  id: 'v-b-2',
  name: 'Tofu Scramble Burrito Bowl',
  diet: 'vegan', meal: 'breakfast', emoji: '🌯',
  time: 20, servings: 2, difficulty: 'Easy',
  blurb: 'Turmeric-spiced tofu scramble over black beans and crispy potatoes with a quick avocado crema.',
  tags: ['High Protein', 'Savory', 'Gluten Free'],
  nutrition: { calories: 498, protein: 27, carbs: 49, fat: 23 },
  micros: { fiber: 14, sugar: 5, sodium: 540, potassium: 1180, calcium: 420, iron: 6.2, vitaminC: 48, vitaminA: 78 },
  ingredients: [
    { item: 'Firm tofu',          qty: 14,  unit: 'oz',   aisle: 'Dairy Alternatives' },
    { item: 'Baby potatoes',      qty: 10,  unit: 'oz',   aisle: 'Produce' },
    { item: 'Black beans',        qty: 1,   unit: 'can',  aisle: 'Pantry' },
    { item: 'Red bell pepper',    qty: 1,   unit: 'whole',aisle: 'Produce' },
    { item: 'Yellow onion',       qty: 0.5, unit: 'whole',aisle: 'Produce' },
    { item: 'Avocado',            qty: 1,   unit: 'whole',aisle: 'Produce' },
    { item: 'Lime',               qty: 1,   unit: 'whole',aisle: 'Produce' },
    { item: 'Nutritional yeast',  qty: 2,   unit: 'tbsp', aisle: 'Pantry' },
    { item: 'Ground turmeric',    qty: 0.5, unit: 'tsp',  aisle: 'Spices & Herbs' },
    { item: 'Smoked paprika',     qty: 1,   unit: 'tsp',  aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp', aisle: 'Pantry' }
  ],
  steps: [
    'Halve the potatoes and boil in salted water for 8 minutes, until a knife slides in easily. Drain well.',
    'Heat 1 tbsp olive oil in a large skillet over medium-high. Add the potatoes cut-side down and press gently. Cook undisturbed 5 minutes until deeply golden, then season with smoked paprika and set aside.',
    'In the same pan, soften the diced onion and bell pepper in the remaining oil for 4 minutes.',
    'Crumble the tofu straight into the pan in uneven chunks — you want texture, not paste. Add turmeric, nutritional yeast, salt and pepper. Cook 6 minutes, stirring occasionally, until the edges dry out and brown slightly.',
    'Warm the drained black beans with a splash of water and a pinch of salt.',
    'Mash the avocado with lime juice and a pinch of salt. Build the bowls: potatoes, beans, scramble, then a spoonful of avocado crema.'
  ]
},
{
  id: 'v-b-3',
  name: 'Cacao Banana Smoothie Bowl',
  diet: 'vegan', meal: 'breakfast', emoji: '🍌',
  time: 8, servings: 1, difficulty: 'Easy',
  blurb: 'Thick, spoonable and genuinely chocolatey. Frozen banana does the heavy lifting — no ice, no watering down.',
  tags: ['Quick', 'No Cook', 'Post-Workout'],
  nutrition: { calories: 456, protein: 25, carbs: 56, fat: 16 },
  micros: { fiber: 12, sugar: 26, sodium: 180, potassium: 1240, calcium: 460, iron: 4.8, vitaminC: 18, vitaminA: 40 },
  ingredients: [
    { item: 'Frozen banana',       qty: 2,   unit: 'whole', aisle: 'Frozen' },
    { item: 'Unsweetened soy milk',qty: 0.75,unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Vegan protein powder',qty: 1,   unit: 'scoop', aisle: 'Pantry' },
    { item: 'Cacao powder',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Peanut butter',       qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Ground flaxseed',     qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Raspberries',         qty: 0.25,unit: 'cup',   aisle: 'Produce' },
    { item: 'Cacao nibs',          qty: 1,   unit: 'tsp',   aisle: 'Pantry' }
  ],
  steps: [
    'Add the soy milk to the blender first, then the frozen banana, protein powder, cacao, peanut butter and flaxseed.',
    'Blend on low, using the tamper or stopping to scrape down, until it moves like soft-serve. Resist adding more liquid — a stiff blend is the whole point.',
    'Scrape into a chilled bowl and smooth the surface with the back of a spoon.',
    'Top with raspberries and cacao nibs. Eat immediately, before it softens.'
  ]
},
{
  id: 'v-b-4',
  name: 'Chickpea Flour Pancakes (Besan Chilla)',
  diet: 'vegan', meal: 'breakfast', emoji: '🥞',
  time: 25, servings: 2, difficulty: 'Medium',
  blurb: 'Savory Indian chickpea pancakes shot through with onion, chili and cilantro. Naturally gluten free and packed with protein.',
  tags: ['High Protein', 'Gluten Free', 'Savory'],
  nutrition: { calories: 368, protein: 19, carbs: 44, fat: 13 },
  micros: { fiber: 11, sugar: 8, sodium: 460, potassium: 780, calcium: 90, iron: 4.4, vitaminC: 52, vitaminA: 88 },
  ingredients: [
    { item: 'Chickpea flour',    qty: 1.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Red onion',         qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Roma tomato',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Green chili',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh cilantro',    qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Ground cumin',      qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground turmeric',   qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Baking soda',       qty: 0.25,unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Olive oil',         qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Whisk the chickpea flour with 1¼ cups water, cumin, turmeric, baking soda and 1 tsp salt until completely smooth. Rest the batter 10 minutes — this softens the flour and kills the raw taste.',
    'Finely dice the onion, tomato and chili; chop the cilantro. Fold everything into the rested batter.',
    'Heat a nonstick skillet over medium with a teaspoon of oil. Ladle in about ⅓ cup batter and spread it into a thin round with the back of the ladle.',
    'Cook 3 minutes, until the surface looks matte and the edges lift. Drizzle a few drops of oil around the rim, flip, and cook 2 minutes more.',
    'Repeat with the remaining batter, stacking the chilla under a clean towel to stay soft. Serve with chutney or plain yogurt alternative.'
  ]
},

/* ============================== VEGAN — LUNCH =========================== */
{
  id: 'v-l-1',
  name: 'Rainbow Buddha Bowl with Tahini',
  diet: 'vegan', meal: 'lunch', emoji: '🥗',
  time: 35, servings: 4, difficulty: 'Easy',
  blurb: 'Roasted sweet potato, crispy chickpeas, quinoa and raw crunch under a lemony tahini drizzle. The definitive meal-prep lunch.',
  tags: ['Meal Prep', 'High Fiber', 'Gluten Free'],
  nutrition: { calories: 542, protein: 18, carbs: 68, fat: 23 },
  micros: { fiber: 15, sugar: 12, sodium: 480, potassium: 1120, calcium: 240, iron: 5.4, vitaminC: 64, vitaminA: 920 },
  ingredients: [
    { item: 'Quinoa',            qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Sweet potato',      qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Chickpeas',         qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Red cabbage',       qty: 0.25,unit: 'head',  aisle: 'Produce' },
    { item: 'Carrot',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Baby spinach',      qty: 4,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Tahini',            qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Lemon',             qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',            qty: 2,   unit: 'clove', aisle: 'Produce' },
    { item: 'Smoked paprika',    qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Olive oil',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Pumpkin seeds',     qty: 0.25,unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Heat the oven to 425°F (220°C). Rinse and drain the chickpeas, then dry them thoroughly on a towel — wet chickpeas steam instead of crisping.',
    'Toss the cubed sweet potato with 1 tbsp oil and salt on one sheet pan. Toss the chickpeas with 1 tbsp oil, the smoked paprika and salt on another.',
    'Roast both for 25–30 minutes, shaking the chickpea pan at the halfway mark, until the potato is caramelized at the edges and the chickpeas rattle.',
    'Meanwhile, rinse the quinoa and simmer with 3 cups water for 15 minutes. Off the heat, lid on, rest 5 minutes, then fluff with a fork.',
    'Shred the cabbage and carrot as finely as you can. Whisk the tahini with the juice of both lemons, grated garlic, a pinch of salt and 4–6 tbsp cold water — it will seize, then loosen into a pourable cream.',
    'Build bowls with quinoa, spinach, sweet potato, chickpeas and raw veg. Drizzle generously with tahini sauce and scatter pumpkin seeds. Store dressing separately if prepping ahead.'
  ]
},
{
  id: 'v-l-2',
  name: 'Smoky Black Bean & Sweet Potato Tacos',
  diet: 'vegan', meal: 'lunch', emoji: '🌮',
  time: 30, servings: 3, difficulty: 'Easy',
  blurb: 'Chipotle-spiked black beans and charred sweet potato in warm corn tortillas with quick-pickled onion.',
  tags: ['Gluten Free', 'High Fiber', 'Crowd Pleaser'],
  nutrition: { calories: 486, protein: 16, carbs: 76, fat: 14 },
  micros: { fiber: 18, sugar: 11, sodium: 620, potassium: 1040, calcium: 200, iron: 4.9, vitaminC: 42, vitaminA: 860 },
  ingredients: [
    { item: 'Corn tortillas',        qty: 12,  unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Sweet potato',          qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Black beans',           qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Chipotle in adobo',     qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Red onion',             qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lime',                  qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh cilantro',        qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Avocado',               qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Ground cumin',          qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Apple cider vinegar',   qty: 0.25,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Olive oil',             qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Thinly slice half the red onion and cover with the vinegar, a pinch of salt and a pinch of sugar. Leave to pickle while you cook — 20 minutes is enough to turn it bright pink.',
    'Heat the oven to 450°F (230°C). Toss cubed sweet potato with oil, cumin and salt; roast 22 minutes until the edges char.',
    'Dice the remaining onion and soften in a saucepan. Add the drained beans, chipotle, a splash of water and salt. Simmer 8 minutes, mashing about a third of the beans against the side of the pan to thicken the mix.',
    'Char the tortillas directly over a gas flame or in a dry skillet, 20 seconds a side, and stack them in a towel to steam soft.',
    'Fill each tortilla with beans, then sweet potato. Top with pickled onion, sliced avocado, cilantro and a squeeze of lime.'
  ]
},
{
  id: 'v-l-3',
  name: 'Lemon Herb Tabbouleh with Crispy Chickpeas',
  diet: 'vegan', meal: 'lunch', emoji: '🍋',
  time: 25, servings: 4, difficulty: 'Easy',
  blurb: 'Herb-forward and aggressively lemony. Parsley is the vegetable here, not the garnish.',
  tags: ['Meal Prep', 'Light', 'High Fiber'],
  nutrition: { calories: 384, protein: 14, carbs: 48, fat: 16 },
  micros: { fiber: 12, sugar: 6, sodium: 390, potassium: 860, calcium: 180, iron: 6.1, vitaminC: 88, vitaminA: 640 },
  ingredients: [
    { item: 'Bulgur wheat',      qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Chickpeas',         qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Flat-leaf parsley', qty: 2,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Fresh mint',        qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Roma tomato',       qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cucumber',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Scallion',          qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lemon',             qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Olive oil',         qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Ground coriander',  qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Cover the bulgur with 1 cup boiling water and a pinch of salt. Lid on, 15 minutes, then fluff and cool.',
    'Dry the drained chickpeas well, toss with 1 tbsp oil, coriander and salt, and air-fry or roast at 425°F for 20 minutes until crisp.',
    'Chop the parsley and mint finely — by hand, with a sharp knife. A food processor bruises them and turns the salad dark.',
    'Dice the tomato and cucumber small; slice the scallions thin.',
    'Combine bulgur, herbs and vegetables. Dress with the juice of 3 lemons, the remaining olive oil, salt and plenty of black pepper. Taste — it should be brighter than feels reasonable.',
    'Top with the crispy chickpeas at the last moment so they stay crunchy.'
  ]
},
{
  id: 'v-l-4',
  name: 'Miso Ginger Soba Noodle Salad',
  diet: 'vegan', meal: 'lunch', emoji: '🍜',
  time: 20, servings: 3, difficulty: 'Easy',
  blurb: 'Cold buckwheat noodles, edamame and shredded veg in a punchy miso-ginger dressing. Better on day two.',
  tags: ['Meal Prep', 'Quick', 'High Protein'],
  nutrition: { calories: 452, protein: 21, carbs: 62, fat: 14 },
  micros: { fiber: 9, sugar: 9, sodium: 890, potassium: 720, calcium: 160, iron: 4.2, vitaminC: 36, vitaminA: 480 },
  ingredients: [
    { item: 'Soba noodles',      qty: 9,   unit: 'oz',    aisle: 'Grains & Bread' },
    { item: 'Shelled edamame',   qty: 1.5, unit: 'cup',   aisle: 'Frozen' },
    { item: 'Carrot',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cucumber',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Scallion',          qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'White miso paste',  qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh ginger',      qty: 2,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Rice vinegar',      qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil',qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Maple syrup',       qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Sesame seeds',      qty: 2,   unit: 'tbsp',  aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Boil the soba for 4 minutes only — they go gluey fast. Drain and rinse under cold running water, rubbing the noodles gently to wash off surface starch.',
    'Blanch the edamame for 2 minutes in the same pot, then cool.',
    'Whisk the miso, grated ginger, rice vinegar, sesame oil and maple syrup with 2 tbsp water until smooth and pourable.',
    'Julienne the carrot and cucumber; slice the scallions on a bias.',
    'Toss the noodles with the dressing first, then fold in the vegetables and edamame. Finish with sesame seeds. Chill at least 20 minutes before serving.'
  ]
},

/* ============================= VEGAN — DINNER =========================== */
{
  id: 'v-d-1',
  name: 'Red Lentil Coconut Dal',
  diet: 'vegan', meal: 'dinner', emoji: '🍛',
  time: 35, servings: 4, difficulty: 'Easy',
  blurb: 'Silky red lentils in spiced coconut milk, finished with a sizzling cumin-and-chili tarka poured over the top.',
  tags: ['One Pot', 'Freezer Friendly', 'High Fiber'],
  nutrition: { calories: 462, protein: 20, carbs: 52, fat: 20 },
  micros: { fiber: 16, sugar: 7, sodium: 520, potassium: 980, calcium: 110, iron: 6.8, vitaminC: 20, vitaminA: 320 },
  ingredients: [
    { item: 'Red lentils',        qty: 2,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Coconut milk',       qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Fresh ginger',       qty: 2,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Ground turmeric',    qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Garam masala',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Cumin seeds',        qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Dried red chili',    qty: 2,   unit: 'whole', aisle: 'Spices & Herbs' },
    { item: 'Coconut oil',        qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Basmati rice',       qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' }
  ],
  steps: [
    'Rinse the lentils until the water runs clear. This is not optional — it is the difference between clean and muddy.',
    'Soften the diced onion in 1 tbsp coconut oil over medium heat for 6 minutes. Add grated garlic and ginger, cook 1 minute until fragrant.',
    'Stir in turmeric and garam masala and toast 30 seconds, then add the crushed tomatoes and cook 3 minutes until they darken.',
    'Add the lentils, coconut milk and 2 cups water. Simmer, partly covered, 20–25 minutes, stirring now and then, until the lentils collapse completely.',
    'Cook the basmati alongside: rinse, then simmer with 2¼ cups water, covered, 12 minutes, and rest off the heat 5 minutes.',
    'For the tarka: heat the remaining coconut oil in a small pan until shimmering, add cumin seeds and broken chilies, and swirl 20 seconds until the seeds pop and darken.',
    'Season the dal with salt, pour the tarka over the surface, and scatter cilantro. Serve over rice.'
  ]
},
{
  id: 'v-d-2',
  name: 'Crispy Tofu Peanut Stir-Fry',
  diet: 'vegan', meal: 'dinner', emoji: '🥢',
  time: 30, servings: 3, difficulty: 'Medium',
  blurb: 'Cornstarch-crusted tofu that actually stays crisp, tossed with broccoli and peppers in a glossy peanut-lime sauce.',
  tags: ['High Protein', 'Quick', 'Weeknight'],
  nutrition: { calories: 528, protein: 29, carbs: 44, fat: 27 },
  micros: { fiber: 8, sugar: 12, sodium: 820, potassium: 940, calcium: 480, iron: 5.2, vitaminC: 96, vitaminA: 210 },
  ingredients: [
    { item: 'Extra firm tofu',    qty: 16,  unit: 'oz',    aisle: 'Dairy Alternatives' },
    { item: 'Cornstarch',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Broccoli',           qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Red bell pepper',    qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Peanut butter',      qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',               qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Maple syrup',        qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Fresh ginger',       qty: 1,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Neutral oil',        qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Jasmine rice',       qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Roasted peanuts',    qty: 0.25,unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Press the tofu 15 minutes under something heavy, then tear or cube it and toss with the cornstarch and a big pinch of salt until evenly dusty.',
    'Start the rice: rinse, then simmer covered with 2¼ cups water for 12 minutes; rest 5 minutes off the heat.',
    'Heat 2 tbsp oil in a large skillet over medium-high. Add the tofu in a single layer and — critically — leave it alone for 4 minutes before turning. Brown all sides, about 10 minutes total, then remove to a plate.',
    'Whisk the peanut butter, soy sauce, juice of 2 limes, maple syrup, grated garlic and ginger with 1/3 cup hot water until smooth.',
    'Add the remaining oil to the pan and stir-fry the broccoli florets and sliced pepper over high heat for 4 minutes, adding a splash of water to steam them through.',
    'Return the tofu, pour in the sauce, and toss for 1 minute until everything is glossy and coated. Serve over rice with chopped peanuts.'
  ]
},
{
  id: 'v-d-3',
  name: 'Mushroom Walnut Bolognese',
  diet: 'vegan', meal: 'dinner', emoji: '🍝',
  time: 45, servings: 4, difficulty: 'Medium',
  blurb: 'Deeply savory ragù built on browned mushrooms, walnuts and tomato paste. Long simmer, big payoff.',
  tags: ['Comfort', 'Freezer Friendly', 'Crowd Pleaser'],
  nutrition: { calories: 596, protein: 22, carbs: 78, fat: 22 },
  micros: { fiber: 11, sugar: 14, sodium: 640, potassium: 1180, calcium: 120, iron: 6.4, vitaminC: 24, vitaminA: 180 },
  ingredients: [
    { item: 'Cremini mushrooms',  qty: 16,  unit: 'oz',    aisle: 'Produce' },
    { item: 'Walnuts',            qty: 1,   unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Carrot',             qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Celery',             qty: 2,   unit: 'stalk', aisle: 'Produce' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Tomato paste',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Dry red wine',       qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Dried oregano',      qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Tagliatelle',        qty: 14,  unit: 'oz',    aisle: 'Grains & Bread' }
  ],
  steps: [
    'Pulse the mushrooms in a food processor to a rough mince — stop before it becomes paste. Pulse the walnuts separately to a coarse crumb.',
    'Heat 2 tbsp oil in a wide pan over high. Add the mushrooms and DO NOT stir for 3 minutes. They will release liquid; keep cooking, stirring occasionally, 10 minutes total until that liquid has evaporated and the pan is browning.',
    'Push the mushrooms aside, add the remaining oil and the finely diced onion, carrot and celery. Cook 8 minutes until soft and sweet.',
    'Add the garlic and tomato paste and fry 2 minutes, until the paste turns brick red and sticks to the pan.',
    'Deglaze with red wine, scraping the bottom clean, and let it reduce almost completely.',
    'Add the crushed tomatoes, walnuts, soy sauce, oregano and ½ cup water. Simmer gently 20 minutes, uncovered, until thick.',
    'Cook the tagliatelle to just under al dente, then finish it in the sauce with a splash of pasta water for 1 minute so it drinks the ragù.'
  ]
},
{
  id: 'v-d-4',
  name: 'Harissa Cauliflower Steaks with Butter Beans',
  diet: 'vegan', meal: 'dinner', emoji: '🌶️',
  time: 40, servings: 2, difficulty: 'Medium',
  blurb: 'Thick roasted cauliflower slabs over creamy lemon butter beans, with a herb oil to cut the heat.',
  tags: ['Low Carb', 'Elegant', 'Gluten Free'],
  nutrition: { calories: 448, protein: 18, carbs: 42, fat: 24 },
  micros: { fiber: 15, sugar: 9, sodium: 580, potassium: 1320, calcium: 190, iron: 5.0, vitaminC: 118, vitaminA: 140 },
  ingredients: [
    { item: 'Cauliflower',        qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Butter beans',       qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Harissa paste',      qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Vegetable stock',    qty: 1,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Almonds',            qty: 0.25,unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Heat the oven to 450°F (230°C). Trim the cauliflower leaves but keep the core intact, then cut two 1½-inch steaks straight down through the middle. Save the loose florets.',
    'Mix the harissa with 2 tbsp olive oil and brush it over both sides of the steaks and the loose florets.',
    'Roast on a sheet pan for 25–30 minutes, flipping once, until the stems are tender at the core and the edges are blackened in spots.',
    'Meanwhile, gently warm the drained butter beans with sliced garlic, the stock and 1 tbsp oil. Simmer 10 minutes, crushing about a quarter of the beans to thicken the liquid into a loose cream. Finish with lemon juice and salt.',
    'Blitz or finely chop the parsley with the remaining oil, a squeeze of lemon and a pinch of salt to make a herb oil.',
    'Spoon the beans onto plates, set a cauliflower steak on top, spoon over the herb oil and scatter toasted chopped almonds.'
  ]
},

/* ========================= PESCATARIAN — BREAKFAST ====================== */
{
  id: 'p-b-1',
  name: 'Smoked Salmon Avocado Toast',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🥑',
  time: 10, servings: 2, difficulty: 'Easy',
  blurb: 'Sourdough, smashed avocado, cold-smoked salmon, capers and a hard squeeze of lemon. Ten minutes, no compromises.',
  tags: ['Quick', 'High Protein', 'Omega-3'],
  nutrition: { calories: 478, protein: 26, carbs: 38, fat: 26 },
  micros: { fiber: 9, sugar: 3, sodium: 980, potassium: 880, calcium: 90, iron: 2.8, vitaminC: 18, vitaminA: 60 },
  ingredients: [
    { item: 'Sourdough bread',    qty: 4,   unit: 'slice', aisle: 'Grains & Bread' },
    { item: 'Smoked salmon',      qty: 5,   unit: 'oz',    aisle: 'Seafood' },
    { item: 'Avocado',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Capers',             qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Red onion',          qty: 0.25,unit: 'whole', aisle: 'Produce' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh dill',         qty: 2,   unit: 'tbsp',  aisle: 'Produce' },
    { item: 'Red pepper flakes',  qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Toast the sourdough hard — darker than feels right. It needs to hold up under wet toppings.',
    'Smash the avocado directly onto the hot toast with a fork, leaving it chunky. Season with salt, pepper and lemon juice.',
    'Drape the smoked salmon over in loose folds rather than flat sheets; the air is what makes it look good.',
    'Scatter with paper-thin red onion, capers, dill and red pepper flakes. Finish with another squeeze of lemon.'
  ]
},
{
  id: 'p-b-2',
  name: 'Shakshuka with Feta',
  diet: 'vegetarian', meal: 'breakfast', emoji: '🍳',
  time: 30, servings: 3, difficulty: 'Medium',
  blurb: 'Eggs poached in a smoky pepper-tomato sauce with crumbled feta. One pan, eaten straight out of the skillet.',
  tags: ['One Pot', 'Vegetarian', 'Weekend'],
  nutrition: { calories: 396, protein: 22, carbs: 24, fat: 24 },
  micros: { fiber: 6, sugar: 13, sodium: 880, potassium: 940, calcium: 320, iron: 4.1, vitaminC: 128, vitaminA: 380 },
  ingredients: [
    { item: 'Eggs',               qty: 6,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Red bell pepper',    qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Feta cheese',        qty: 4,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Smoked paprika',     qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground cumin',       qty: 1.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Fresh cilantro',     qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Crusty bread',       qty: 0.5, unit: 'loaf',  aisle: 'Grains & Bread' }
  ],
  steps: [
    'Soften the sliced onion and peppers in olive oil over medium heat for 10 minutes — go slow, you want them sweet and floppy, not browned.',
    'Add the sliced garlic, paprika and cumin and cook 1 minute until fragrant.',
    'Pour in the crushed tomatoes, season with salt, and simmer 10 minutes until the sauce thickens enough to hold a channel when you drag a spoon through it.',
    'Make six wells with the back of a spoon and crack an egg into each. Season the yolks lightly.',
    'Cover and cook 6–8 minutes, checking often — pull it the moment the whites set and the yolks still jiggle.',
    'Crumble the feta over the top, scatter cilantro, and serve straight from the pan with torn bread.'
  ]
},
{
  id: 'p-b-3',
  name: 'Greek Yogurt Parfait with Honey Walnuts',
  diet: 'vegetarian', meal: 'breakfast', emoji: '🍯',
  time: 8, servings: 2, difficulty: 'Easy',
  blurb: 'Thick Greek yogurt layered with warm honeyed walnuts and berries. Barely a recipe, consistently the best thing you eat all week.',
  tags: ['Quick', 'No Cook', 'High Protein'],
  nutrition: { calories: 386, protein: 24, carbs: 36, fat: 17 },
  micros: { fiber: 5, sugar: 28, sodium: 90, potassium: 520, calcium: 340, iron: 1.4, vitaminC: 22, vitaminA: 30 },
  ingredients: [
    { item: 'Greek yogurt (2%)',  qty: 2,   unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Walnuts',            qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Honey',              qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Mixed berries',      qty: 1.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Ground cinnamon',    qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Rolled oats',        qty: 0.25,unit: 'cup',   aisle: 'Grains & Bread' }
  ],
  steps: [
    'Toast the walnuts and oats in a dry pan over medium heat for 4 minutes until they smell nutty.',
    'Add the honey and cinnamon to the hot pan, stir for 30 seconds until it bubbles and coats everything, then tip onto parchment to cool and harden.',
    'Layer the yogurt and berries in two glasses.',
    'Break the honey-walnut cluster into shards and pile on top right before serving so it stays crisp.'
  ]
},
{
  id: 'p-b-4',
  name: 'Smoked Trout Soft Scrambled Eggs',
  diet: 'vegetarian', meal: 'breakfast', emoji: '🐟',
  time: 15, servings: 2, difficulty: 'Medium',
  blurb: 'Low-and-slow French-style scramble folded with hot-smoked trout and chives. Custardy, never rubbery.',
  tags: ['High Protein', 'Low Carb', 'Omega-3'],
  nutrition: { calories: 412, protein: 34, carbs: 6, fat: 28 },
  micros: { fiber: 1, sugar: 3, sodium: 720, potassium: 640, calcium: 160, iron: 2.9, vitaminC: 6, vitaminA: 280 },
  ingredients: [
    { item: 'Eggs',               qty: 6,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Hot-smoked trout',   qty: 5,   unit: 'oz',    aisle: 'Seafood' },
    { item: 'Butter',             qty: 2,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Crème fraîche',      qty: 2,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Fresh chives',       qty: 3,   unit: 'tbsp',  aisle: 'Produce' },
    { item: 'Lemon',              qty: 0.5, unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Beat the eggs with a pinch of salt until completely uniform — no streaks of white.',
    'Melt the butter in a nonstick pan over LOW heat. Add the eggs and stir constantly with a spatula, scraping the base and sides.',
    'Keep stirring for 5–7 minutes. Nothing will happen, then suddenly it will start to set into small soft curds. If it moves fast, lift the pan off the heat and keep stirring.',
    'Pull the pan off the heat while the eggs still look slightly underdone — carryover heat finishes them.',
    'Fold in the crème fraîche and flaked trout, season with pepper and a squeeze of lemon, and shower with chives.'
  ]
},

/* =========================== PESCATARIAN — LUNCH ======================== */
{
  id: 'p-l-1',
  name: 'Seared Tuna Poke Bowl',
  diet: 'pescatarian', meal: 'lunch', emoji: '🍣',
  time: 25, servings: 2, difficulty: 'Medium',
  blurb: 'Sesame-crusted tuna over seasoned sushi rice with cucumber, edamame, avocado and a spicy mayo drizzle.',
  tags: ['High Protein', 'Omega-3', 'Impressive'],
  nutrition: { calories: 612, protein: 42, carbs: 58, fat: 24 },
  micros: { fiber: 8, sugar: 8, sodium: 940, potassium: 1080, calcium: 90, iron: 3.4, vitaminC: 22, vitaminA: 120 },
  ingredients: [
    { item: 'Sushi-grade tuna',   qty: 12,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Sushi rice',         qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Rice vinegar',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Shelled edamame',    qty: 1,   unit: 'cup',   aisle: 'Frozen' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Avocado',            qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Sesame seeds',       qty: 3,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Soy sauce',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Vegan mayonnaise',   qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Sriracha',           qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Scallion',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Nori sheets',        qty: 1,   unit: 'sheet', aisle: 'Pantry' }
  ],
  steps: [
    'Rinse the sushi rice until the water runs clear, then cook with 1¼ cups water, covered, 12 minutes. Rest 10 minutes off the heat, then fold through the rice vinegar with 1 tsp sugar and ½ tsp salt. Cool to room temperature.',
    'Pat the tuna completely dry and season with salt. Press all sides into the sesame seeds.',
    'Get a skillet ripping hot with a film of oil. Sear the tuna 45–60 seconds per side — you want a thin cooked band and a raw ruby center. Rest 3 minutes, then slice against the grain with your sharpest knife.',
    'Blanch the edamame 2 minutes. Slice the cucumber and avocado.',
    'Stir the mayo and sriracha together and thin with a teaspoon of water so it drizzles.',
    'Build: rice, then vegetables around the edge, tuna fanned across the middle. Drizzle with soy sauce and spicy mayo, finish with scallions and shredded nori.'
  ]
},
{
  id: 'p-l-2',
  name: 'Mediterranean Tuna & White Bean Salad',
  diet: 'pescatarian', meal: 'lunch', emoji: '🫒',
  time: 12, servings: 3, difficulty: 'Easy',
  blurb: 'Pantry-staple lunch with real backbone: oil-packed tuna, cannellini beans, olives, red onion and lemon.',
  tags: ['No Cook', 'Meal Prep', 'Quick'],
  nutrition: { calories: 424, protein: 30, carbs: 34, fat: 18 },
  micros: { fiber: 10, sugar: 4, sodium: 860, potassium: 920, calcium: 140, iron: 4.6, vitaminC: 34, vitaminA: 210 },
  ingredients: [
    { item: 'Oil-packed tuna',    qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Cannellini beans',   qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Kalamata olives',    qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Red onion',          qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Cherry tomatoes',    qty: 1.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Dried oregano',      qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Arugula',            qty: 4,   unit: 'cup',   aisle: 'Produce' }
  ],
  steps: [
    'Slice the red onion paper-thin and soak it in the juice of one lemon for 10 minutes to take the raw bite off.',
    'Drain and rinse the beans; halve the tomatoes and olives.',
    'Whisk the remaining lemon juice with the olive oil, oregano, salt and pepper.',
    'Fold everything together gently, breaking the tuna into large flakes rather than shredding it.',
    'Let it sit 10 minutes so the beans absorb the dressing, then serve over arugula with the parsley folded through.'
  ]
},
{
  id: 'p-l-3',
  name: 'Shrimp & Mango Rice Paper Rolls',
  diet: 'pescatarian', meal: 'lunch', emoji: '🦐',
  time: 35, servings: 3, difficulty: 'Hard',
  blurb: 'Cold rolls packed with poached shrimp, mango, mint and vermicelli, with a nuoc cham dipping sauce.',
  tags: ['Light', 'Gluten Free', 'Fresh'],
  nutrition: { calories: 342, protein: 24, carbs: 48, fat: 6 },
  micros: { fiber: 4, sugar: 16, sodium: 780, potassium: 520, calcium: 110, iron: 1.8, vitaminC: 44, vitaminA: 460 },
  ingredients: [
    { item: 'Large shrimp',       qty: 18,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Rice paper wrappers',qty: 12,  unit: 'sheet', aisle: 'Pantry' },
    { item: 'Rice vermicelli',    qty: 4,   unit: 'oz',    aisle: 'Grains & Bread' },
    { item: 'Mango',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Butter lettuce',     qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Fresh mint',         qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Carrot',             qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fish sauce',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',               qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 2,   unit: 'clove', aisle: 'Produce' },
    { item: 'Sugar',              qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Poach the shrimp in barely-simmering salted water for 2–3 minutes until just opaque. Shock in ice water, then slice each one in half lengthwise so they lie flat.',
    'Soak the vermicelli in boiling water for 4 minutes, drain, rinse cold and snip into shorter strands with scissors.',
    'Make the nuoc cham: whisk the fish sauce, juice of 3 limes, sugar, minced garlic and 4 tbsp warm water until the sugar dissolves. Taste — it should be sour, salty and sweet in that order.',
    'Set up a station: a wide shallow dish of warm water, a damp towel to roll on, and all fillings in a line.',
    'Dip one wrapper in the water for 8 seconds only — it should still feel slightly stiff. Lay it on the towel; it keeps softening as you work.',
    'Place shrimp cut-side down in a row across the lower third (they show through the wrapper), then mint leaves, then lettuce, vermicelli, mango and carrot on top.',
    'Fold the bottom edge over the filling, tuck the sides in, and roll tightly. Keep finished rolls under a damp towel, not touching each other — they will fuse.'
  ]
},
{
  id: 'p-l-4',
  name: 'Salmon Caesar Grain Bowl',
  diet: 'pescatarian', meal: 'lunch', emoji: '🥬',
  time: 30, servings: 3, difficulty: 'Easy',
  blurb: 'Roasted salmon and farro over kale massaged in an anchovy Caesar, with garlic breadcrumbs for crunch.',
  tags: ['High Protein', 'Meal Prep', 'Omega-3'],
  nutrition: { calories: 588, protein: 38, carbs: 46, fat: 27 },
  micros: { fiber: 8, sugar: 4, sodium: 700, potassium: 1160, calcium: 90, iron: 4.4, vitaminC: 84, vitaminA: 620 },
  ingredients: [
    { item: 'Salmon fillet',      qty: 18,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Farro',              qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Lacinato kale',      qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Nutritional yeast',  qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Anchovy fillets',    qty: 4,   unit: 'whole', aisle: 'Pantry' },
    { item: 'Vegan mayonnaise',   qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Dijon mustard',      qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Panko breadcrumbs',  qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Simmer the farro in plenty of salted water for 25 minutes until chewy-tender, then drain.',
    'Heat the oven to 425°F (220°C). Season the salmon with salt, pepper and a little oil and roast 12 minutes, until it flakes but the center is still translucent-pink.',
    'Toast the panko in 1 tbsp oil with a grated garlic clove over medium heat, stirring constantly, 3 minutes until golden. Salt immediately and tip out of the pan.',
    'Mash the anchovies with the remaining garlic into a paste, then whisk with the vegan mayo, Dijon, lemon juice and nutritional yeast. The nutritional yeast stands in for Parmesan — savoury and nutty, with no dairy.',
    'Strip the kale from its stems, slice into ribbons, and massage with a pinch of salt and half the dressing for a full minute until it darkens and softens.',
    'Toss the farro through the kale, top with flaked salmon, the rest of the dressing, and a heavy scatter of garlic breadcrumbs.'
  ]
},

/* ========================== PESCATARIAN — DINNER ======================== */
{
  id: 'p-d-1',
  name: 'Miso Glazed Salmon with Bok Choy',
  diet: 'pescatarian', meal: 'dinner', emoji: '🍥',
  time: 25, servings: 2, difficulty: 'Easy',
  blurb: 'Sweet-salty miso glaze broiled onto salmon until it blisters, with garlicky bok choy and steamed rice.',
  tags: ['High Protein', 'Quick', 'Omega-3'],
  nutrition: { calories: 566, protein: 40, carbs: 48, fat: 22 },
  micros: { fiber: 4, sugar: 12, sodium: 980, potassium: 1220, calcium: 220, iron: 3.2, vitaminC: 58, vitaminA: 520 },
  ingredients: [
    { item: 'Salmon fillet',      qty: 12,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'White miso paste',   qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Mirin',              qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Maple syrup',        qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Baby bok choy',      qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Jasmine rice',       qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Scallion',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Sesame seeds',       qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Whisk the miso, mirin, soy sauce and maple syrup into a thick glaze. Coat the salmon and leave it 15 minutes (or up to overnight).',
    'Cook the rice: rinse, then simmer covered with 1½ cups water 12 minutes; rest 5 minutes.',
    'Set the oven to broil with a rack 6 inches from the element. Line a tray with foil — this glaze burns onto pans permanently.',
    'Broil the salmon 7–9 minutes without turning. The sugars will char in patches; that is the point. Pull it at 125°F internal for a silky center.',
    'Halve the bok choy and sear cut-side down in sesame oil over high heat for 2 minutes, add the sliced garlic and a splash of water, cover and steam 2 minutes.',
    'Serve the salmon over rice with the bok choy, scattered with scallions and sesame seeds.'
  ]
},
{
  id: 'p-d-2',
  name: 'Garlic Butter Shrimp Zucchini Linguine',
  diet: 'pescatarian', meal: 'dinner', emoji: '🍤',
  time: 25, servings: 3, difficulty: 'Easy',
  blurb: 'Half linguine, half zucchini ribbons in a white wine garlic butter sauce with chili and lemon.',
  tags: ['Quick', 'Weeknight', 'High Protein'],
  nutrition: { calories: 512, protein: 34, carbs: 48, fat: 20 },
  micros: { fiber: 5, sugar: 6, sodium: 760, potassium: 880, calcium: 140, iron: 3.0, vitaminC: 42, vitaminA: 240 },
  ingredients: [
    { item: 'Large shrimp',       qty: 18,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Linguine',           qty: 8,   unit: 'oz',    aisle: 'Grains & Bread' },
    { item: 'Zucchini',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Vegan butter',       qty: 3,   unit: 'tbsp',  aisle: 'Dairy Alternatives' },
    { item: 'Garlic',             qty: 6,   unit: 'clove', aisle: 'Produce' },
    { item: 'Dry white wine',     qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red pepper flakes',  qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Flat-leaf parsley',  qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Pat the shrimp bone dry and salt them. Boil the linguine in well-salted water to 1 minute short of al dente, reserving a mug of pasta water.',
    'Sear the shrimp in olive oil over high heat, 60–90 seconds per side, until just pink with curled tails. Remove immediately — they will finish in the sauce.',
    'Lower the heat, add the vegan butter and thinly sliced garlic, and cook gently 2 minutes until pale gold. Burnt garlic ruins this dish, so watch it.',
    'Add the chili flakes and white wine, scrape the pan, and reduce by half.',
    'Add the pasta, zucchini ribbons (peeled with a vegetable peeler) and a splash of pasta water. Toss hard over medium heat for 1–2 minutes until the sauce turns creamy and clings.',
    'Return the shrimp, finish with lemon juice, zest and parsley, and serve at once.'
  ]
},
{
  id: 'p-d-3',
  name: 'Cod Puttanesca',
  diet: 'pescatarian', meal: 'dinner', emoji: '🫙',
  time: 30, servings: 3, difficulty: 'Easy',
  blurb: 'White fish braised in a salty, punchy tomato sauce of olives, capers and anchovy. Rustic and fast.',
  tags: ['One Pot', 'Low Carb', 'Weeknight'],
  nutrition: { calories: 386, protein: 38, carbs: 20, fat: 18 },
  micros: { fiber: 5, sugar: 10, sodium: 1120, potassium: 1240, calcium: 130, iron: 3.4, vitaminC: 32, vitaminA: 180 },
  ingredients: [
    { item: 'Cod fillet',         qty: 20,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Kalamata olives',    qty: 0.66,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Capers',             qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Anchovy fillets',    qty: 5,   unit: 'whole', aisle: 'Pantry' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Red pepper flakes',  qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Flat-leaf parsley',  qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Crusty bread',       qty: 0.5, unit: 'loaf',  aisle: 'Grains & Bread' }
  ],
  steps: [
    'Warm the olive oil over medium-low and add the anchovies and sliced garlic. Stir for 2 minutes until the anchovies dissolve completely into the oil — no fillets should remain visible.',
    'Add the chili flakes, olives and capers and cook 1 minute.',
    'Pour in the crushed tomatoes and simmer 12 minutes until thickened. Taste before salting; the olives, capers and anchovies bring a lot.',
    'Season the cod and nestle the fillets into the sauce, spooning some over the top. Cover and simmer gently 8–10 minutes, until the fish flakes at the thickest point.',
    'Scatter with parsley and serve with bread to mop the pan.'
  ]
},
{
  id: 'p-d-4',
  name: 'Thai Green Curry with Prawns',
  diet: 'pescatarian', meal: 'dinner', emoji: '🍲',
  time: 30, servings: 4, difficulty: 'Medium',
  blurb: 'Coconut green curry with prawns, eggplant and green beans, balanced with lime and fish sauce at the end.',
  tags: ['One Pot', 'Gluten Free', 'Crowd Pleaser'],
  nutrition: { calories: 548, protein: 30, carbs: 52, fat: 25 },
  micros: { fiber: 6, sugar: 9, sodium: 1040, potassium: 940, calcium: 160, iron: 3.6, vitaminC: 38, vitaminA: 300 },
  ingredients: [
    { item: 'Large shrimp',       qty: 20,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Green curry paste',  qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Coconut milk',       qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Thai eggplant',      qty: 8,   unit: 'oz',    aisle: 'Produce' },
    { item: 'Green beans',        qty: 8,   unit: 'oz',    aisle: 'Produce' },
    { item: 'Fish sauce',         qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Palm sugar',         qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Kaffir lime leaves', qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Thai basil',         qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Lime',               qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Jasmine rice',       qty: 2,   unit: 'cup',   aisle: 'Grains & Bread' }
  ],
  steps: [
    'Open the coconut milk without shaking it and spoon the thick cream off the top into a hot pan. Fry it, stirring, 3–4 minutes until it splits and oil pools at the edges.',
    'Add the curry paste to that oil and fry 2 minutes until it darkens and smells intensely aromatic. This step is what separates good curry from beige curry.',
    'Pour in the rest of the coconut milk, add the torn lime leaves, and bring to a gentle simmer.',
    'Add the quartered eggplant and simmer 8 minutes, then the trimmed green beans for 4 minutes more.',
    'Start the rice in parallel: rinse, simmer covered with 3 cups water 12 minutes, rest 5 minutes.',
    'Add the prawns and cook just 3 minutes until pink. Season off the heat with fish sauce, palm sugar and lime juice — adjust until it tastes salty, sweet and sour all at once.',
    'Stir in the Thai basil so it wilts from residual heat only, and serve over rice.'
  ]
},

/* ========================== NO RESTRICTIONS — BREAKFAST ================= */
{
  id: 'o-b-1',
  name: 'Steak & Egg Power Skillet',
  diet: 'omnivore', meal: 'breakfast', emoji: '🥩',
  time: 25, servings: 2, difficulty: 'Medium',
  blurb: 'Seared sirloin, blistered tomatoes and fried eggs with crispy rosemary potatoes. A serious breakfast.',
  tags: ['High Protein', 'Weekend', 'Gluten Free'],
  nutrition: { calories: 642, protein: 48, carbs: 34, fat: 34 },
  micros: { fiber: 5, sugar: 5, sodium: 720, potassium: 1420, calcium: 110, iron: 6.4, vitaminC: 44, vitaminA: 220 },
  ingredients: [
    { item: 'Sirloin steak',      qty: 12,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Eggs',               qty: 4,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Baby potatoes',      qty: 12,  unit: 'oz',    aisle: 'Produce' },
    { item: 'Cherry tomatoes',    qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Fresh rosemary',     qty: 2,   unit: 'sprig', aisle: 'Produce' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Butter',             qty: 2,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Take the steak out of the fridge 20 minutes ahead and salt it generously on both sides. Cold steak sears badly.',
    'Boil the halved potatoes 8 minutes, drain, and let the steam dry off for a minute.',
    'Crisp the potatoes in olive oil in a cast iron skillet over medium-high, 8 minutes, tossing occasionally, with the rosemary and smashed garlic. Move to a plate.',
    'Wipe the pan, get it very hot, and sear the steak 3 minutes per side for medium-rare. Add the butter in the last minute and baste. Rest 8 minutes on a board — non-negotiable.',
    'Blister the tomatoes in the same pan for 2 minutes until they burst, then fry the eggs in the beefy butter until the edges are lacy and the yolks are still liquid.',
    'Slice the steak against the grain and serve everything from the skillet with the resting juices poured back over.'
  ]
},
{
  id: 'o-b-2',
  name: 'Chicken Sausage Sweet Potato Hash',
  diet: 'omnivore', meal: 'breakfast', emoji: '🍠',
  time: 30, servings: 3, difficulty: 'Easy',
  blurb: 'One-pan hash of caramelized sweet potato, chicken sausage, peppers and kale topped with runny eggs.',
  tags: ['One Pot', 'Meal Prep', 'High Protein'],
  nutrition: { calories: 496, protein: 32, carbs: 42, fat: 22 },
  micros: { fiber: 7, sugar: 11, sodium: 860, potassium: 1180, calcium: 180, iron: 4.2, vitaminC: 96, vitaminA: 1080 },
  ingredients: [
    { item: 'Chicken sausage',    qty: 12,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Sweet potato',       qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Eggs',               qty: 6,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Red bell pepper',    qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lacinato kale',      qty: 4,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Smoked paprika',     qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Dice the sweet potato small — ½ inch — so it cooks through before it burns.',
    'Brown the sliced sausage in a large skillet over medium-high, 5 minutes, and set aside.',
    'Add the oil and sweet potato to the pan, season with salt and paprika, and cook 12 minutes, stirring only every few minutes so a crust forms.',
    'Add the onion and pepper and cook 5 minutes more, then fold in the sausage and the kale until the kale collapses.',
    'Make six wells, crack in the eggs, cover the pan and cook 4–5 minutes until the whites set.',
    'Crack over black pepper and serve straight from the pan.'
  ]
},
{
  id: 'o-b-3',
  name: 'Turkey Bacon Breakfast Wrap',
  diet: 'omnivore', meal: 'breakfast', emoji: '🌯',
  time: 15, servings: 2, difficulty: 'Easy',
  blurb: 'Fluffy eggs, crispy turkey bacon, cheddar and avocado rolled tight and toasted until the tortilla crackles.',
  tags: ['Quick', 'High Protein', 'Portable'],
  nutrition: { calories: 524, protein: 34, carbs: 36, fat: 27 },
  micros: { fiber: 7, sugar: 3, sodium: 1080, potassium: 720, calcium: 380, iron: 3.4, vitaminC: 12, vitaminA: 260 },
  ingredients: [
    { item: 'Large flour tortillas', qty: 2, unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Eggs',               qty: 5,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Turkey bacon',       qty: 6,   unit: 'slice', aisle: 'Meat' },
    { item: 'Sharp cheddar',      qty: 2,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Avocado',            qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Hot sauce',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Butter',             qty: 1,   unit: 'tbsp',  aisle: 'Dairy & Eggs' }
  ],
  steps: [
    'Cook the turkey bacon in a dry skillet until crisp, about 6 minutes, then drain on paper towel.',
    'Beat the eggs with salt and pepper. Melt the butter over medium-low and scramble slowly, pulling the curds gently, until barely set — they cook again in the wrap.',
    'Lay each tortilla flat: eggs down the middle, then cheese while the eggs are hot so it melts, then bacon, sliced avocado and hot sauce.',
    'Fold the sides in and roll tightly, keeping tension the whole way.',
    'Toast the wraps seam-side down in the dry skillet for 2 minutes a side until golden and sealed. Cut on a diagonal.'
  ]
},
{
  id: 'o-b-4',
  name: 'Beef Chorizo Breakfast Tacos',
  diet: 'omnivore', meal: 'breakfast', emoji: '🌶️',
  time: 20, servings: 3, difficulty: 'Easy',
  blurb: 'Rendered chorizo folded into soft eggs, piled into charred corn tortillas with cotija and salsa verde.',
  tags: ['Quick', 'Bold', 'Weekend'],
  nutrition: { calories: 552, protein: 30, carbs: 34, fat: 32 },
  micros: { fiber: 5, sugar: 3, sodium: 1140, potassium: 640, calcium: 300, iron: 3.8, vitaminC: 16, vitaminA: 190 },
  ingredients: [
    { item: 'Beef chorizo',       qty: 10,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Eggs',               qty: 8,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Corn tortillas',     qty: 9,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Cotija cheese',      qty: 2,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Salsa verde',        qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Fresh cilantro',     qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Lime',               qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'White onion',        qty: 0.5, unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Cook the chorizo in a cold skillet brought up to medium heat, breaking it apart, 6 minutes, until the fat renders and the edges crisp.',
    'Spoon off all but a tablespoon of the rendered fat.',
    'Beat the eggs and pour them straight into the chorizo. Stir slowly over low heat until just set — the residual fat carries the flavor through.',
    'Char the tortillas over an open flame or in a dry pan and stack them in a towel.',
    'Fill with the chorizo eggs, then top with crumbled cotija, diced white onion, cilantro, salsa verde and a squeeze of lime.'
  ]
},

/* ========================== NO RESTRICTIONS — LUNCH ===================== */
{
  id: 'o-l-1',
  name: 'Chipotle Chicken Burrito Bowl',
  diet: 'omnivore', meal: 'lunch', emoji: '🍗',
  time: 35, servings: 4, difficulty: 'Easy',
  blurb: 'Marinated grilled chicken, cilantro-lime rice, black beans, corn salsa and all the fixings. Built for the fridge.',
  tags: ['Meal Prep', 'High Protein', 'Gluten Free'],
  nutrition: { calories: 618, protein: 44, carbs: 62, fat: 21 },
  micros: { fiber: 12, sugar: 6, sodium: 780, potassium: 1240, calcium: 160, iron: 4.4, vitaminC: 48, vitaminA: 210 },
  ingredients: [
    { item: 'Chicken thighs (boneless)', qty: 24, unit: 'oz', aisle: 'Meat' },
    { item: 'Long grain rice',    qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Black beans',        qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Corn kernels',       qty: 1.5, unit: 'cup',   aisle: 'Frozen' },
    { item: 'Chipotle in adobo',  qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',               qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Red onion',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Avocado',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Romaine lettuce',    qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Blend the chipotle, juice of 2 limes, cumin, 2 tbsp oil, salt and 2 garlic cloves into a marinade. Coat the chicken and leave at least 20 minutes (up to overnight).',
    'Cook the rice with a pinch of salt; when done, fold through the juice of 1 lime and a big handful of chopped cilantro while still warm.',
    'Grill or sear the chicken over high heat, 5–6 minutes per side, until charred outside and 175°F inside — thighs want to be cooked past "done" to get tender. Rest 5 minutes, then slice.',
    'Char the corn in a dry hot skillet for 4 minutes until spotted black, then toss with diced red onion, lime juice, cilantro and salt.',
    'Warm the black beans with a little cumin and salt.',
    'Assemble bowls: rice, beans, chicken, corn salsa, shredded romaine and sliced avocado. Keep avocado separate if prepping for the week.'
  ]
},
{
  id: 'o-l-2',
  name: 'Korean Beef Bulgogi Rice Bowl',
  diet: 'omnivore', meal: 'lunch', emoji: '🥩',
  time: 30, servings: 3, difficulty: 'Medium',
  blurb: 'Thin marinated beef caramelized in a screaming-hot pan, with pickled cucumber, gochujang mayo and rice.',
  tags: ['High Protein', 'Bold', 'Weeknight'],
  nutrition: { calories: 654, protein: 42, carbs: 64, fat: 24 },
  micros: { fiber: 4, sugar: 16, sodium: 1180, potassium: 860, calcium: 90, iron: 5.2, vitaminC: 14, vitaminA: 80 },
  ingredients: [
    { item: 'Ribeye or sirloin (thin sliced)', qty: 18, unit: 'oz', aisle: 'Meat' },
    { item: 'Soy sauce',          qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Asian pear',         qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Brown sugar',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil', qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Garlic',             qty: 5,   unit: 'clove', aisle: 'Produce' },
    { item: 'Fresh ginger',       qty: 1,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Gochujang',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Mayonnaise',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Rice vinegar',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Short grain rice',   qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Scallion',           qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Sesame seeds',       qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Freeze the beef 20 minutes, then slice it as thinly as you possibly can against the grain (or buy it pre-sliced for hot pot).',
    'Blend the grated pear, soy sauce, brown sugar, sesame oil, garlic and ginger. Marinate the beef 20 minutes — no longer, or the pear enzymes turn the texture mealy.',
    'Cook the rice. Meanwhile, thinly slice the cucumber and toss with the rice vinegar, a pinch of sugar and salt.',
    'Stir the gochujang into the mayonnaise.',
    'Get a skillet or grill pan as hot as it goes. Cook the beef in batches in a single layer, 90 seconds a side, letting the marinade sugars char. Crowding the pan steams the meat — resist it.',
    'Pile the beef over rice with the pickled cucumber, drizzle with gochujang mayo, and top with scallions and sesame seeds.'
  ]
},
{
  id: 'o-l-3',
  name: 'Turkey Pesto Club Wrap',
  diet: 'omnivore', meal: 'lunch', emoji: '🥪',
  time: 12, servings: 2, difficulty: 'Easy',
  blurb: 'Roast turkey, basil pesto, provolone, tomato and greens in a tight wrap. Desk lunch that holds together.',
  tags: ['Quick', 'No Cook', 'Portable'],
  nutrition: { calories: 486, protein: 36, carbs: 38, fat: 21 },
  micros: { fiber: 5, sugar: 5, sodium: 1220, potassium: 640, calcium: 340, iron: 3.0, vitaminC: 20, vitaminA: 300 },
  ingredients: [
    { item: 'Large flour tortillas', qty: 2, unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Sliced roast turkey', qty: 10, unit: 'oz',    aisle: 'Meat' },
    { item: 'Basil pesto',        qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Provolone cheese',   qty: 2,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Roma tomato',        qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Baby spinach',       qty: 2,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Red onion',          qty: 0.25,unit: 'whole', aisle: 'Produce' },
    { item: 'Greek yogurt (2%)',  qty: 2,   unit: 'tbsp',  aisle: 'Dairy & Eggs' }
  ],
  steps: [
    'Mix the pesto with the Greek yogurt to make a spreadable, less oily sauce that will not soak through the tortilla.',
    'Warm the tortillas for 15 seconds so they fold without cracking.',
    'Spread the pesto sauce over the lower half, leaving a clean border at the edges.',
    'Layer cheese first (it acts as a moisture barrier), then turkey, tomato, onion and spinach.',
    'Fold the sides in and roll tight, then wrap in parchment and slice through the middle on a diagonal.'
  ]
},
{
  id: 'o-l-4',
  name: 'Chicken Shawarma Salad Bowl',
  diet: 'omnivore', meal: 'lunch', emoji: '🥙',
  time: 35, servings: 4, difficulty: 'Medium',
  blurb: 'Spice-crusted chicken over chopped salad with garlic toum-style yogurt sauce and warm pita.',
  tags: ['High Protein', 'Meal Prep', 'Mediterranean'],
  nutrition: { calories: 574, protein: 46, carbs: 40, fat: 24 },
  micros: { fiber: 7, sugar: 8, sodium: 820, potassium: 1180, calcium: 240, iron: 4.6, vitaminC: 62, vitaminA: 420 },
  ingredients: [
    { item: 'Chicken thighs (boneless)', qty: 26, unit: 'oz', aisle: 'Meat' },
    { item: 'Greek yogurt (2%)',  qty: 1,   unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Garlic',             qty: 6,   unit: 'clove', aisle: 'Produce' },
    { item: 'Lemon',              qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground coriander',   qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Smoked paprika',     qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground turmeric',    qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Cucumber',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Roma tomato',        qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Pita bread',         qty: 4,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Combine the cumin, coriander, paprika, turmeric, 2 tbsp oil, the juice of 1 lemon, 3 grated garlic cloves and 1½ tsp salt. Rub into the chicken thighs and marinate 30 minutes minimum.',
    'Heat the oven to 425°F (220°C). Spread the thighs flat on a sheet pan and roast 25 minutes, then broil 3 minutes for charred edges. Rest, then slice into strips.',
    'For the sauce, whisk the yogurt with the remaining grated garlic, the juice of 1 lemon, a pinch of salt and 1 tbsp oil.',
    'Chop the cucumber, tomato and red onion small and toss with parsley, the last lemon and salt.',
    'Warm the pita directly on the oven rack for 2 minutes.',
    'Build bowls with the chopped salad, sliced chicken, a heavy spoonful of garlic yogurt and torn warm pita.'
  ]
},

/* ========================== NO RESTRICTIONS — DINNER ==================== */
{
  id: 'o-d-1',
  name: 'Herb Roasted Chicken with Root Vegetables',
  diet: 'omnivore', meal: 'dinner', emoji: '🍖',
  time: 55, servings: 4, difficulty: 'Easy',
  blurb: 'Crisp-skinned bone-in thighs roasted over carrots, parsnips and potatoes that soak up all the fat.',
  tags: ['One Pot', 'Comfort', 'Gluten Free'],
  nutrition: { calories: 628, protein: 42, carbs: 44, fat: 30 },
  micros: { fiber: 8, sugar: 12, sodium: 680, potassium: 1520, calcium: 110, iron: 3.6, vitaminC: 46, vitaminA: 980 },
  ingredients: [
    { item: 'Chicken thighs (bone-in)', qty: 8, unit: 'whole', aisle: 'Meat' },
    { item: 'Baby potatoes',      qty: 1.5, unit: 'lb',    aisle: 'Produce' },
    { item: 'Carrot',             qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Parsnip',            qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Fresh rosemary',     qty: 3,   unit: 'sprig', aisle: 'Produce' },
    { item: 'Fresh thyme',        qty: 6,   unit: 'sprig', aisle: 'Produce' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Salt the chicken skin at least 40 minutes ahead (overnight in the fridge, uncovered, is better) and pat it bone dry before it goes in the oven. Dry skin is crisp skin.',
    'Heat the oven to 425°F (220°C). Cut the potatoes, carrots and parsnips into similar-sized chunks and toss on a large sheet pan with the onion wedges, halved garlic head, oil, salt and half the herbs.',
    'Nestle the chicken on top, skin-side up, so the fat renders down over the vegetables. Do not oil the skin.',
    'Roast 40–45 minutes, until the skin is deep brown and the thighs read 175°F at the bone.',
    'If the vegetables need more color, move the chicken to a plate to rest and return the pan to the oven for 8 minutes.',
    'Squeeze the lemon over everything, scatter the remaining herbs, and squeeze the softened garlic cloves out of their skins into the pan juices.'
  ]
},
{
  id: 'o-d-2',
  name: 'Lean Beef & Broccoli Stir-Fry',
  diet: 'omnivore', meal: 'dinner', emoji: '🥦',
  time: 25, servings: 3, difficulty: 'Medium',
  blurb: 'Velveted flank steak and broccoli in a glossy ginger-garlic sauce. Faster and better than takeout.',
  tags: ['Quick', 'High Protein', 'Weeknight'],
  nutrition: { calories: 546, protein: 44, carbs: 52, fat: 17 },
  micros: { fiber: 6, sugar: 10, sodium: 960, potassium: 1180, calcium: 120, iron: 5.6, vitaminC: 132, vitaminA: 160 },
  ingredients: [
    { item: 'Flank steak',        qty: 18,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Broccoli',           qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Cornstarch',         qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 0.25,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Oyster sauce',       qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Beef stock',         qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Fresh ginger',       qty: 2,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Neutral oil',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Jasmine rice',       qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Scallion',           qty: 3,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Slice the flank steak thinly against the grain. Toss with 1 tbsp cornstarch, 1 tbsp soy sauce and 1 tbsp water and leave 15 minutes — this "velveting" step is why restaurant beef is tender.',
    'Start the rice. Whisk the remaining soy sauce, oyster sauce, beef stock, remaining cornstarch and sesame oil into a sauce.',
    'Blanch the broccoli florets 90 seconds in boiling water, then drain hard.',
    'Heat the neutral oil in a wok or wide skillet until it just smokes. Sear the beef in two batches, 90 seconds each, and remove.',
    'Add the minced garlic and ginger, stir 20 seconds, then add the broccoli.',
    'Pour in the sauce and let it bubble and thicken, about 1 minute. Return the beef, toss to coat, and serve over rice with scallions.'
  ]
},
{
  id: 'o-d-3',
  name: 'Turkey Meatballs in Marinara',
  diet: 'omnivore', meal: 'dinner', emoji: '🍅',
  time: 45, servings: 4, difficulty: 'Medium',
  blurb: 'Light, tender turkey meatballs simmered in a garlicky marinara. Ricotta in the mix keeps them from drying out.',
  tags: ['Comfort', 'Freezer Friendly', 'High Protein'],
  nutrition: { calories: 518, protein: 42, carbs: 34, fat: 24 },
  micros: { fiber: 6, sugar: 14, sodium: 880, potassium: 1240, calcium: 320, iron: 4.0, vitaminC: 30, vitaminA: 220 },
  ingredients: [
    { item: 'Ground turkey (93%)',qty: 24,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Ricotta cheese',     qty: 0.5, unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Panko breadcrumbs',  qty: 0.75,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Eggs',               qty: 1,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Parmesan cheese',    qty: 2,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Crushed tomatoes',   qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Garlic',             qty: 6,   unit: 'clove', aisle: 'Produce' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh basil',        qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Dried oregano',      qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Zucchini',           qty: 3,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Mix the turkey, ricotta, panko, egg, grated Parmesan, 2 grated garlic cloves, oregano, 1½ tsp salt and plenty of pepper. Combine with your fingertips only until it comes together — overworking makes them bouncy.',
    'Wet your hands and roll into 16 meatballs. Chill them 10 minutes if you have time; they hold shape better.',
    'Brown them in olive oil in a wide pan over medium-high, turning, about 6 minutes. They will not be cooked through — that happens in the sauce.',
    'Remove the meatballs. Soften the diced onion in the same pan 6 minutes, add the remaining sliced garlic for 1 minute, then add the crushed tomatoes and ½ cup water.',
    'Return the meatballs, cover, and simmer gently 20 minutes. Do not boil hard or they toughen.',
    'Spiralize or peel the zucchini into noodles and sauté 2 minutes in a separate pan (draining any water) so they stay firm.',
    'Serve the meatballs and sauce over the zucchini with torn basil and more Parmesan.'
  ]
},
{
  id: 'o-d-4',
  name: 'Pork Tenderloin with Cider Glaze',
  diet: 'omnivore', meal: 'dinner', emoji: '🍎',
  time: 40, servings: 4, difficulty: 'Medium',
  blurb: 'Seared and roasted tenderloin sliced over an apple cider pan glaze, with mustard-roasted brussels sprouts.',
  tags: ['Elegant', 'Gluten Free', 'Sunday Dinner'],
  nutrition: { calories: 512, protein: 46, carbs: 32, fat: 22 },
  micros: { fiber: 7, sugar: 18, sodium: 640, potassium: 1420, calcium: 100, iron: 3.4, vitaminC: 128, vitaminA: 90 },
  ingredients: [
    { item: 'Pork tenderloin',    qty: 2,   unit: 'lb',    aisle: 'Meat' },
    { item: 'Brussels sprouts',   qty: 1.5, unit: 'lb',    aisle: 'Produce' },
    { item: 'Apple cider',        qty: 1.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Dijon mustard',      qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Butter',            qty: 2,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Shallot',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh thyme',        qty: 4,   unit: 'sprig', aisle: 'Produce' },
    { item: 'Apple cider vinegar',qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Honey',              qty: 1,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Heat the oven to 425°F (220°C). Trim the silverskin from the tenderloin — it will not render and makes the meat curl. Salt generously.',
    'Halve the brussels sprouts and toss with 2 tbsp oil, 1 tbsp Dijon and salt. Spread cut-side down on a sheet pan.',
    'Sear the pork in an ovenproof skillet in the remaining oil over high heat, 2 minutes per side, until browned all over.',
    'Put both the skillet and the sprouts pan in the oven. Roast the pork 14–18 minutes to 145°F internal, and the sprouts 22 minutes until the cut faces are dark and crisp.',
    'Rest the pork on a board, tented, for 10 minutes.',
    'On the stove, soften the sliced shallot in the pork skillet, then add the cider, vinegar, honey, remaining Dijon and thyme. Reduce over high heat to a syrupy glaze, about 6 minutes, then swirl in the cold butter off the heat.',
    'Slice the pork thickly, pour any board juices into the glaze, and spoon it over. Serve with the sprouts.'
  ]
},

/* ══════════════════════════════════════════════════════════════════════
   SECOND COLLECTION — 36 more, same 4-per-meal-per-diet balance
   ══════════════════════════════════════════════════════════════════════ */

/* ============================ VEGAN — BREAKFAST ========================== */
{
  id: 'v-b-5',
  name: 'Savory Miso Steel-Cut Oats',
  diet: 'vegan', meal: 'breakfast', emoji: '🍚',
  time: 30, servings: 2, difficulty: 'Easy',
  blurb: 'Oats treated like risotto — miso, sesame and scallion instead of sugar. Once you eat oats savory you stop going back.',
  tags: ['Savory', 'High Fiber', 'Comfort'],
  nutrition: { calories: 374, protein: 14, carbs: 52, fat: 12 },
  micros: { fiber: 9, sugar: 4, sodium: 720, potassium: 480, calcium: 80, iron: 3.4, vitaminC: 8, vitaminA: 120 },
  ingredients: [
    { item: 'Steel-cut oats',     qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'White miso paste',   qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Scallion',           qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Shiitake mushrooms', qty: 6,   unit: 'oz',    aisle: 'Produce' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Sesame seeds',       qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Fresh ginger',       qty: 1,   unit: 'inch',  aisle: 'Produce' }
  ],
  steps: [
    'Toast the oats in a dry saucepan over medium heat for 3 minutes, until they smell like popcorn. This is the step most people skip and it is the whole difference.',
    'Add 3 cups water and the grated ginger. Simmer, stirring now and then, 20–25 minutes until creamy but still with some chew.',
    'Meanwhile, slice the shiitakes and sear them in the sesame oil over high heat for 6 minutes without crowding, until the edges are crisp. Splash in the soy sauce at the end.',
    'Whisk the miso with a ladleful of the hot oat liquid until smooth, then stir it back into the pot off the heat — boiling miso kills its flavour.',
    'Top each bowl with the mushrooms, sliced scallions and sesame seeds.'
  ]
},
{
  id: 'v-b-6',
  name: 'Almond Butter Baked Oatmeal',
  diet: 'vegan', meal: 'breakfast', emoji: '🍞',
  time: 45, servings: 6, difficulty: 'Easy',
  blurb: 'Bake once on Sunday, eat all week. Cuts into squares and reheats without turning to glue.',
  tags: ['Meal Prep', 'Freezer Friendly', 'High Fiber'],
  nutrition: { calories: 390, protein: 13, carbs: 48, fat: 16 },
  micros: { fiber: 8, sugar: 16, sodium: 190, potassium: 520, calcium: 240, iron: 3.0, vitaminC: 6, vitaminA: 40 },
  ingredients: [
    { item: 'Rolled oats',            qty: 3,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Almond butter',          qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Unsweetened almond milk',qty: 2.5, unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Maple syrup',            qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Ground flaxseed',        qty: 3,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Banana',                 qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Ground cinnamon',        qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Baking powder',          qty: 1.5, unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Sliced almonds',         qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Heat the oven to 350°F (175°C) and oil a 9×13 dish. Whisk the flaxseed with 6 tbsp water and leave 10 minutes to gel — this is your egg.',
    'Mash the bananas, then whisk in the almond butter, almond milk, maple syrup and the flax gel until smooth.',
    'Fold in the oats, cinnamon, baking powder and a big pinch of salt. The mixture will look far too wet; it is not.',
    'Pour into the dish, scatter the almonds over, and bake 38–42 minutes until set in the middle and browned at the edges.',
    'Cool at least 15 minutes before cutting — hot from the oven it will not hold a square. Keeps 5 days refrigerated, 3 months frozen.'
  ]
},
{
  id: 'v-b-7',
  name: 'Vanilla Chia Pudding with Berry Compote',
  diet: 'vegan', meal: 'breakfast', emoji: '🫐',
  time: 12, servings: 3, difficulty: 'Easy',
  blurb: 'Set overnight, topped with a two-minute berry compote that tastes like far more effort than it is.',
  tags: ['No Cook', 'Meal Prep', 'Gluten Free'],
  nutrition: { calories: 328, protein: 12, carbs: 38, fat: 14 },
  micros: { fiber: 14, sugar: 20, sodium: 110, potassium: 440, calcium: 420, iron: 3.8, vitaminC: 32, vitaminA: 30 },
  ingredients: [
    { item: 'Chia seeds',             qty: 0.66,unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Unsweetened soy milk',   qty: 2.5, unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Maple syrup',            qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Vanilla extract',        qty: 2,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Mixed berries',          qty: 2,   unit: 'cup',   aisle: 'Frozen' },
    { item: 'Lemon',                  qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Pistachios',             qty: 0.25,unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Whisk the soy milk, 2 tbsp maple syrup, vanilla and a pinch of salt, then whisk in the chia seeds.',
    'Wait 10 minutes and whisk again — hard. That second whisk breaks up the clumps that otherwise set into lumps overnight.',
    'Refrigerate at least 4 hours, ideally overnight.',
    'For the compote, simmer the berries with the remaining maple syrup and a squeeze of lemon for 6 minutes, crushing lightly, until syrupy. Cool.',
    'Layer the pudding with compote and finish with chopped pistachios.'
  ]
},
{
  id: 'v-b-8',
  name: 'Banana Walnut Pancakes',
  diet: 'vegan', meal: 'breakfast', emoji: '🥞',
  time: 25, servings: 3, difficulty: 'Medium',
  blurb: 'Fluffy vegan pancakes that rise properly, thanks to a quick buttermilk made with vinegar.',
  tags: ['Weekend', 'Crowd Pleaser'],
  nutrition: { calories: 412, protein: 11, carbs: 58, fat: 15 },
  micros: { fiber: 6, sugar: 18, sodium: 480, potassium: 520, calcium: 260, iron: 2.8, vitaminC: 8, vitaminA: 30 },
  ingredients: [
    { item: 'All-purpose flour',      qty: 2,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Unsweetened soy milk',   qty: 1.75,unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Apple cider vinegar',    qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Banana',                 qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Baking powder',          qty: 2,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Baking soda',            qty: 0.5, unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Maple syrup',            qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Walnuts',                qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Neutral oil',            qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Stir the vinegar into the soy milk and leave 5 minutes to curdle — this is vegan buttermilk, and it is what makes them rise.',
    'Whisk the flour, baking powder, baking soda and ½ tsp salt in a bowl.',
    'Mash one banana into the soy milk with 2 tbsp oil and the maple syrup, then pour into the dry mix. Stir until only just combined — lumps are correct, overmixing gives you rubber.',
    'Rest the batter 10 minutes while the pan heats over medium-low.',
    'Cook ¼-cup pancakes with a little oil, 2–3 minutes, until bubbles appear across the surface and the edges look dry, then flip for 90 seconds.',
    'Serve stacked with the second banana sliced over, chopped walnuts and more maple syrup.'
  ]
},

/* ============================== VEGAN — LUNCH =========================== */
{
  id: 'v-l-5',
  name: 'Curried Chickpea Salad Sandwich',
  diet: 'vegan', meal: 'lunch', emoji: '🥪',
  time: 15, servings: 3, difficulty: 'Easy',
  blurb: 'Smashed chickpeas with curry powder, celery and raisins. The lunchbox sandwich that keeps its texture until noon.',
  tags: ['No Cook', 'Meal Prep', 'Portable'],
  nutrition: { calories: 430, protein: 17, carbs: 54, fat: 16 },
  micros: { fiber: 13, sugar: 12, sodium: 620, potassium: 640, calcium: 140, iron: 4.2, vitaminC: 14, vitaminA: 180 },
  ingredients: [
    { item: 'Chickpeas',          qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Vegan mayonnaise',   qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Curry powder',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Celery',             qty: 3,   unit: 'stalk', aisle: 'Produce' },
    { item: 'Red onion',          qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Golden raisins',     qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Whole grain bread',  qty: 6,   unit: 'slice', aisle: 'Grains & Bread' },
    { item: 'Butter lettuce',     qty: 0.5, unit: 'head',  aisle: 'Produce' }
  ],
  steps: [
    'Drain and rinse the chickpeas, then dry them on a towel. Mash with a fork or potato masher until about two-thirds are broken — leave the rest whole for texture.',
    'Fold in the mayo, curry powder, finely diced celery and onion, raisins, lemon juice, salt and plenty of pepper.',
    'Taste and adjust: it usually wants more lemon and more salt than you expect.',
    'Chill 20 minutes if you have time — the curry powder needs it to stop tasting raw.',
    'Pile onto bread with lettuce leaves underneath as a moisture barrier.'
  ]
},
{
  id: 'v-l-6',
  name: 'Falafel Bowl with Herby Tahini',
  diet: 'vegan', meal: 'lunch', emoji: '🧆',
  time: 40, servings: 4, difficulty: 'Hard',
  blurb: 'Baked falafel from dried chickpeas — the only way they hold together — over salad with a green tahini sauce.',
  tags: ['High Protein', 'Impressive', 'High Fiber'],
  nutrition: { calories: 518, protein: 19, carbs: 56, fat: 24 },
  micros: { fiber: 16, sugar: 8, sodium: 560, potassium: 880, calcium: 220, iron: 6.0, vitaminC: 48, vitaminA: 420 },
  ingredients: [
    { item: 'Dried chickpeas',    qty: 1.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 5,   unit: 'clove', aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground coriander',   qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Baking powder',      qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Tahini',             qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cherry tomatoes',    qty: 2,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Pita bread',         qty: 4,   unit: 'whole', aisle: 'Grains & Bread' }
  ],
  steps: [
    'Soak the dried chickpeas in plenty of cold water for at least 12 hours. Do not use canned and do not cook them — cooked chickpeas turn to mush and the falafel will fall apart. This is the one rule.',
    'Drain and dry the soaked chickpeas thoroughly. Pulse in a food processor with the onion, garlic, half the herbs, cumin, coriander and 1½ tsp salt until it looks like coarse wet sand that holds when squeezed.',
    'Stir in the baking powder and chill the mixture 30 minutes.',
    'Heat the oven to 425°F (220°C). Shape into 16 balls, flatten slightly, and set on an oiled tray. Brush the tops with oil.',
    'Bake 25 minutes, flipping at 15, until deeply golden and crisp.',
    'Blend the tahini with the remaining herbs, juice of 2 lemons, 1 garlic clove, salt and 5–6 tbsp cold water until bright green and pourable.',
    'Build bowls with chopped cucumber and tomato, warm pita, falafel and a heavy pour of green tahini.'
  ]
},
{
  id: 'v-l-7',
  name: 'Lemongrass Tofu Banh Mi',
  diet: 'vegan', meal: 'lunch', emoji: '🥖',
  time: 35, servings: 3, difficulty: 'Medium',
  blurb: 'Crisp baguette, marinated tofu, quick pickled carrot and daikon, cilantro and chili. Every texture at once.',
  tags: ['Portable', 'Bold', 'High Protein'],
  nutrition: { calories: 460, protein: 21, carbs: 62, fat: 14 },
  micros: { fiber: 7, sugar: 14, sodium: 880, potassium: 620, calcium: 320, iron: 4.4, vitaminC: 26, vitaminA: 640 },
  ingredients: [
    { item: 'Extra firm tofu',    qty: 14,  unit: 'oz',    aisle: 'Dairy Alternatives' },
    { item: 'Lemongrass',         qty: 2,   unit: 'stalk', aisle: 'Produce' },
    { item: 'Soy sauce',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Maple syrup',        qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Carrot',             qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Daikon radish',      qty: 6,   unit: 'oz',    aisle: 'Produce' },
    { item: 'Rice vinegar',       qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Sugar',              qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Baguette',           qty: 1,   unit: 'loaf',  aisle: 'Grains & Bread' },
    { item: 'Vegan mayonnaise',   qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Jalapeño',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Neutral oil',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Julienne the carrot and daikon and pack into a jar. Warm the rice vinegar with the sugar, 1 tsp salt and ½ cup water until dissolved, pour over, and leave at least 30 minutes.',
    'Press the tofu 15 minutes, then slice into ½-inch planks.',
    'Bash the lemongrass stalks and mince the tender inner cores finely. Mix with the soy sauce, maple syrup and 1 tbsp oil, and marinate the tofu 15 minutes.',
    'Sear the tofu in the remaining oil over medium-high, 4 minutes a side, until lacquered and browned.',
    'Split the baguette, pull out some of the soft interior so the fillings fit, and toast it cut-side down.',
    'Spread with mayo, then layer tofu, drained pickles, cucumber ribbons, cilantro sprigs and sliced jalapeño. Press the sandwich closed firmly before cutting.'
  ]
},
{
  id: 'v-l-8',
  name: 'Farro & Roasted Squash Salad',
  diet: 'vegan', meal: 'lunch', emoji: '🎃',
  time: 45, servings: 4, difficulty: 'Easy',
  blurb: 'Chewy farro, caramelized squash, pomegranate and sage in a maple-mustard dressing. Holds up for days.',
  tags: ['Meal Prep', 'High Fiber', 'Autumn'],
  nutrition: { calories: 472, protein: 13, carbs: 64, fat: 18 },
  micros: { fiber: 11, sugar: 14, sodium: 340, potassium: 940, calcium: 160, iron: 3.6, vitaminC: 40, vitaminA: 1120 },
  ingredients: [
    { item: 'Farro',              qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Butternut squash',   qty: 2,   unit: 'lb',    aisle: 'Produce' },
    { item: 'Pomegranate seeds',  qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Fresh sage',         qty: 10,  unit: 'whole', aisle: 'Produce' },
    { item: 'Pumpkin seeds',      qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Dijon mustard',      qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Maple syrup',        qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Apple cider vinegar',qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 5,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Arugula',            qty: 4,   unit: 'cup',   aisle: 'Produce' }
  ],
  steps: [
    'Heat the oven to 425°F (220°C). Toss the peeled, cubed squash with 2 tbsp oil, salt and pepper and spread on a sheet pan in a single layer — crowd it and it steams.',
    'Roast 30 minutes, turning once, until the edges are deeply browned.',
    'Simmer the farro in salted water 25 minutes until chewy-tender, then drain and spread out to cool.',
    'Fry the sage leaves in 1 tbsp oil for 30 seconds until they stop sizzling and turn translucent-crisp. Drain on paper and salt.',
    'Whisk the Dijon, maple syrup, vinegar and remaining oil with salt and pepper.',
    'Toss the farro and squash with most of the dressing while the squash is still warm so it drinks it in. Fold in arugula, pomegranate and pumpkin seeds at the last moment, and crumble the sage over.'
  ]
},

/* ============================= VEGAN — DINNER =========================== */
{
  id: 'v-d-5',
  name: 'Chana Masala',
  diet: 'vegan', meal: 'dinner', emoji: '🍛',
  time: 40, servings: 4, difficulty: 'Medium',
  blurb: 'Chickpeas in a dark, sour, deeply spiced tomato gravy. Amchur and a late squeeze of lemon do the heavy lifting.',
  tags: ['One Pot', 'Freezer Friendly', 'High Fiber'],
  nutrition: { calories: 448, protein: 18, carbs: 62, fat: 14 },
  micros: { fiber: 15, sugar: 10, sodium: 640, potassium: 900, calcium: 160, iron: 6.2, vitaminC: 30, vitaminA: 260 },
  ingredients: [
    { item: 'Chickpeas',          qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Yellow onion',       qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Garlic',             qty: 5,   unit: 'clove', aisle: 'Produce' },
    { item: 'Fresh ginger',       qty: 2,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground coriander',   qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Garam masala',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Amchur (dried mango powder)', qty: 1, unit: 'tsp', aisle: 'Spices & Herbs' },
    { item: 'Ground turmeric',    qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Neutral oil',        qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Basmati rice',       qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' }
  ],
  steps: [
    'Cook the finely diced onion in the oil over medium heat for a full 15 minutes, until genuinely browned rather than merely soft. Everything else depends on this.',
    'Add the grated garlic and ginger and cook 2 minutes.',
    'Add the cumin, coriander, turmeric and half the garam masala and fry 45 seconds until fragrant.',
    'Stir in the crushed tomatoes and cook hard for 8 minutes, until the mixture darkens and oil starts to separate at the edges.',
    'Add the drained chickpeas and 1 cup water. Simmer 15 minutes, mashing a handful of chickpeas against the pan to thicken the gravy.',
    'Cook the rice alongside: rinse, simmer covered with 2¼ cups water 12 minutes, rest 5.',
    'Finish off the heat with the amchur, remaining garam masala, salt, a big squeeze of lemon and the cilantro. Taste — it should be noticeably tangy.'
  ]
},
{
  id: 'v-d-6',
  name: 'Vegan Pad Thai',
  diet: 'vegan', meal: 'dinner', emoji: '🥡',
  time: 30, servings: 3, difficulty: 'Hard',
  blurb: 'Tamarind, palm sugar and soy in the proper ratio, with crisp tofu and a mountain of bean sprouts and peanuts.',
  tags: ['Bold', 'High Protein', 'Weeknight'],
  nutrition: { calories: 524, protein: 22, carbs: 68, fat: 18 },
  micros: { fiber: 6, sugar: 16, sodium: 980, potassium: 620, calcium: 380, iron: 4.6, vitaminC: 20, vitaminA: 120 },
  ingredients: [
    { item: 'Flat rice noodles',  qty: 8,   unit: 'oz',    aisle: 'Grains & Bread' },
    { item: 'Extra firm tofu',    qty: 12,  unit: 'oz',    aisle: 'Dairy Alternatives' },
    { item: 'Tamarind paste',     qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Palm sugar',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Bean sprouts',       qty: 2,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Garlic chives',      qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Roasted peanuts',    qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Lime',               qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Neutral oil',        qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Red pepper flakes',  qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Soak the rice noodles in warm (not boiling) water for 25 minutes until pliable but still firm. They finish cooking in the pan; boiled noodles turn to paste.',
    'Whisk the tamarind, palm sugar, soy sauce and 3 tbsp water into a sauce, warming briefly if the sugar will not dissolve. It should taste sour first, then sweet, then salty.',
    'Cube and dry the tofu, then fry in 2 tbsp oil over high heat until crisp on several sides, 8 minutes. Remove.',
    'Prep everything else and put it within arm\'s reach — from here it is 3 minutes of continuous action.',
    'Get the pan very hot with the last oil. Add the garlic for 10 seconds, then the drained noodles and the sauce. Toss constantly for 2 minutes until the noodles absorb the sauce and turn glossy brown.',
    'Add the tofu, most of the sprouts, the chives cut into batons, and half the peanuts. Toss 30 seconds more — the sprouts should stay raw-crisp.',
    'Serve with the remaining sprouts and peanuts, chili flakes and lime wedges.'
  ]
},
{
  id: 'v-d-7',
  name: 'Smoky Three-Bean Chili',
  diet: 'vegan', meal: 'dinner', emoji: '🌶️',
  time: 50, servings: 6, difficulty: 'Easy',
  blurb: 'Chipotle and cocoa give it depth you would swear came from meat. Better reheated on day three.',
  tags: ['One Pot', 'Freezer Friendly', 'Crowd Pleaser'],
  nutrition: { calories: 426, protein: 21, carbs: 58, fat: 12 },
  micros: { fiber: 19, sugar: 12, sodium: 720, potassium: 1240, calcium: 180, iron: 6.4, vitaminC: 62, vitaminA: 680 },
  ingredients: [
    { item: 'Black beans',        qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Kidney beans',       qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Pinto beans',        qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Chipotle in adobo',  qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Yellow onion',       qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red bell pepper',    qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 5,   unit: 'clove', aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 1,   unit: 'tbsp',  aisle: 'Spices & Herbs' },
    { item: 'Smoked paprika',     qty: 1,   unit: 'tbsp',  aisle: 'Spices & Herbs' },
    { item: 'Cocoa powder',       qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Vegetable stock',    qty: 2,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',               qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Avocado',            qty: 2,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Cook the diced onion and pepper in the oil over medium-high for 10 minutes, letting them catch and brown at the edges rather than stirring constantly.',
    'Add the garlic, cumin, smoked paprika and cocoa and toast 1 minute — the cocoa is not for sweetness, it is for the dark bitter backbone.',
    'Stir in the chipotle and crushed tomatoes and cook 5 minutes until darkened.',
    'Add all three cans of drained beans and the stock. Bring to a simmer, then drop the heat and cook uncovered 30 minutes, stirring occasionally.',
    'Mash some of the beans against the side of the pot to thicken. Season with salt and the juice of a lime.',
    'Serve with sliced avocado and lime wedges. Genuinely improves for 3 days in the fridge.'
  ]
},
{
  id: 'v-d-8',
  name: 'Miso Roasted Eggplant Donburi',
  diet: 'vegan', meal: 'dinner', emoji: '🍆',
  time: 35, servings: 3, difficulty: 'Easy',
  blurb: 'Eggplant roasted until collapsing, glazed with sweet miso, over rice with quick-pickled cucumber.',
  tags: ['Weeknight', 'Comfort', 'High Fiber'],
  nutrition: { calories: 490, protein: 16, carbs: 70, fat: 16 },
  micros: { fiber: 10, sugar: 16, sodium: 900, potassium: 720, calcium: 140, iron: 3.4, vitaminC: 16, vitaminA: 60 },
  ingredients: [
    { item: 'Eggplant',           qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'White miso paste',   qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Mirin',              qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Maple syrup',        qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Short grain rice',   qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Rice vinegar',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Scallion',           qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Sesame seeds',       qty: 2,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Neutral oil',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Shelled edamame',    qty: 1,   unit: 'cup',   aisle: 'Frozen' }
  ],
  steps: [
    'Heat the oven to 450°F (230°C). Halve the eggplants lengthwise and score the cut faces in a deep diamond pattern without cutting through the skin.',
    'Brush generously with neutral oil — eggplant drinks it — and roast cut-side down 20 minutes until the flesh collapses.',
    'Whisk the miso, mirin, maple syrup and sesame oil. Flip the eggplants, spread the glaze thickly over the scored faces, and broil 4–5 minutes until blistered and caramelized. Watch it; miso burns fast.',
    'Cook the rice: rinse well, then simmer covered with 2 cups water 12 minutes and rest 10 off the heat.',
    'Slice the cucumber thin and toss with the rice vinegar and a pinch of salt. Blanch the edamame 2 minutes.',
    'Serve the eggplant over rice with the pickled cucumber, edamame, scallions and sesame seeds.'
  ]
},

/* ========================= PESCATARIAN — BREAKFAST ======================
   Note: "pescatarian" here means vegan + seafood — no dairy, no eggs.
   ====================================================================== */
{
  id: 'p-b-5',
  name: 'Smoked Mackerel & Avocado Rye Toast',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🐟',
  time: 10, servings: 2, difficulty: 'Easy',
  blurb: 'Oily, peppery mackerel flaked over smashed avocado on dark rye, with pickled onion to cut the richness.',
  tags: ['Quick', 'Omega-3', 'High Protein'],
  nutrition: { calories: 424, protein: 24, carbs: 32, fat: 22 },
  micros: { fiber: 9, sugar: 4, sodium: 640, potassium: 820, calcium: 70, iron: 3.0, vitaminC: 16, vitaminA: 70 },
  ingredients: [
    { item: 'Smoked mackerel fillets', qty: 6, unit: 'oz',    aisle: 'Seafood' },
    { item: 'Dark rye bread',      qty: 4,   unit: 'slice', aisle: 'Grains & Bread' },
    { item: 'Avocado',             qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',           qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Apple cider vinegar', qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lemon',               qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh dill',          qty: 3,   unit: 'tbsp',  aisle: 'Produce' },
    { item: 'Red pepper flakes',   qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Slice the onion paper-thin and cover with the vinegar and a pinch each of salt and sugar. Leave while you do everything else.',
    'Toast the rye hard — it should snap, not bend.',
    'Smash the avocado onto the hot toast with lemon juice, salt and pepper, leaving it chunky.',
    'Peel the skin off the mackerel and flake the flesh into large pieces, checking for pin bones as you go.',
    'Pile the mackerel over the avocado, then top with drained pickled onion, dill and chili flakes.'
  ]
},
{
  id: 'p-b-6',
  name: 'Ginger Salmon Congee',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🍲',
  time: 55, servings: 4, difficulty: 'Easy',
  blurb: 'Rice simmered to a silky porridge, with salmon poached in the residual heat at the very end.',
  tags: ['Comfort', 'One Pot', 'Omega-3'],
  nutrition: { calories: 406, protein: 28, carbs: 46, fat: 12 },
  micros: { fiber: 2, sugar: 3, sodium: 780, potassium: 720, calcium: 50, iron: 2.2, vitaminC: 8, vitaminA: 60 },
  ingredients: [
    { item: 'Short grain rice',   qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Salmon fillet',      qty: 16,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Fresh ginger',       qty: 3,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Vegetable stock',    qty: 8,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Scallion',           qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Soy sauce',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh cilantro',     qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'White pepper',       qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Rinse the rice until the water runs clear, then combine with the stock and half the ginger, sliced into coins.',
    'Bring to a boil, then drop to the barest simmer and cook 45 minutes, stirring every 10 minutes or so, until the grains have burst and the whole thing is thick and silky. Add water if it gets too stiff.',
    'Slice the salmon into ½-inch pieces and season with salt.',
    'Kill the heat, stir the salmon into the hot congee, cover, and leave 5 minutes — the residual heat cooks it through without turning it chalky.',
    'Season with soy sauce, white pepper and sesame oil. Top with the remaining ginger cut into fine matchsticks, scallions and cilantro.'
  ]
},
{
  id: 'p-b-7',
  name: 'Tuna & Scallion Onigiri',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🍙',
  time: 30, servings: 3, difficulty: 'Medium',
  blurb: 'Japanese rice triangles with a spicy tuna centre. Made with vegan mayo, wrapped in nori, eaten with one hand.',
  tags: ['Portable', 'Meal Prep', 'High Protein'],
  nutrition: { calories: 386, protein: 22, carbs: 56, fat: 8 },
  micros: { fiber: 2, sugar: 2, sodium: 700, potassium: 380, calcium: 40, iron: 2.0, vitaminC: 4, vitaminA: 30 },
  ingredients: [
    { item: 'Short grain rice',   qty: 2,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Canned tuna in water',qty: 2,  unit: 'can',   aisle: 'Pantry' },
    { item: 'Vegan mayonnaise',   qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Sriracha',           qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Scallion',           qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Nori sheets',        qty: 3,   unit: 'sheet', aisle: 'Pantry' },
    { item: 'Rice vinegar',       qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Sesame seeds',       qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Rinse the rice thoroughly, then cook with 2½ cups water, covered, 12 minutes. Rest 10 minutes off the heat, then fold through the rice vinegar and 1 tsp salt. Let it cool until you can handle it — warm, not hot.',
    'Drain the tuna very well and mix with the vegan mayo, sriracha and sliced scallions.',
    'Wet your hands and rub them with a little salt. Take a handful of rice, flatten it in your palm, put a spoon of tuna in the centre, then fold the rice around it.',
    'Press into a triangle by cupping one hand into an L and rotating. Firm enough to hold, loose enough that it is not a brick.',
    'Cut the nori into strips and wrap around the base of each. Scatter with sesame seeds. Best the day they are made — refrigeration makes the rice hard.'
  ]
},
{
  id: 'p-b-8',
  name: 'Smoked Salmon Sushi Rice Bowl',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🍣',
  time: 25, servings: 2, difficulty: 'Easy',
  blurb: 'Seasoned rice, cold-smoked salmon, avocado and cucumber with a soy-sesame drizzle. Breakfast that eats like lunch.',
  tags: ['Quick', 'Omega-3', 'High Protein'],
  nutrition: { calories: 448, protein: 26, carbs: 54, fat: 14 },
  micros: { fiber: 6, sugar: 5, sodium: 920, potassium: 700, calcium: 60, iron: 2.4, vitaminC: 12, vitaminA: 50 },
  ingredients: [
    { item: 'Sushi rice',         qty: 1,   unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Smoked salmon',      qty: 6,   unit: 'oz',    aisle: 'Seafood' },
    { item: 'Avocado',            qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Rice vinegar',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Nori sheets',        qty: 1,   unit: 'sheet', aisle: 'Pantry' },
    { item: 'Sesame seeds',       qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Scallion',           qty: 2,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Rinse the rice until the water runs clear, then cook with 1¼ cups water, covered, 12 minutes. Rest 10 minutes.',
    'Fold through the rice vinegar with 1 tsp sugar and ½ tsp salt, cutting rather than stirring so the grains stay intact. Cool to room temperature.',
    'Whisk the soy sauce with the sesame oil.',
    'Slice the cucumber into thin coins and the avocado into fans.',
    'Build the bowls: rice, then salmon draped in loose folds, avocado and cucumber alongside. Drizzle with the soy-sesame, then top with shredded nori, sesame seeds and scallions.'
  ]
},
{
  id: 'p-b-9',
  name: 'Sardine & Tomato Toast with Chili',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🍅',
  time: 10, servings: 2, difficulty: 'Easy',
  blurb: 'Tinned sardines on garlic-rubbed toast with grated tomato, Spanish-style. Cheap, fast and enormously good.',
  tags: ['Quick', 'Pantry Meal', 'Omega-3'],
  nutrition: { calories: 376, protein: 23, carbs: 30, fat: 18 },
  micros: { fiber: 4, sugar: 5, sodium: 680, potassium: 560, calcium: 320, iron: 3.4, vitaminC: 22, vitaminA: 90 },
  ingredients: [
    { item: 'Tinned sardines in olive oil', qty: 2, unit: 'can', aisle: 'Pantry' },
    { item: 'Sourdough bread',    qty: 4,   unit: 'slice', aisle: 'Grains & Bread' },
    { item: 'Roma tomato',        qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 2,   unit: 'clove', aisle: 'Produce' },
    { item: 'Olive oil',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lemon',              qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Red pepper flakes',  qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Flat-leaf parsley',  qty: 3,   unit: 'tbsp',  aisle: 'Produce' }
  ],
  steps: [
    'Toast the sourdough until well coloured, then rub each slice firmly with a cut garlic clove — the rough surface grates the garlic into the bread.',
    'Halve the tomatoes and grate the cut faces on a box grater, discarding the skins. Season the pulp with salt and olive oil.',
    'Spoon the tomato over the toast and let it soak in for a moment.',
    'Lay the sardines on top, drizzle with a little of their oil, and finish with lemon, chili flakes and parsley.'
  ]
},
{
  id: 'p-b-10',
  name: 'Salmon & Sweet Potato Breakfast Hash',
  diet: 'pescatarian', meal: 'breakfast', emoji: '🍠',
  time: 30, servings: 3, difficulty: 'Easy',
  blurb: 'Crisp sweet potato, peppers and kale with hot-smoked salmon folded through at the end.',
  tags: ['One Pot', 'High Protein', 'Gluten Free'],
  nutrition: { calories: 432, protein: 27, carbs: 40, fat: 18 },
  micros: { fiber: 7, sugar: 10, sodium: 700, potassium: 1140, calcium: 130, iron: 3.2, vitaminC: 88, vitaminA: 1040 },
  ingredients: [
    { item: 'Hot-smoked salmon',  qty: 12,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Sweet potato',       qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red bell pepper',    qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lacinato kale',      qty: 4,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Smoked paprika',     qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh dill',         qty: 3,   unit: 'tbsp',  aisle: 'Produce' }
  ],
  steps: [
    'Dice the sweet potato into ½-inch cubes so it cooks through before the outside burns.',
    'Heat the oil in a large skillet over medium-high. Add the sweet potato, season with salt and paprika, and cook 12 minutes, stirring only every few minutes so a crust forms.',
    'Add the diced onion and pepper and cook 5 minutes more.',
    'Fold in the kale and let it wilt, about 2 minutes.',
    'Flake the salmon into big pieces and fold through off the heat — cooking it further makes it dry and stringy.',
    'Finish with lemon juice and dill.'
  ]
},

/* =========================== PESCATARIAN — LUNCH ======================== */
{
  id: 'p-l-5',
  name: 'Shrimp Ceviche Tostadas',
  diet: 'pescatarian', meal: 'lunch', emoji: '🦐',
  time: 30, servings: 3, difficulty: 'Medium',
  blurb: 'Shrimp cured in lime with tomato, cucumber and chili, piled onto crisp tostadas with avocado.',
  tags: ['No Cook', 'Fresh', 'Gluten Free'],
  nutrition: { calories: 400, protein: 26, carbs: 42, fat: 14 },
  micros: { fiber: 8, sugar: 6, sodium: 620, potassium: 780, calcium: 120, iron: 2.4, vitaminC: 54, vitaminA: 180 },
  ingredients: [
    { item: 'Large shrimp',       qty: 18,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Lime',               qty: 6,   unit: 'whole', aisle: 'Produce' },
    { item: 'Roma tomato',        qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',          qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Serrano chili',      qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Avocado',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Corn tostadas',      qty: 9,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Olive oil',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Peel and devein the shrimp, then chop into ½-inch pieces. For a true raw cure use sashimi-grade shrimp; otherwise blanch them 60 seconds and shock in ice water first — safer and barely different in the finished dish.',
    'Cover the shrimp completely with the juice of 5 limes and 1 tsp salt. Refrigerate 20 minutes, until the flesh turns opaque and firm. Longer than 30 minutes and it goes tough.',
    'Drain off most of the lime juice. Fold in finely diced tomato, cucumber, red onion, minced serrano and cilantro.',
    'Season with salt, the last lime and the olive oil.',
    'Spoon onto tostadas at the last second — they go soft fast — and top with sliced avocado.'
  ]
},
{
  id: 'p-l-6',
  name: 'Smoked Salmon Soba Salad',
  diet: 'pescatarian', meal: 'lunch', emoji: '🍜',
  time: 20, servings: 3, difficulty: 'Easy',
  blurb: 'Cold buckwheat noodles with hot-smoked salmon, cucumber and a wasabi-soy dressing. Excellent from a lunchbox.',
  tags: ['Meal Prep', 'Quick', 'Omega-3'],
  nutrition: { calories: 460, protein: 25, carbs: 58, fat: 14 },
  micros: { fiber: 5, sugar: 6, sodium: 860, potassium: 640, calcium: 60, iron: 3.0, vitaminC: 14, vitaminA: 90 },
  ingredients: [
    { item: 'Soba noodles',       qty: 9,   unit: 'oz',    aisle: 'Grains & Bread' },
    { item: 'Hot-smoked salmon',  qty: 10,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Scallion',           qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Soy sauce',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Rice vinegar',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil', qty: 1.5, unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Wasabi paste',       qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Maple syrup',        qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Sesame seeds',       qty: 2,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Nori sheets',        qty: 1,   unit: 'sheet', aisle: 'Pantry' }
  ],
  steps: [
    'Boil the soba 4 minutes only, then drain and rinse under cold water, rubbing the noodles to wash off the surface starch. Drain very well.',
    'Whisk the soy sauce, rice vinegar, sesame oil, wasabi and maple syrup until the wasabi dissolves.',
    'Toss the noodles with the dressing first so they absorb it.',
    'Fold in cucumber matchsticks, sliced scallions and the salmon broken into large flakes.',
    'Top with sesame seeds and shredded nori. Chill 20 minutes before eating.'
  ]
},
{
  id: 'p-l-7',
  name: 'Crab & Mango Salad with Chili Lime',
  diet: 'pescatarian', meal: 'lunch', emoji: '🦀',
  time: 15, servings: 3, difficulty: 'Easy',
  blurb: 'Sweet crab against ripe mango, chili and mint in a sharp lime dressing. Light but not thin.',
  tags: ['No Cook', 'Fresh', 'Low Carb'],
  nutrition: { calories: 378, protein: 24, carbs: 34, fat: 16 },
  micros: { fiber: 7, sugar: 20, sodium: 740, potassium: 720, calcium: 110, iron: 1.8, vitaminC: 64, vitaminA: 520 },
  ingredients: [
    { item: 'Lump crab meat',     qty: 12,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Mango',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Avocado',            qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red chili',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lime',               qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh mint',         qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Fresh cilantro',     qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Fish sauce',         qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Butter lettuce',     qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Roasted peanuts',    qty: 0.25,unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Pick through the crab for shell fragments — there are always a few — and keep the lumps as intact as you can.',
    'Whisk the juice of 3 limes with the fish sauce, olive oil and a pinch of sugar.',
    'Dice the mango and avocado; slice the chili thinly, seeds in or out depending on your nerve.',
    'Fold everything together gently with the torn herbs. Do not stir hard or the crab shreds and the mango turns to pulp.',
    'Spoon into lettuce cups and scatter with crushed peanuts.'
  ]
},
{
  id: 'p-l-8',
  name: 'Sardine Puttanesca Pasta Salad',
  diet: 'pescatarian', meal: 'lunch', emoji: '🫒',
  time: 20, servings: 4, difficulty: 'Easy',
  blurb: 'Everything from the cupboard: sardines, olives, capers, chili and lemon tossed through cold pasta.',
  tags: ['Pantry Meal', 'Meal Prep', 'Quick'],
  nutrition: { calories: 484, protein: 24, carbs: 56, fat: 18 },
  micros: { fiber: 6, sugar: 5, sodium: 940, potassium: 620, calcium: 300, iron: 4.0, vitaminC: 24, vitaminA: 130 },
  ingredients: [
    { item: 'Tinned sardines in olive oil', qty: 3, unit: 'can', aisle: 'Pantry' },
    { item: 'Short pasta',        qty: 12,  unit: 'oz',    aisle: 'Grains & Bread' },
    { item: 'Kalamata olives',    qty: 0.66,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Capers',             qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Cherry tomatoes',    qty: 2,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Garlic',             qty: 2,   unit: 'clove', aisle: 'Produce' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red pepper flakes',  qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Boil the pasta in well-salted water to just past al dente — cold pasta firms up, so slightly soft now is right.',
    'Drain and toss immediately with 1 tbsp olive oil to stop it clumping, then spread out to cool.',
    'Whisk the remaining oil with the oil from one sardine tin, the juice of both lemons, grated garlic, chili flakes and plenty of black pepper.',
    'Halve the tomatoes and olives. Toss everything with the pasta and the dressing.',
    'Fold the sardines through last, in large pieces, with the parsley. Taste before salting — capers, olives and sardines bring plenty.'
  ]
},

/* ========================== PESCATARIAN — DINNER ======================== */
{
  id: 'p-d-5',
  name: 'Seafood Paella',
  diet: 'pescatarian', meal: 'dinner', emoji: '🥘',
  time: 50, servings: 5, difficulty: 'Hard',
  blurb: 'Saffron rice with shrimp, mussels and squid, cooked flat and left alone until the bottom crisps into socarrat.',
  tags: ['Impressive', 'One Pot', 'Gluten Free'],
  nutrition: { calories: 538, protein: 34, carbs: 64, fat: 16 },
  micros: { fiber: 4, sugar: 6, sodium: 980, potassium: 860, calcium: 120, iron: 4.8, vitaminC: 48, vitaminA: 190 },
  ingredients: [
    { item: 'Bomba or arborio rice', qty: 2.5, unit: 'cup', aisle: 'Grains & Bread' },
    { item: 'Large shrimp',       qty: 16,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Mussels',            qty: 1.5, unit: 'lb',    aisle: 'Seafood' },
    { item: 'Squid',              qty: 10,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Saffron threads',    qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Smoked paprika',     qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red bell pepper',    qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 5,   unit: 'clove', aisle: 'Produce' },
    { item: 'Crushed tomatoes',   qty: 1,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Vegetable stock',    qty: 6,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Flat-leaf parsley',  qty: 0.5, unit: 'cup',   aisle: 'Produce' }
  ],
  steps: [
    'Warm the stock and steep the saffron in it. Scrub the mussels and discard any that stay open when tapped.',
    'In a wide shallow pan, soften the diced onion and pepper in the oil for 10 minutes. Add the garlic and paprika for 1 minute, then the tomatoes, and cook down 5 minutes until jammy.',
    'Stir in the rice and coat it in the sofrito for 2 minutes.',
    'Pour in the hot saffron stock, season well, and spread the rice into an even layer. From this moment do not stir it again — stirring makes risotto, and this is not risotto.',
    'Simmer briskly 10 minutes, then reduce and cook 8 minutes more.',
    'Nestle in the shrimp, squid rings and mussels, hinge-down. Cover loosely with foil and cook 8 minutes until the mussels open and the shrimp are pink. Discard any mussels still shut.',
    'For socarrat, turn the heat to high for 60–90 seconds at the end — listen for a crackle and stop before it smells burnt. Rest 5 minutes, then serve with lemon and parsley.'
  ]
},
{
  id: 'p-d-6',
  name: 'Mussels in White Wine & Garlic',
  diet: 'pescatarian', meal: 'dinner', emoji: '🦪',
  time: 25, servings: 3, difficulty: 'Easy',
  blurb: 'A kilo of mussels steamed open in wine, garlic and shallot, with olive oil instead of butter and bread for the broth.',
  tags: ['Quick', 'One Pot', 'Impressive'],
  nutrition: { calories: 378, protein: 30, carbs: 28, fat: 16 },
  micros: { fiber: 2, sugar: 3, sodium: 820, potassium: 900, calcium: 110, iron: 8.4, vitaminC: 30, vitaminA: 160 },
  ingredients: [
    { item: 'Mussels',            qty: 3,   unit: 'lb',    aisle: 'Seafood' },
    { item: 'Dry white wine',     qty: 1.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Shallot',            qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 6,   unit: 'clove', aisle: 'Produce' },
    { item: 'Olive oil',          qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Red pepper flakes',  qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Crusty bread',       qty: 1,   unit: 'loaf',  aisle: 'Grains & Bread' }
  ],
  steps: [
    'Scrub the mussels under cold water and pull off any beards. Throw away any that are cracked, or that stay open after a sharp tap on the counter.',
    'Soften the finely sliced shallots in the olive oil over medium heat for 5 minutes, then add the sliced garlic and chili flakes for 1 minute.',
    'Pour in the wine and bring to a hard boil for 2 minutes to cook off the raw alcohol.',
    'Tip in the mussels, clamp the lid on, and steam 5–6 minutes, shaking the pot once, until they have opened. Discard any that stay closed.',
    'Lift the mussels out, then finish the broth with lemon juice and most of the parsley. Pour it back over.',
    'Serve immediately with bread — the broth is the point as much as the mussels.'
  ]
},
{
  id: 'p-d-7',
  name: 'Blackened Tilapia Tacos with Slaw',
  diet: 'pescatarian', meal: 'dinner', emoji: '🌮',
  time: 25, servings: 4, difficulty: 'Easy',
  blurb: 'Heavily spiced fish seared hard, in warm tortillas with a lime-avocado slaw. No dairy anywhere near it.',
  tags: ['Quick', 'Weeknight', 'Crowd Pleaser'],
  nutrition: { calories: 458, protein: 32, carbs: 46, fat: 16 },
  micros: { fiber: 9, sugar: 6, sodium: 720, potassium: 940, calcium: 160, iron: 3.0, vitaminC: 58, vitaminA: 280 },
  ingredients: [
    { item: 'Tilapia fillets',    qty: 24,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Corn tortillas',     qty: 12,  unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Green cabbage',      qty: 0.5, unit: 'head',  aisle: 'Produce' },
    { item: 'Avocado',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lime',               qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Smoked paprika',     qty: 1,   unit: 'tbsp',  aisle: 'Spices & Herbs' },
    { item: 'Ground cumin',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Cayenne pepper',     qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Dried oregano',      qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Red onion',          qty: 0.5, unit: 'whole', aisle: 'Produce' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Mix the paprika, cumin, cayenne, oregano and 1½ tsp salt. Pat the fillets bone dry and coat both sides heavily — blackening needs a thick crust of spice, not a dusting.',
    'Shred the cabbage very finely and toss with the juice of 2 limes, sliced red onion, cilantro, salt and 1 tbsp oil. Let it sit 10 minutes to soften slightly.',
    'Mash the avocado with lime juice and salt.',
    'Get a heavy skillet very hot with the remaining oil. Cook the fish 3 minutes on the first side without moving it, until the spice crust is dark, then 2 minutes on the second. Work in batches; a crowded pan steams.',
    'Char the tortillas over a flame or in a dry pan and stack them in a towel.',
    'Break the fish into chunks and build tacos with avocado, fish, slaw and a final squeeze of lime.'
  ]
},
{
  id: 'p-d-8',
  name: 'Baked Halibut with Romesco',
  diet: 'pescatarian', meal: 'dinner', emoji: '🐠',
  time: 35, servings: 4, difficulty: 'Medium',
  blurb: 'Firm white fish over a smoky almond-and-red-pepper sauce, with blistered green beans.',
  tags: ['Low Carb', 'Elegant', 'High Protein'],
  nutrition: { calories: 458, protein: 38, carbs: 22, fat: 24 },
  micros: { fiber: 7, sugar: 10, sodium: 620, potassium: 1280, calcium: 130, iron: 3.2, vitaminC: 120, vitaminA: 340 },
  ingredients: [
    { item: 'Halibut fillets',    qty: 24,  unit: 'oz',    aisle: 'Seafood' },
    { item: 'Roasted red peppers',qty: 12,  unit: 'oz',    aisle: 'Pantry' },
    { item: 'Almonds',            qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Smoked paprika',     qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Sherry vinegar',     qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Green beans',        qty: 1,   unit: 'lb',    aisle: 'Produce' },
    { item: 'Olive oil',          qty: 5,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Flat-leaf parsley',  qty: 0.5, unit: 'cup',   aisle: 'Produce' }
  ],
  steps: [
    'Toast the almonds in a dry pan for 5 minutes until fragrant, then cool.',
    'Blend the almonds, drained roasted peppers, garlic, smoked paprika, sherry vinegar, 3 tbsp olive oil and 1 tsp salt into a thick, slightly grainy sauce. It should hold its shape on a spoon.',
    'Heat the oven to 425°F (220°C). Toss the green beans with 1 tbsp oil and salt on a sheet pan and roast 10 minutes.',
    'Pat the halibut dry, season, and set it on the pan with the beans. Drizzle with the last oil and roast 10–12 minutes, until the fish flakes at the thickest part but is still juicy. Halibut goes from perfect to dry in about two minutes, so check early.',
    'Spread the romesco on warm plates, set the fish on top, and pile the beans alongside. Finish with lemon and parsley.'
  ]
},

/* ========================== NO RESTRICTIONS — BREAKFAST ================= */
{
  id: 'o-b-5',
  name: 'Huevos Rancheros',
  diet: 'omnivore', meal: 'breakfast', emoji: '🍳',
  time: 30, servings: 3, difficulty: 'Medium',
  blurb: 'Fried eggs over crisp tortillas and refried beans, under a charred tomato-chili salsa.',
  tags: ['Weekend', 'Vegetarian', 'Bold'],
  nutrition: { calories: 482, protein: 24, carbs: 42, fat: 24 },
  micros: { fiber: 12, sugar: 7, sodium: 780, potassium: 940, calcium: 280, iron: 4.6, vitaminC: 44, vitaminA: 320 },
  ingredients: [
    { item: 'Eggs',               qty: 6,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Corn tortillas',     qty: 6,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Pinto beans',        qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Roma tomato',        qty: 5,   unit: 'whole', aisle: 'Produce' },
    { item: 'Jalapeño',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'White onion',        qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 3,   unit: 'clove', aisle: 'Produce' },
    { item: 'Cotija cheese',      qty: 2,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Fresh cilantro',     qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Neutral oil',        qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',               qty: 1,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Char the whole tomatoes, jalapeños, half the onion and the unpeeled garlic in a dry skillet over high heat, turning, until blackened in patches — about 8 minutes. This is what makes the salsa taste cooked rather than raw.',
    'Peel the garlic and blend everything with salt into a loose salsa. Simmer it in 1 tbsp oil for 5 minutes to concentrate.',
    'Fry the remaining diced onion in 1 tbsp oil, add the drained beans and cumin with a splash of water, and mash to a coarse purée. Season well.',
    'Shallow-fry the tortillas in the remaining oil for about 45 seconds a side, until they stiffen but still bend. Drain on paper.',
    'Fry the eggs in the same pan until the whites are set and the edges lacy but the yolks still liquid.',
    'Stack: tortilla, beans, eggs, then salsa poured around rather than over the yolks. Finish with crumbled cotija, cilantro and lime.'
  ]
},
{
  id: 'o-b-6',
  name: 'Bacon, Egg & Cheese Sandwich',
  diet: 'omnivore', meal: 'breakfast', emoji: '🥪',
  time: 15, servings: 2, difficulty: 'Easy',
  blurb: 'The deli classic done properly: soft folded eggs, real cheddar, crisp bacon, toasted roll.',
  tags: ['Quick', 'Portable', 'Comfort'],
  nutrition: { calories: 484, protein: 26, carbs: 36, fat: 26 },
  micros: { fiber: 3, sugar: 5, sodium: 1180, potassium: 420, calcium: 340, iron: 3.2, vitaminC: 2, vitaminA: 240 },
  ingredients: [
    { item: 'Eggs',               qty: 4,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Bacon',              qty: 4,   unit: 'slice', aisle: 'Meat' },
    { item: 'Sharp cheddar',      qty: 2,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Kaiser rolls',       qty: 2,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Butter',             qty: 1,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Hot sauce',          qty: 1,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Cook the bacon in a cold pan brought up to medium heat — starting cold renders the fat properly and stops it curling. Drain on paper.',
    'Split and butter the rolls and toast them cut-side down in the bacon fat until golden.',
    'Beat the eggs with salt and pepper. Pour into the pan over low heat and push them gently into large soft folds, pulling the pan off the heat while they still look slightly wet.',
    'Lay the cheese over the eggs while they are in the pan so it melts from the residual heat, then fold the whole thing into a square roughly the size of the roll.',
    'Assemble with the bacon and a shot of hot sauce. Wrap in foil for two minutes if you want the deli effect — it steams everything together.'
  ]
},
{
  id: 'o-b-7',
  name: 'Sausage & Cheddar Breakfast Casserole',
  diet: 'omnivore', meal: 'breakfast', emoji: '🧀',
  time: 55, servings: 8, difficulty: 'Easy',
  blurb: 'Assemble the night before, bake in the morning. Feeds a table and reheats all week.',
  tags: ['Meal Prep', 'Crowd Pleaser', 'Low Carb'],
  nutrition: { calories: 480, protein: 30, carbs: 22, fat: 30 },
  micros: { fiber: 2, sugar: 5, sodium: 980, potassium: 520, calcium: 380, iron: 2.8, vitaminC: 32, vitaminA: 280 },
  ingredients: [
    { item: 'Breakfast sausage',  qty: 1,   unit: 'lb',    aisle: 'Meat' },
    { item: 'Eggs',               qty: 12,  unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Whole milk',         qty: 1,   unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Sharp cheddar',      qty: 8,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Sourdough bread',    qty: 6,   unit: 'slice', aisle: 'Grains & Bread' },
    { item: 'Red bell pepper',    qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Dijon mustard',      qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Scallion',           qty: 4,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Brown the sausage in a skillet, breaking it up, about 8 minutes. Remove, then soften the diced onion and pepper in the fat.',
    'Tear the bread into rough cubes and scatter over the base of a buttered 9×13 dish. Add the sausage and vegetables, then two-thirds of the cheese.',
    'Whisk the eggs with the milk, Dijon, 1 tsp salt and plenty of pepper, and pour over. Press everything down so the bread soaks.',
    'Cover and refrigerate at least 2 hours, ideally overnight — the bread needs time to absorb or you get dry cubes floating in custard.',
    'Bake at 350°F (175°C) for 40–45 minutes, adding the rest of the cheese for the last 10, until puffed and set with no wobble in the centre.',
    'Rest 10 minutes before cutting. Scatter with scallions.'
  ]
},
{
  id: 'o-b-8',
  name: 'Croque Madame',
  diet: 'omnivore', meal: 'breakfast', emoji: '🍞',
  time: 30, servings: 2, difficulty: 'Hard',
  blurb: 'Ham and Gruyère under a blanket of béchamel, grilled until blistered, with a fried egg on top.',
  tags: ['Weekend', 'Indulgent', 'French'],
  nutrition: { calories: 570, protein: 32, carbs: 38, fat: 32 },
  micros: { fiber: 2, sugar: 6, sodium: 1240, potassium: 400, calcium: 620, iron: 2.6, vitaminC: 1, vitaminA: 320 },
  ingredients: [
    { item: 'Sourdough bread',    qty: 4,   unit: 'slice', aisle: 'Grains & Bread' },
    { item: 'Sliced ham',         qty: 6,   unit: 'oz',    aisle: 'Meat' },
    { item: 'Gruyère cheese',     qty: 5,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Eggs',               qty: 2,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'Butter',             qty: 3,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'All-purpose flour',  qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Whole milk',         qty: 1,   unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Dijon mustard',      qty: 2,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Nutmeg',             qty: 0.25,unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Melt 2 tbsp butter in a small pan, whisk in the flour, and cook 2 minutes — it should smell biscuity, not raw.',
    'Add the milk a splash at a time, whisking hard after each addition. Adding it all at once is how you get lumps. Simmer until it thickly coats a spoon, then season with salt, nutmeg and the Dijon.',
    'Toast the bread lightly. Spread a little béchamel on two slices, then layer the ham and half the Gruyère. Close the sandwiches.',
    'Spoon the remaining béchamel over the tops, right to the edges, and cover with the rest of the cheese.',
    'Grill under a hot broiler 4–6 minutes until bubbling and blistered brown in patches.',
    'Meanwhile fry the eggs in the last butter. Set one on each sandwich and crack over black pepper.'
  ]
},

/* ========================== NO RESTRICTIONS — LUNCH ===================== */
{
  id: 'o-l-5',
  name: 'Grilled Pork Banh Mi',
  diet: 'omnivore', meal: 'lunch', emoji: '🥖',
  time: 40, servings: 3, difficulty: 'Medium',
  blurb: 'Lemongrass-marinated pork, pickled carrot and daikon, cilantro and chili in a crackling baguette.',
  tags: ['Portable', 'Bold', 'High Protein'],
  nutrition: { calories: 524, protein: 32, carbs: 58, fat: 18 },
  micros: { fiber: 5, sugar: 16, sodium: 1040, potassium: 720, calcium: 90, iron: 3.4, vitaminC: 24, vitaminA: 620 },
  ingredients: [
    { item: 'Pork shoulder',      qty: 18,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Lemongrass',         qty: 2,   unit: 'stalk', aisle: 'Produce' },
    { item: 'Fish sauce',         qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Brown sugar',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Carrot',             qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Daikon radish',      qty: 6,   unit: 'oz',    aisle: 'Produce' },
    { item: 'Rice vinegar',       qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Sugar',              qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Baguette',           qty: 1,   unit: 'loaf',  aisle: 'Grains & Bread' },
    { item: 'Mayonnaise',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Jalapeño',           qty: 1,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Julienne the carrot and daikon into a jar. Warm the rice vinegar with the sugar, 1 tsp salt and ½ cup water until dissolved, pour over, and leave at least 30 minutes.',
    'Slice the pork thinly against the grain. Mince the tender inner lemongrass finely and mix with the fish sauce, soy, brown sugar and grated garlic. Marinate the pork 30 minutes.',
    'Grill or sear the pork in a very hot pan in batches, 2 minutes a side, letting the sugars char. Crowding steams it grey.',
    'Split the baguette, pull out some of the crumb, and toast cut-side down.',
    'Spread with mayo, then layer pork, drained pickles, cucumber, cilantro and jalapeño. Press closed hard before cutting.'
  ]
},
{
  id: 'o-l-6',
  name: 'Thai Larb Gai Lettuce Cups',
  diet: 'omnivore', meal: 'lunch', emoji: '🥬',
  time: 25, servings: 3, difficulty: 'Medium',
  blurb: 'Minced chicken with toasted rice powder, lime, chili and herbs. Hot, sour and salty all at once.',
  tags: ['Low Carb', 'High Protein', 'Bold'],
  nutrition: { calories: 394, protein: 36, carbs: 26, fat: 16 },
  micros: { fiber: 4, sugar: 6, sodium: 1080, potassium: 780, calcium: 90, iron: 2.8, vitaminC: 36, vitaminA: 380 },
  ingredients: [
    { item: 'Ground chicken',     qty: 20,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Jasmine rice',       qty: 2,   unit: 'tbsp',  aisle: 'Grains & Bread' },
    { item: 'Fish sauce',         qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',               qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Shallot',            qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Scallion',           qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh mint',         qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Fresh cilantro',     qty: 1,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Red pepper flakes',  qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Palm sugar',         qty: 2,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Butter lettuce',     qty: 2,   unit: 'head',  aisle: 'Produce' }
  ],
  steps: [
    'Toast the raw jasmine rice in a dry pan over medium heat, shaking often, 6–8 minutes until deep golden brown. Grind to a coarse powder in a mortar or spice grinder. This khao khua is what makes larb taste like larb — do not skip it.',
    'Cook the chicken in a dry hot pan with 2 tbsp water, breaking it into fine crumbs, 6 minutes until just cooked. Do not brown it hard; larb is meant to be pale and tender.',
    'Take the pan off the heat and add the fish sauce, juice of 3 limes, palm sugar and chili flakes.',
    'Stir in the thinly sliced shallots, scallions, most of the herbs and 2 tbsp of the rice powder.',
    'Taste and push it further than feels sensible — sour first, then salty, then heat. Adjust with the last lime.',
    'Serve at room temperature in lettuce cups with the remaining herbs and rice powder scattered over.'
  ]
},
{
  id: 'o-l-7',
  name: 'Chicken Souvlaki Pita',
  diet: 'omnivore', meal: 'lunch', emoji: '🥙',
  time: 35, servings: 4, difficulty: 'Easy',
  blurb: 'Oregano-lemon chicken off a hot grill, wrapped in pita with tzatziki, tomato and red onion.',
  tags: ['High Protein', 'Mediterranean', 'Meal Prep'],
  nutrition: { calories: 534, protein: 40, carbs: 48, fat: 20 },
  micros: { fiber: 5, sugar: 8, sodium: 860, potassium: 900, calcium: 220, iron: 3.4, vitaminC: 34, vitaminA: 180 },
  ingredients: [
    { item: 'Chicken thighs (boneless)', qty: 24, unit: 'oz', aisle: 'Meat' },
    { item: 'Greek yogurt (2%)',  qty: 1,   unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Cucumber',           qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Lemon',              qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Dried oregano',      qty: 1,   unit: 'tbsp',  aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Pita bread',         qty: 4,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Roma tomato',        qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red onion',          qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh dill',         qty: 3,   unit: 'tbsp',  aisle: 'Produce' }
  ],
  steps: [
    'Cut the chicken into large chunks and marinate in the juice of 2 lemons, 3 tbsp oil, oregano, 2 grated garlic cloves and 1½ tsp salt for at least 30 minutes.',
    'For the tzatziki, grate the cucumber and squeeze it dry in a towel — properly dry, or the sauce turns to water. Mix with the yogurt, remaining garlic, dill, lemon juice and salt.',
    'Thread the chicken onto skewers, or just spread it on a tray. Grill or broil on high heat 12–14 minutes, turning, until charred outside and cooked through.',
    'Rest 5 minutes while you warm the pitas directly over the flame or in the oven.',
    'Fill each pita with chicken, tzatziki, sliced tomato and red onion.'
  ]
},
{
  id: 'o-l-8',
  name: 'Steak & Blue Cheese Salad',
  diet: 'omnivore', meal: 'lunch', emoji: '🥩',
  time: 25, servings: 3, difficulty: 'Easy',
  blurb: 'Rare sliced sirloin over bitter leaves with blue cheese, pickled shallot and a mustard vinaigrette.',
  tags: ['Low Carb', 'High Protein', 'Quick'],
  nutrition: { calories: 478, protein: 38, carbs: 18, fat: 28 },
  micros: { fiber: 5, sugar: 8, sodium: 780, potassium: 980, calcium: 220, iron: 4.6, vitaminC: 26, vitaminA: 480 },
  ingredients: [
    { item: 'Sirloin steak',      qty: 18,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Blue cheese',        qty: 3,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Mixed bitter greens',qty: 8,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Shallot',            qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red wine vinegar',   qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Dijon mustard',      qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Olive oil',          qty: 4,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Cherry tomatoes',    qty: 1.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Walnuts',            qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Salt the steak generously and leave it out for 20 minutes — a fridge-cold steak sears badly and cooks unevenly.',
    'Slice the shallots thinly and steep in 2 tbsp of the vinegar with a pinch of salt.',
    'Get a heavy pan smoking hot with a film of oil. Sear the steak 3 minutes a side for rare-to-medium-rare, then rest it on a board for a full 8 minutes.',
    'Whisk the Dijon with the remaining vinegar and the olive oil.',
    'Toss the greens, halved tomatoes and drained shallots with most of the dressing.',
    'Slice the steak thinly against the grain, lay it over the salad, and finish with crumbled blue cheese, toasted walnuts and the resting juices.'
  ]
},

/* ========================== NO RESTRICTIONS — DINNER ==================== */
{
  id: 'o-d-5',
  name: 'Chicken Piccata',
  diet: 'omnivore', meal: 'dinner', emoji: '🍋',
  time: 30, servings: 4, difficulty: 'Medium',
  blurb: 'Thin cutlets in a sharp lemon-caper pan sauce finished with cold butter. Twenty-minute restaurant food.',
  tags: ['Quick', 'Elegant', 'High Protein'],
  nutrition: { calories: 488, protein: 44, carbs: 28, fat: 22 },
  micros: { fiber: 3, sugar: 3, sodium: 920, potassium: 820, calcium: 80, iron: 2.6, vitaminC: 26, vitaminA: 180 },
  ingredients: [
    { item: 'Chicken breasts',    qty: 28,  unit: 'oz',    aisle: 'Meat' },
    { item: 'All-purpose flour',  qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Capers',             qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lemon',              qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Chicken stock',      qty: 1,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Dry white wine',     qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Butter',             qty: 3,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Flat-leaf parsley',  qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Angel hair pasta',   qty: 10,  unit: 'oz',    aisle: 'Grains & Bread' }
  ],
  steps: [
    'Halve the breasts horizontally and pound between plastic to an even ¼ inch. Even thickness matters more than thinness — thick spots stay raw while thin ones go dry.',
    'Season, then dredge in flour and shake off the excess.',
    'Sear in the oil over medium-high, 2–3 minutes a side, in batches. Set aside; they are nearly done and will finish in the sauce.',
    'Deglaze with the wine, scraping the pan, and reduce by half. Add the stock, the juice of 2 lemons and the capers, and simmer 4 minutes.',
    'Kill the heat and swirl in the cold butter a piece at a time — off the heat, or the sauce splits.',
    'Return the chicken to warm through for 1 minute. Serve over angel hair with parsley and the last lemon in wedges.'
  ]
},
{
  id: 'o-d-6',
  name: 'Japanese Chicken Katsu Curry',
  diet: 'omnivore', meal: 'dinner', emoji: '🍛',
  time: 45, servings: 4, difficulty: 'Hard',
  blurb: 'Panko-crusted cutlets sliced over rice with a thick, mildly sweet Japanese curry sauce.',
  tags: ['Comfort', 'Crowd Pleaser', 'Indulgent'],
  nutrition: { calories: 648, protein: 38, carbs: 74, fat: 22 },
  micros: { fiber: 5, sugar: 12, sodium: 1120, potassium: 800, calcium: 90, iron: 3.4, vitaminC: 18, vitaminA: 420 },
  ingredients: [
    { item: 'Chicken breasts',    qty: 24,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Panko breadcrumbs',  qty: 2,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Eggs',               qty: 2,   unit: 'whole', aisle: 'Dairy & Eggs' },
    { item: 'All-purpose flour',  qty: 0.75,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Yellow onion',       qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Carrot',             qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Curry powder',       qty: 2,   unit: 'tbsp',  aisle: 'Spices & Herbs' },
    { item: 'Garam masala',       qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Chicken stock',      qty: 3,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Honey',              qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Butter',             qty: 3,   unit: 'tbsp',  aisle: 'Dairy & Eggs' },
    { item: 'Neutral oil',        qty: 1,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Short grain rice',   qty: 2,   unit: 'cup',   aisle: 'Grains & Bread' }
  ],
  steps: [
    'Start the sauce: soften the sliced onion and carrot in the butter over medium heat for 12 minutes until sweet and golden.',
    'Stir in 3 tbsp of the flour and cook 2 minutes, then the curry powder and garam masala for 1 minute more — this roux is what gives Japanese curry its body.',
    'Add the stock gradually, whisking, then the soy sauce and honey. Simmer 20 minutes until thick enough to coat a spoon. Blend smooth if you prefer it that way.',
    'Cook the rice: rinse, simmer covered with 2½ cups water 12 minutes, rest 10.',
    'Halve the breasts horizontally and pound to an even ½ inch. Season, then coat in flour, then beaten egg, then panko — press the panko on firmly.',
    'Shallow-fry in 1 inch of oil at 340°F, 3–4 minutes a side, until deep gold. Drain on a rack, not paper, so the underside stays crisp.',
    'Rest 3 minutes, then slice crosswise into strips. Serve over rice with the curry sauce poured alongside rather than over the crust.'
  ]
},
{
  id: 'o-d-7',
  name: 'Lamb Kofta with Herbed Yogurt',
  diet: 'omnivore', meal: 'dinner', emoji: '🍢',
  time: 35, servings: 4, difficulty: 'Medium',
  blurb: 'Spiced lamb skewers grilled hard, with a cooling herb yogurt and charred flatbread.',
  tags: ['High Protein', 'Bold', 'Mediterranean'],
  nutrition: { calories: 520, protein: 36, carbs: 26, fat: 30 },
  micros: { fiber: 4, sugar: 7, sodium: 840, potassium: 780, calcium: 240, iron: 4.4, vitaminC: 22, vitaminA: 220 },
  ingredients: [
    { item: 'Ground lamb',        qty: 24,  unit: 'oz',    aisle: 'Meat' },
    { item: 'Yellow onion',       qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 4,   unit: 'clove', aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground coriander',   qty: 2,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground cinnamon',    qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Flat-leaf parsley',  qty: 1,   unit: 'bunch', aisle: 'Produce' },
    { item: 'Fresh mint',         qty: 0.5, unit: 'cup',   aisle: 'Produce' },
    { item: 'Greek yogurt (2%)',  qty: 1,   unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Flatbread',          qty: 4,   unit: 'whole', aisle: 'Grains & Bread' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' }
  ],
  steps: [
    'Grate the onion and squeeze out the liquid in a towel — wet onion makes the kofta fall off the skewer.',
    'Mix the lamb with the onion, grated garlic, cumin, coriander, cinnamon, half the chopped parsley, 1½ tsp salt and plenty of pepper. Knead for a full minute until it turns slightly sticky; that protein structure is what holds it together.',
    'Chill 20 minutes, then shape into 8 sausages around skewers, pressing firmly.',
    'Blend the yogurt with the mint, remaining parsley, lemon juice and salt.',
    'Grill or broil on high 10–12 minutes, turning, until well charred outside and just cooked through. Lamb dries out fast past this point.',
    'Char the flatbreads briefly and serve with the kofta, herb yogurt and lemon wedges.'
  ]
},
{
  id: 'o-d-8',
  name: 'Sticky Braised Short Ribs',
  diet: 'omnivore', meal: 'dinner', emoji: '🍖',
  time: 210, servings: 5, difficulty: 'Medium',
  blurb: 'Three hours in the oven until the meat gives way completely, then reduced to a glaze. Mostly waiting.',
  tags: ['Weekend', 'Comfort', 'Freezer Friendly'],
  nutrition: { calories: 612, protein: 42, carbs: 34, fat: 34 },
  micros: { fiber: 4, sugar: 14, sodium: 940, potassium: 1120, calcium: 90, iron: 5.6, vitaminC: 12, vitaminA: 520 },
  ingredients: [
    { item: 'Bone-in short ribs', qty: 4,   unit: 'lb',    aisle: 'Meat' },
    { item: 'Yellow onion',       qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Carrot',             qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 1,   unit: 'head',  aisle: 'Produce' },
    { item: 'Tomato paste',       qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Dry red wine',       qty: 2,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Beef stock',         qty: 3,   unit: 'cup',   aisle: 'Pantry' },
    { item: 'Soy sauce',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Brown sugar',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Fresh thyme',        qty: 8,   unit: 'sprig', aisle: 'Produce' },
    { item: 'Olive oil',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Yukon gold potatoes',qty: 2.5, unit: 'lb',    aisle: 'Produce' }
  ],
  steps: [
    'Heat the oven to 300°F (150°C). Pat the ribs completely dry and salt them heavily.',
    'Sear in the oil in a heavy pot over high heat until darkly browned on all meaty sides, about 12 minutes total, working in batches. This is where most of the flavour comes from, so do not rush it or crowd the pot.',
    'Remove the ribs. Cook the roughly chopped onion and carrot in the fat for 8 minutes, then add the halved garlic head and tomato paste and fry 2 minutes until brick red.',
    'Pour in the wine, scrape the bottom clean, and boil hard for 5 minutes to drive off the alcohol.',
    'Return the ribs, add the stock, soy sauce, brown sugar and thyme — the liquid should come about two-thirds up the ribs, not cover them. Lid on, into the oven for 3 hours.',
    'Lift the ribs out carefully; they will be barely holding together. Strain the liquid, skim off the fat, and reduce it hard on the stove for 10–15 minutes until glossy and syrupy.',
    'Boil and mash the potatoes while the sauce reduces. Spoon the glaze over the ribs and serve on the mash.'
  ]
},

/* ══════════════════════════════════════════════════════════════════════
   SNACKS & DRINKS — smoothies, shakes, dips and bars.
   Portion sizes are deliberately smaller than a meal.
   ══════════════════════════════════════════════════════════════════════ */

/* ---------------------------------- vegan ---------------------------------- */
{
  id: 'v-s-1',
  name: 'Green Machine Smoothie',
  diet: 'vegan', meal: 'snack', emoji: '🥬',
  time: 5, servings: 2, difficulty: 'Easy',
  blurb: 'Spinach, pineapple, banana and ginger. Tastes like tropical fruit; the spinach disappears entirely.',
  tags: ['Quick', 'No Cook', 'High Fiber'],
  nutrition: { calories: 292, protein: 8, carbs: 42, fat: 10 },
  micros: { fiber: 8, sugar: 26, sodium: 120, potassium: 940, calcium: 320, iron: 3.4, vitaminC: 96, vitaminA: 480 },
  ingredients: [
    { item: 'Baby spinach',           qty: 3,   unit: 'cup',   aisle: 'Produce' },
    { item: 'Frozen pineapple',       qty: 1.5, unit: 'cup',   aisle: 'Frozen' },
    { item: 'Frozen banana',          qty: 1,   unit: 'whole', aisle: 'Frozen' },
    { item: 'Unsweetened almond milk',qty: 1.5, unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Fresh ginger',           qty: 1,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Ground flaxseed',        qty: 2,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Lime',                   qty: 1,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Put the almond milk in the blender first — liquid at the bottom stops the blades cavitating and saves you scraping.',
    'Add the spinach and blend on its own for 20 seconds until completely smooth. Doing the greens first is why good green smoothies have no leafy flecks.',
    'Add the frozen fruit, ginger, flaxseed and lime juice, and blend until thick and uniform.',
    'Serve immediately — it separates within about ten minutes.'
  ]
},
{
  id: 'v-s-2',
  name: 'Strawberry Banana Protein Shake',
  diet: 'vegan', meal: 'snack', emoji: '🍓',
  time: 5, servings: 1, difficulty: 'Easy',
  blurb: 'The plain one everybody actually drinks. Frozen fruit gives it body without ice watering it down.',
  tags: ['Quick', 'Post-Workout', 'High Protein'],
  nutrition: { calories: 332, protein: 25, carbs: 44, fat: 6 },
  micros: { fiber: 8, sugar: 24, sodium: 220, potassium: 900, calcium: 480, iron: 3.0, vitaminC: 88, vitaminA: 40 },
  ingredients: [
    { item: 'Frozen strawberries',    qty: 1.5, unit: 'cup',   aisle: 'Frozen' },
    { item: 'Frozen banana',          qty: 1,   unit: 'whole', aisle: 'Frozen' },
    { item: 'Vegan protein powder',   qty: 1,   unit: 'scoop', aisle: 'Pantry' },
    { item: 'Unsweetened soy milk',   qty: 1.25,unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Chia seeds',             qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Vanilla extract',        qty: 0.5, unit: 'tsp',   aisle: 'Pantry' }
  ],
  steps: [
    'Blend the soy milk, protein powder and vanilla first so the powder dissolves without clumping.',
    'Add the frozen fruit and chia and blend until smooth and pourable but still thick.',
    'If it stalls, add milk one tablespoon at a time rather than a splash — a shake goes thin very fast.'
  ]
},
{
  id: 'v-s-3',
  name: 'Mango Turmeric Lassi',
  diet: 'vegan', meal: 'snack', emoji: '🥭',
  time: 5, servings: 2, difficulty: 'Easy',
  blurb: 'Coconut yogurt, ripe mango, turmeric and cardamom. Cooling, faintly spiced, no dairy.',
  tags: ['Quick', 'No Cook', 'Gluten Free'],
  nutrition: { calories: 282, protein: 6, carbs: 46, fat: 8 },
  micros: { fiber: 5, sugar: 34, sodium: 60, potassium: 520, calcium: 180, iron: 1.4, vitaminC: 60, vitaminA: 220 },
  ingredients: [
    { item: 'Frozen mango',           qty: 2,   unit: 'cup',   aisle: 'Frozen' },
    { item: 'Coconut yogurt',         qty: 1,   unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Unsweetened almond milk',qty: 0.75,unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Ground turmeric',        qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Ground cardamom',        qty: 0.25,unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Maple syrup',            qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Lime',                   qty: 0.5, unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Blend everything until completely smooth.',
    'Taste before sweetening further — ripe mango usually carries it on its own.',
    'A squeeze of lime at the end keeps the turmeric from tasting dusty. Serve cold.'
  ]
},
{
  id: 'v-s-4',
  name: 'Peanut Butter Cup Protein Shake',
  diet: 'vegan', meal: 'snack', emoji: '🥜',
  time: 5, servings: 1, difficulty: 'Easy',
  blurb: 'Cocoa and peanut butter, thick enough to need a straw with some effort. The one that feels like cheating.',
  tags: ['Post-Workout', 'High Protein', 'Quick'],
  nutrition: { calories: 384, protein: 28, carbs: 36, fat: 14 },
  micros: { fiber: 9, sugar: 18, sodium: 280, potassium: 1020, calcium: 460, iron: 4.2, vitaminC: 10, vitaminA: 30 },
  ingredients: [
    { item: 'Frozen banana',          qty: 1.5, unit: 'whole', aisle: 'Frozen' },
    { item: 'Peanut butter',          qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Cacao powder',           qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Vegan protein powder',   qty: 1,   unit: 'scoop', aisle: 'Pantry' },
    { item: 'Unsweetened soy milk',   qty: 1,   unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Rolled oats',            qty: 2,   unit: 'tbsp',  aisle: 'Grains & Bread' },
    { item: 'Sea salt',               qty: 0.25,unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Blend the soy milk, cacao, protein powder and oats first until there is no dry powder left anywhere.',
    'Add the frozen banana, peanut butter and salt, and blend until thick and glossy.',
    'The salt is not optional — without it the cocoa tastes flat and chalky.'
  ]
},
{
  id: 'v-s-5',
  name: 'Cocoa Date Energy Balls',
  diet: 'vegan', meal: 'snack', emoji: '🍫',
  time: 15, servings: 12, difficulty: 'Easy',
  blurb: 'Dates, oats, cocoa and almond butter blitzed and rolled. No baking, keeps for two weeks.',
  tags: ['No Cook', 'Meal Prep', 'Portable'],
  nutrition: { calories: 228, protein: 6, carbs: 28, fat: 10 },
  micros: { fiber: 5, sugar: 18, sodium: 60, potassium: 380, calcium: 60, iron: 1.8, vitaminC: 0, vitaminA: 2 },
  ingredients: [
    { item: 'Medjool dates',      qty: 16,  unit: 'whole', aisle: 'Produce' },
    { item: 'Rolled oats',        qty: 1.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Almond butter',      qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Cacao powder',       qty: 0.33,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Ground flaxseed',    qty: 3,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Vanilla extract',    qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Sea salt',           qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Sesame seeds',       qty: 3,   unit: 'tbsp',  aisle: 'Nuts & Seeds' }
  ],
  steps: [
    'Pit the dates. If they are at all dry, soak them in hot water for 10 minutes and drain well — dry dates will not bind and the mixture crumbles.',
    'Blitz the oats in a food processor to a coarse flour, then tip in everything else.',
    'Process until the mixture climbs the sides and clumps into a ball. It should hold when you squeeze a pinch; if not, add a teaspoon of water at a time.',
    'Roll into 12 balls, then roll each through the sesame seeds.',
    'Chill 30 minutes to firm up. Keeps 2 weeks refrigerated or 3 months frozen.'
  ]
},
{
  id: 'v-s-6',
  name: 'Roasted Red Pepper Hummus with Crudités',
  diet: 'vegan', meal: 'snack', emoji: '🥕',
  time: 15, servings: 6, difficulty: 'Easy',
  blurb: 'Properly smooth hummus — the trick is ice water and over-blending — with raw vegetables for dipping.',
  tags: ['No Cook', 'Meal Prep', 'High Fiber'],
  nutrition: { calories: 268, protein: 9, carbs: 26, fat: 14 },
  micros: { fiber: 8, sugar: 6, sodium: 420, potassium: 540, calcium: 110, iron: 2.8, vitaminC: 76, vitaminA: 620 },
  ingredients: [
    { item: 'Chickpeas',          qty: 2,   unit: 'can',   aisle: 'Pantry' },
    { item: 'Tahini',             qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Roasted red peppers',qty: 8,   unit: 'oz',    aisle: 'Pantry' },
    { item: 'Lemon',              qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Garlic',             qty: 2,   unit: 'clove', aisle: 'Produce' },
    { item: 'Ground cumin',       qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Smoked paprika',     qty: 1,   unit: 'tsp',   aisle: 'Spices & Herbs' },
    { item: 'Olive oil',          qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Carrot',             qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Cucumber',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Red bell pepper',    qty: 2,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Blend the tahini with the lemon juice and garlic alone for a full minute first. It will seize into a thick paste — that is exactly what you want, and it is the step that makes hummus fluffy rather than gritty.',
    'Add the drained chickpeas, drained roasted peppers, cumin, paprika and 1 tsp salt.',
    'Blend for 3–4 minutes, far longer than feels necessary, adding 3–5 tbsp of ice water in stages until it is pale and completely smooth.',
    'Spread into a bowl, swirl the surface with the back of a spoon and pool the olive oil in the well.',
    'Cut the carrot, cucumber and pepper into batons and serve alongside.'
  ]
},
{
  id: 'v-s-7',
  name: 'Chewy Trail Mix Granola Bars',
  diet: 'vegan', meal: 'snack', emoji: '🍯',
  time: 40, servings: 10, difficulty: 'Medium',
  blurb: 'Bars that hold together without being rock hard, because the syrup gets boiled to the right stage.',
  tags: ['Meal Prep', 'Portable', 'Freezer Friendly'],
  nutrition: { calories: 296, protein: 8, carbs: 34, fat: 14 },
  micros: { fiber: 5, sugar: 16, sodium: 95, potassium: 320, calcium: 70, iron: 2.0, vitaminC: 0, vitaminA: 2 },
  ingredients: [
    { item: 'Rolled oats',        qty: 2.5, unit: 'cup',   aisle: 'Grains & Bread' },
    { item: 'Almonds',            qty: 1,   unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Pumpkin seeds',      qty: 0.5, unit: 'cup',   aisle: 'Nuts & Seeds' },
    { item: 'Dried cranberries',  qty: 0.75,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Almond butter',      qty: 0.66,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Maple syrup',        qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Coconut oil',        qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Vanilla extract',    qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Sea salt',           qty: 0.5, unit: 'tsp',   aisle: 'Spices & Herbs' }
  ],
  steps: [
    'Heat the oven to 350°F (175°C). Toast the oats, almonds and pumpkin seeds on a sheet pan for 10 minutes, until they smell nutty. Chop the almonds roughly once cool.',
    'Line an 8×8 pan with parchment, leaving overhang on two sides so you can lift the slab out.',
    'Simmer the maple syrup, almond butter, coconut oil and salt in a saucepan for 2 minutes, stirring — let it bubble rather than just melt. Under-cooked syrup is why homemade bars fall apart.',
    'Off the heat, stir in the vanilla, then the toasted oats and nuts and the cranberries.',
    'Tip into the pan and press down HARD with a flat-bottomed glass. This is the difference between bars and granola.',
    'Chill 2 hours before lifting out and cutting. Store refrigerated.'
  ]
},
{
  id: 'v-s-8',
  name: 'Beet & Berry Recovery Smoothie',
  diet: 'vegan', meal: 'snack', emoji: '🫐',
  time: 5, servings: 2, difficulty: 'Easy',
  blurb: 'Cooked beet, mixed berries and tart cherry — earthy, deep purple, and genuinely refreshing after a hard session.',
  tags: ['Post-Workout', 'Quick', 'High Fiber'],
  nutrition: { calories: 310, protein: 22, carbs: 44, fat: 5 },
  micros: { fiber: 10, sugar: 28, sodium: 260, potassium: 1080, calcium: 400, iron: 3.6, vitaminC: 42, vitaminA: 60 },
  ingredients: [
    { item: 'Cooked beets',           qty: 6,   unit: 'oz',    aisle: 'Produce' },
    { item: 'Frozen mixed berries',   qty: 2,   unit: 'cup',   aisle: 'Frozen' },
    { item: 'Vegan protein powder',   qty: 1,   unit: 'scoop', aisle: 'Pantry' },
    { item: 'Unsweetened soy milk',   qty: 1.5, unit: 'cup',   aisle: 'Dairy Alternatives' },
    { item: 'Tart cherry juice',      qty: 0.5, unit: 'cup',   aisle: 'Pantry' },
    { item: 'Fresh ginger',           qty: 1,   unit: 'inch',  aisle: 'Produce' },
    { item: 'Lemon',                  qty: 0.5, unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Use pre-cooked vacuum-packed beets, not raw — raw beet stays gritty no matter how long you blend it.',
    'Blend the soy milk, cherry juice, protein powder and beets until smooth.',
    'Add the frozen berries, ginger and lemon juice and blend again until thick.',
    'The lemon lifts the earthiness of the beet; without it the whole thing tastes like soil.'
  ]
},

/* ------------------------------ pescatarian ------------------------------- */
{
  id: 'p-s-1',
  name: 'Smoked Salmon Cucumber Bites',
  diet: 'pescatarian', meal: 'snack', emoji: '🥒',
  time: 12, servings: 4, difficulty: 'Easy',
  blurb: 'Cucumber rounds topped with avocado, smoked salmon and dill. No bread, no dairy, no cooking.',
  tags: ['No Cook', 'Low Carb', 'Omega-3'],
  nutrition: { calories: 188, protein: 16, carbs: 8, fat: 10 },
  micros: { fiber: 4, sugar: 3, sodium: 640, potassium: 520, calcium: 40, iron: 1.2, vitaminC: 12, vitaminA: 50 },
  ingredients: [
    { item: 'Smoked salmon',      qty: 8,   unit: 'oz',    aisle: 'Seafood' },
    { item: 'Cucumber',           qty: 2,   unit: 'whole', aisle: 'Produce' },
    { item: 'Avocado',            qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Lemon',              qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Fresh dill',         qty: 3,   unit: 'tbsp',  aisle: 'Produce' },
    { item: 'Capers',             qty: 2,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Red onion',          qty: 0.25,unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Cut the cucumbers into thick coins, about ½ inch — thin slices bend and drop their topping.',
    'Mash the avocado with lemon juice, salt and pepper until smooth.',
    'Spoon or pipe a little avocado onto each round.',
    'Top with a folded ribbon of smoked salmon, a few capers, slivers of red onion and a dill frond.',
    'Assemble within an hour of serving; the cucumber weeps if it sits.'
  ]
},
{
  id: 'p-s-2',
  name: 'Spicy Tuna Cucumber Boats',
  diet: 'pescatarian', meal: 'snack', emoji: '🌶️',
  time: 12, servings: 3, difficulty: 'Easy',
  blurb: 'Sriracha tuna with vegan mayo and sesame, spooned into hollowed cucumber halves.',
  tags: ['No Cook', 'High Protein', 'Low Carb'],
  nutrition: { calories: 256, protein: 20, carbs: 12, fat: 14 },
  micros: { fiber: 3, sugar: 4, sodium: 520, potassium: 480, calcium: 40, iron: 1.4, vitaminC: 10, vitaminA: 40 },
  ingredients: [
    { item: 'Canned tuna in water',qty: 2,  unit: 'can',   aisle: 'Pantry' },
    { item: 'Cucumber',           qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Vegan mayonnaise',   qty: 3,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Sriracha',           qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Toasted sesame oil', qty: 1,   unit: 'tsp',   aisle: 'Pantry' },
    { item: 'Scallion',           qty: 3,   unit: 'whole', aisle: 'Produce' },
    { item: 'Avocado',            qty: 1,   unit: 'whole', aisle: 'Produce' },
    { item: 'Sesame seeds',       qty: 1,   unit: 'tbsp',  aisle: 'Nuts & Seeds' },
    { item: 'Lime',               qty: 1,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Halve the cucumbers lengthwise and scrape out the seeds with a teaspoon to make a channel.',
    'Drain the tuna thoroughly — press it against the lid — then flake it into a bowl.',
    'Mix with the vegan mayo, sriracha, sesame oil, sliced scallions and lime juice.',
    'Fold in the diced avocado last so it stays in pieces.',
    'Spoon into the cucumber channels and scatter with sesame seeds. Cut crosswise into short lengths to eat by hand.'
  ]
},

/* ------------------------- vegetarian & no restrictions ------------------- */
{
  id: 'o-s-1',
  name: 'Greek Yogurt Berry Smoothie',
  diet: 'vegetarian', meal: 'snack', emoji: '🥛',
  time: 5, servings: 2, difficulty: 'Easy',
  blurb: 'Thick, tangy and high in protein without any powder. Greek yogurt does all the work.',
  tags: ['Quick', 'High Protein', 'No Cook'],
  nutrition: { calories: 310, protein: 24, carbs: 42, fat: 5 },
  micros: { fiber: 6, sugar: 32, sodium: 110, potassium: 720, calcium: 420, iron: 1.2, vitaminC: 38, vitaminA: 60 },
  ingredients: [
    { item: 'Greek yogurt (2%)',      qty: 1.5, unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Frozen mixed berries',   qty: 2,   unit: 'cup',   aisle: 'Frozen' },
    { item: 'Frozen banana',          qty: 1,   unit: 'whole', aisle: 'Frozen' },
    { item: 'Whole milk',             qty: 0.75,unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Honey',                  qty: 1,   unit: 'tbsp',  aisle: 'Pantry' },
    { item: 'Vanilla extract',        qty: 0.5, unit: 'tsp',   aisle: 'Pantry' }
  ],
  steps: [
    'Blend the milk, yogurt, honey and vanilla until smooth.',
    'Add the frozen fruit and blend again, stopping to scrape down once.',
    'Keep it thick — if it will not move, nudge it with a spoonful of milk rather than a pour.'
  ]
},
{
  id: 'o-s-2',
  name: 'Buffalo Chicken Dip',
  diet: 'omnivore', meal: 'snack', emoji: '🍗',
  time: 35, servings: 8, difficulty: 'Easy',
  blurb: 'Shredded chicken, hot sauce and melted cheese, baked until bubbling. Party food, unapologetically.',
  tags: ['Crowd Pleaser', 'Low Carb', 'High Protein'],
  nutrition: { calories: 294, protein: 22, carbs: 6, fat: 20 },
  micros: { fiber: 1, sugar: 3, sodium: 1080, potassium: 320, calcium: 220, iron: 0.9, vitaminC: 8, vitaminA: 140 },
  ingredients: [
    { item: 'Cooked shredded chicken', qty: 3, unit: 'cup',   aisle: 'Meat' },
    { item: 'Cream cheese',       qty: 8,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Buffalo hot sauce',  qty: 0.66,unit: 'cup',   aisle: 'Pantry' },
    { item: 'Greek yogurt (2%)',  qty: 0.5, unit: 'cup',   aisle: 'Dairy & Eggs' },
    { item: 'Sharp cheddar',      qty: 6,   unit: 'oz',    aisle: 'Dairy & Eggs' },
    { item: 'Scallion',           qty: 4,   unit: 'whole', aisle: 'Produce' },
    { item: 'Celery',             qty: 6,   unit: 'stalk', aisle: 'Produce' },
    { item: 'Carrot',             qty: 4,   unit: 'whole', aisle: 'Produce' }
  ],
  steps: [
    'Heat the oven to 350°F (175°C). Let the cream cheese come to room temperature — cold cream cheese will stay in lumps no matter how hard you beat it.',
    'Beat the cream cheese with the yogurt and buffalo sauce until completely smooth.',
    'Fold in the shredded chicken and half the cheddar.',
    'Spread into a baking dish, top with the remaining cheddar, and bake 22–25 minutes until bubbling at the edges.',
    'Rest 5 minutes, scatter with scallions, and serve with celery and carrot sticks.'
  ]
}

];
