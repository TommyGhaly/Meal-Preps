# Meal Prep — Recipe Cookbook & Weekly Planner

A local, offline recipe cookbook with full nutrition data, a week planner, and an
automatic shopping list. No build step, no dependencies, no server required.

## Running it

**Just double-click `index.html`.** It opens in your browser and works.

If you'd rather serve it over HTTP (e.g. to use it from your phone on the same
Wi-Fi), run:

```bash
cd "/Users/tommyghaly/Desktop/Meal Preps" && python3 -m http.server 8123
```

then open <http://localhost:8123>.

## What's in it

**86 recipes** across four categories — **Breakfast, Lunch, Dinner and
Snacks & Drinks**. By diet: 32 vegan, 25 pescatarian, 25 unrestricted and 4
vegetarian.

The Snacks & Drinks section holds smoothies, protein shakes, a mango lassi,
energy balls, granola bars, hummus and dips — smaller portions than a meal, and
they get their own slot in the week planner (so the grid is 7 days × 4 = 28
slots).

### What "pescatarian" means here

**Vegan plus seafood — no dairy, no eggs.** That is stricter than the usual
definition, and the filtering enforces it: nothing in the Pescatarian tab
contains milk, cheese, yogurt, butter, cream or eggs. A recipe is checked
against that rule, not just labelled.

A consequence: dishes that are vegetarian but not vegan (shakshuka with feta, a
yogurt parfait, scrambled eggs) carry a `vegetarian` label and appear **only**
under No Restrictions. They are still in the book — they just are not
pescatarian by this definition.

### Cookbook tab
- **A photo of every dish** on each card, plus in the recipe page, the planner
  and the recipe picker.
- **Time to make** and a **difficulty score** are shown on the photo of every
  card — the difficulty is a 3-bar meter (green Easy / amber Medium / pink Hard)
  so you can scan for a quick weeknight recipe at a glance.
- Three diet tabs. The filtering is *inclusive*: **Vegan** shows only vegan
  (32), **Pescatarian** shows pescatarian **+** vegan (57, all dairy- and
  egg-free), **No Restrictions** shows everything (86).
- Recipes are grouped into Breakfast / Lunch / Dinner / Snacks & Drinks
  sections, with chips to narrow to one category.
- Search covers recipe names, descriptions, tags **and ingredients** — so
  "tahini" or "shrimp" finds the right things.
- Sort by calories, protein, cook time (fastest or longest), **difficulty
  (easiest or hardest first)**, or name.
- Each card shows an animated calorie ring and protein/carb/fat bars.

### Recipe detail
- Full-width dish photo with the title over it.
- A key-facts row calling out **time to make**, **difficulty**, servings and
  step count.
- Animated macro donut with each macro's share of total calories.
- Eight micronutrients (fiber, sugars, sodium, potassium, calcium, iron,
  vitamin C, vitamin A) with % of daily value.
- Full ingredient list with a **servings scaler** — quantities recalculate live.
- Numbered method steps.

### Week Plan tab
- 7 days × 4 slots (breakfast, lunch, dinner, snack). Click an empty slot to
  pick a recipe, or use **Surprise me** to fill the whole week at random from
  the current diet tab.
- Drag meals between days to rearrange (dropping onto a filled slot swaps them).
- Click the `×1` badge on a meal to cycle how many portions you're cooking
  (1→2→3→4). Calories and the shopping list update accordingly.
- Dashboard: animated daily-calorie ring against an editable goal, weekly macro
  split donut, and micronutrient bars showing daily averages vs. daily value
  (sodium turns red when you go over).
- **Totals table** — exactly how much of each macro and micronutrient the week
  gives you: grams, share of total calories, and calories from each macro.
  Switch between **whole week**, **per day**, and **per meal** with one click.
  Each day column also shows its own calories and P/C/F underneath the day name.

  Note that `% daily value` is always computed per day (week total ÷ 7), no
  matter which basis you're viewing — a "daily value" against a week's worth of
  food would be meaningless.

### Shopping tab
- Built automatically from the week plan, grouped by supermarket aisle.
- Quantities are **combined across recipes and across units** — if one recipe
  wants ¾ lb of potatoes and another wants 5 oz, you get one line for 1.1 lb.
