// Sample products. Prices, ingredients and storage times are made up for this concept.
// has: what the product contains, used by the dietary filters.  is: words a shopping list item can use for it.
const P = [
  ['eggs', 'Eggs, 12 ct', 3.49, 'Dairy and eggs', 'Fridge, about 4 weeks', 'Eggs', ['egg'], ['egg'], 'breakfast baking', ['bread', 'spinach']],
  ['bread', 'Sourdough loaf', 4.29, 'Bread and grains', 'Counter, about 5 days', 'Wheat flour, water, salt', ['wheat'], ['bread', 'sourdough', 'loaf'], 'toast sandwich bakery', ['avocado', 'peanutbutter']],
  ['gfbread', 'Gluten-free bread', 5.99, 'Bread and grains', 'Freezer, about 3 months', 'Rice flour, tapioca starch, eggs', ['egg'], ['bread', 'gluten-free bread', 'loaf'], 'toast sandwich bakery', ['avocado', 'peanutbutter']],
  ['bananas', 'Bananas, bunch', 1.29, 'Produce', 'Counter, about 5 days', 'Bananas', [], ['banana'], 'fruit breakfast', ['peanutbutter', 'cocoyogurt']],
  ['ramen', 'Ramen noodles', 2.49, 'Bread and grains', 'Pantry, about 12 months', 'Wheat flour, palm oil, salt', ['wheat'], ['noodle', 'ramen'], 'soup dinner', ['eggs', 'spinach']],
  ['ricenoodles', 'Rice noodles', 2.79, 'Bread and grains', 'Pantry, about 12 months', 'Rice flour, water', [], ['noodle', 'rice noodle'], 'pad thai dinner gluten', ['carrots', 'peanutbutter']],
  ['gfpasta', 'Gluten-free pasta', 3.29, 'Bread and grains', 'Pantry, about 12 months', 'Corn flour, rice flour', [], ['pasta', 'noodle', 'spaghetti'], 'dinner', ['sauce', 'spinach']],
  ['spaghetti', 'Spaghetti', 1.79, 'Bread and grains', 'Pantry, about 24 months', 'Durum wheat semolina', ['wheat'], ['pasta', 'noodle', 'spaghetti'], 'dinner', ['sauce', 'cheddar']],
  ['tomatoes', 'Tomatoes, 1 lb', 2.99, 'Produce', 'Counter, about 1 week', 'Tomatoes', [], ['tomato'], 'vegetable salad', ['avocado', 'spinach']],
  ['oatmilk', 'Oat milk, 64 oz', 4.49, 'Dairy and eggs', 'Fridge, about 7 days open', 'Water, oats, sunflower oil, salt', ['oats'], ['milk', 'oat milk'], 'dairy free drink breakfast', ['cereal', 'bananas']],
  ['lfmilk', 'Lactose-free milk', 4.79, 'Dairy and eggs', 'Fridge, about 7 days open', 'Milk, lactase enzyme', ['milk'], ['milk', 'lactose-free milk'], 'drink breakfast', ['cereal', 'bananas']],
  ['milk', '2% milk, 1 gal', 3.39, 'Dairy and eggs', 'Fridge, about 7 days open', 'Milk, vitamin D', ['milk', 'lactose'], ['milk', '2% milk'], 'drink breakfast', ['cereal', 'cookies']],
  ['yogurt', 'Strawberry yogurt', 5.29, 'Dairy and eggs', 'Fridge, about 2 weeks', 'Milk, strawberries, sugar, cultures', ['milk', 'lactose'], ['yogurt'], 'breakfast snack dessert', ['bananas', 'cereal']],
  ['cocoyogurt', 'Coconut yogurt', 5.79, 'Dairy and eggs', 'Fridge, about 2 weeks', 'Coconut milk, tapioca starch, cultures', [], ['yogurt', 'coconut yogurt'], 'dairy free breakfast snack dessert', ['bananas', 'apples']],
  ['cheddar', 'Cheddar, 8 oz', 4.19, 'Dairy and eggs', 'Fridge, about 4 weeks', 'Milk, salt, cultures, enzymes', ['milk', 'lactose'], ['cheese', 'cheddar'], 'snack sandwich', ['bread', 'apples']],
  ['chicken', 'Chicken breast, 1 lb', 7.49, 'Meals and protein', 'Fridge, about 2 days', 'Chicken', ['meat'], ['chicken', 'chicken breast'], 'meat dinner protein', ['potatoes', 'carrots']],
  ['potatoes', 'Potatoes, 5 lb', 3.79, 'Produce', 'Cool cupboard, about 4 weeks', 'Potatoes', [], ['potato'], 'vegetable dinner', ['chicken', 'spinach']],
  ['carrots', 'Baby carrots, 1 lb', 1.99, 'Produce', 'Fridge, about 3 weeks', 'Carrots', [], ['carrot', 'baby carrot'], 'vegetable snack', ['chicken', 'potatoes']],
  ['spinach', 'Spinach, 10 oz', 2.99, 'Produce', 'Fridge, about 5 days', 'Spinach', [], ['spinach', 'greens'], 'vegetable salad lettuce', ['eggs', 'tomatoes']],
  ['apples', 'Apples, 3 lb', 3.99, 'Produce', 'Fridge, about 4 weeks', 'Apples', [], ['apple'], 'fruit snack', ['peanutbutter', 'cheddar']],
  ['avocado', 'Avocado', 1.25, 'Produce', 'Counter, about 3 days', 'Avocado', [], ['avocado'], 'fruit vegetable toast', ['bread', 'tomatoes']],
  ['peanutbutter', 'Peanut butter', 3.59, 'Snacks and dessert', 'Pantry, about 3 months open', 'Peanuts, salt', ['peanuts'], ['peanut butter'], 'spread sandwich', ['bread', 'bananas']],
  ['sauce', 'Tomato basil sauce', 2.69, 'Meals and protein', 'Fridge, about 5 days open', 'Tomatoes, olive oil, basil, garlic', [], ['sauce', 'pasta sauce', 'tomato sauce'], 'dinner jar', ['gfpasta', 'spaghetti']],
  ['rice', 'White rice, 2 lb', 3.19, 'Bread and grains', 'Pantry, about 2 years', 'Rice', [], ['rice'], 'dinner', ['chicken', 'carrots']],
  ['granola', 'Almond granola bars', 3.99, 'Snacks and dessert', 'Pantry, about 6 months', 'Oats, almonds, honey', ['oats', 'almonds', 'honey'], ['granola bar', 'granola'], 'snack breakfast', ['apples', 'yogurt']],
  ['cereal', 'Honey almond cereal', 4.39, 'Bread and grains', 'Pantry, about 2 months open', 'Corn, wheat, almonds, honey', ['wheat', 'almonds', 'honey'], ['cereal'], 'breakfast', ['oatmilk', 'bananas']],
  ['potpie', 'Chicken pot pie', 4.99, 'Meals and protein', 'Freezer, about 6 months', 'Wheat flour, chicken, milk, peas', ['wheat', 'milk', 'lactose', 'meat'], ['pot pie', 'chicken pot pie'], 'frozen dinner', ['spinach', 'carrots']],
  ['dfpotpie', 'Dairy-free pot pie', 5.49, 'Meals and protein', 'Freezer, about 6 months', 'Wheat flour, chicken, oat cream, peas', ['wheat', 'oats', 'meat'], ['pot pie', 'chicken pot pie'], 'frozen dinner', ['spinach', 'carrots']],
  ['icecream', 'Vanilla ice cream', 4.99, 'Snacks and dessert', 'Freezer, about 2 months', 'Milk, cream, sugar, vanilla', ['milk', 'lactose'], ['ice cream'], 'dessert frozen', ['cookies', 'bananas']],
  ['dficecream', 'Dairy-free ice cream', 5.99, 'Snacks and dessert', 'Freezer, about 2 months', 'Coconut milk, sugar, vanilla', [], ['ice cream'], 'dessert frozen vanilla', ['brownies', 'bananas']],
  ['cookies', 'Chocolate chip cookies', 3.49, 'Snacks and dessert', 'Pantry, about 2 weeks', 'Wheat flour, butter, chocolate, walnuts', ['wheat', 'milk', 'lactose', 'walnuts'], ['cookie'], 'dessert bakery', ['milk', 'icecream']],
  ['brownies', 'Gluten-free brownies', 5.49, 'Snacks and dessert', 'Counter, about 5 days', 'Rice flour, cocoa, eggs, sugar', ['egg'], ['brownie'], 'dessert bakery chocolate', ['dficecream', 'oatmilk']]
].map(([id, name, price, cat, keep, made, has, is, words, pairs]) => ({ id, name, price, cat, keep, made, has, is, words, pairs }));

const DIETS = {
  lactose: { name: 'Lactose-free', no: ['lactose'], about: 'Contains no lactose. It can still contain milk protein, so it is not the same as dairy-free.' },
  gluten: { name: 'Gluten-free', no: ['wheat', 'oats'], about: 'Contains no wheat, barley or rye. Oats are left out too, unless they are certified.' },
  vegan: { name: 'Vegan', no: ['milk', 'egg', 'meat', 'honey'], about: 'Contains no meat, dairy, eggs or honey.' },
  peanut: { name: 'Peanut-free', no: ['peanuts'], nut: true, about: 'Peanuts are not an ingredient.' },
  almond: { name: 'Almond-free', no: ['almonds'], nut: true, about: 'Almonds are not an ingredient.' },
  walnut: { name: 'Walnut-free', no: ['walnuts'], nut: true, about: 'Walnuts are not an ingredient.' }
};
const CATS = ['Produce', 'Dairy and eggs', 'Bread and grains', 'Meals and protein', 'Snacks and dessert'];
const FREE_AT = 35, FEE = 6.99;