- Discrete items round up, because you can't buy ⅞ of an avocado.
- Check items off as you shop (with a progress bar), copy the list as text, or
  print it — the print stylesheet strips everything but the list.

Everything you do saves to the browser's local storage automatically, so your
week and your checked-off items survive a refresh.

## Dark mode / light mode

The button at the top right of the header switches between them. It **starts in
dark mode**, remembers your choice, and applies it before the page paints, so
you never get a flash of the wrong theme.

Both themes share one layout and one design language — warm neutral ground, a
single rust accent, and the photographs carrying all the colour. Display type is
Fraunces (serif), UI type is Inter.

Every colour in the app is a CSS custom property declared in the first 70 lines
of `styles.css`: `:root` holds the light values, `[data-theme="dark"]` overrides
them. Nothing else in the stylesheet hard-codes a colour, so restyling either
theme means editing that one block. Text/background pairs in both themes were
checked against WCAG AA (body text clears 15:1; the lowest, small muted labels,
clears 4.7:1).

Printing always uses the light palette regardless of your theme — printing
cream-on-charcoal wastes ink and comes out unreadable.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All styling, animations and print rules |
| `app.js` | Filtering, planner, shopping list, charts, persistence |
| `data/recipes.js` | The recipe database — edit this to add your own |
| `data/photos.js` | Photo filename + credit for each recipe |
| `images/` | The 86 dish photos (~16 MB), stored locally so it works offline |

## Photos and licensing

All 86 dish photos are real photographs from **Wikimedia Commons**, downloaded
into `images/` so the site works with no internet connection. No photo is used
for more than one recipe. Each one is used
under its Creative Commons license (CC0, CC BY, or CC BY-SA), and every recipe
page shows a credit line naming the photo, the photographer, the license, and a
link back to the source. `data/photos.js` holds that metadata.

A few photos are close matches rather than the exact dish — Commons doesn't have
a photograph of, say, this specific harissa cauliflower recipe, so it uses a
roasted-cauliflower photo. To swap one out, drop your own image into `images/`
and point the recipe's entry in `data/photos.js` at it.

## Adding your own recipes

Append an object to the `RECIPES` array in `data/recipes.js`:

```js
{
  id: 'unique-id',
  name: 'Recipe Name',
  diet: 'vegan',            // 'vegan' | 'pescatarian' | 'vegetarian' | 'omnivore'
                            // 'pescatarian' must be dairy-free and egg-free
  meal: 'dinner',           // 'breakfast' | 'lunch' | 'dinner' | 'snack'
  emoji: '🍲',
  time: 30,                 // minutes — shown as the "time to make" badge
  servings: 4,              // servings the ingredient quantities below make
  difficulty: 'Easy',       // 'Easy' | 'Medium' | 'Hard' — drives the difficulty meter
  blurb: 'One-line description shown on the card.',
  tags: ['Quick', 'High Protein'],
  nutrition: { calories: 500, protein: 30, carbs: 45, fat: 20 },   // per serving
  micros: { fiber: 8, sugar: 6, sodium: 600, potassium: 900,
            calcium: 200, iron: 4, vitaminC: 30, vitaminA: 400 },  // per serving
  ingredients: [
    { item: 'Olive oil', qty: 2, unit: 'tbsp', aisle: 'Pantry' }   // for the whole recipe
  ],
  steps: ['First step.', 'Second step.']
}
```

**Units** that combine automatically: `tsp`/`tbsp`/`cup` and `oz`/`lb`. Count
units (`whole`, `can`, `clove`, `slice`, `sheet`, `head`, `bunch`, `loaf`,
`sprig`, `stalk`, `scoop`, `inch`) are kept as-is and rounded up on the list.

**Aisles** (used for shopping-list grouping, in shopping order): Produce, Meat,
Seafood, Dairy & Eggs, Dairy Alternatives, Grains & Bread, Frozen, Pantry,
Nuts & Seeds, Spices & Herbs.

## A note on the nutrition numbers

The per-serving macros and micronutrients are researched estimates for typical
ingredient amounts, not lab measurements. They're consistent and good enough for
planning and tracking, but don't treat them as clinical values.
