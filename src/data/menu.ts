export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  subcategory: string;
  isVeg: boolean;
  isJain?: boolean;
  isVegan?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  allergens?: string[];
  calories?: number;
  prepTime?: number;
  popularity?: number;
  badges?: ('bestseller' | 'favorite' | 'recommended' | 'new' | 'chef-special')[];
  ingredients?: string[];
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  subcategories: string[];
  image?: string;
}

export const menuCategories: MenuCategory[] = [
  { id: 'starters', name: 'Starters', icon: '🍢', description: 'Begin your culinary journey', subcategories: ['Vegetarian Starters', 'Jain Starters', 'Non-Vegetarian Starters', 'Premium Appetizers', 'Sharing Platters'] },
  { id: 'soups', name: 'Soups', icon: '🍜', description: 'Warm & comforting bowls', subcategories: ['Veg Soups', 'Jain Soups', 'Non-Veg Soups', 'Seasonal Soups'] },
  { id: 'salads', name: 'Salads', icon: '🥗', description: 'Fresh & wholesome greens', subcategories: ['Healthy Salads', 'Protein Salads', 'Signature Salads', 'Jain Salads'] },
  { id: 'main-course', name: 'Main Course', icon: '🍽️', description: 'The heart of fine dining', subcategories: ['Vegetarian Main Course', 'Jain Main Course', 'Non-Vegetarian Main Course', 'Regional Specialties', 'International Cuisine', 'Chef Specials'] },
  { id: 'indian', name: 'Indian Cuisine', icon: '🍛', description: 'Authentic flavors of India', subcategories: ['North Indian', 'South Indian', 'Punjabi Specialties', 'Gujarati Dishes', 'Rajasthani Dishes', 'Jain Indian Menu'] },
  { id: 'continental', name: 'Continental', icon: '🥘', description: 'European elegance', subcategories: ['Italian', 'Mediterranean', 'European', 'American Classics'] },
  { id: 'asian', name: 'Asian Cuisine', icon: '🥢', description: 'Oriental masterpieces', subcategories: ['Chinese', 'Thai', 'Japanese', 'Korean', 'Asian Fusion'] },
  { id: 'pizzas-pastas', name: 'Pizzas & Pastas', icon: '🍕', description: 'Italian artisan creations', subcategories: ['Vegetarian', 'Jain', 'Non-Veg', 'Signature Creations'] },
  { id: 'burgers-sandwiches', name: 'Burgers & Sandwiches', icon: '🍔', description: 'Gourmet handheld indulgence', subcategories: ['Gourmet Burgers', 'Premium Sandwiches', 'Vegetarian Options', 'Jain Options'] },
  { id: 'beverages', name: 'Beverages', icon: '🥤', description: 'Refreshing elixirs', subcategories: ['Fresh Juices', 'Mocktails', 'Soft Drinks', 'Energy Drinks', 'Cold Beverages', 'Hot Beverages'] },
  { id: 'coffee-bar', name: 'Coffee Bar', icon: '☕', description: 'Artisan coffee experiences', subcategories: ['Espresso', 'Cappuccino', 'Latte', 'Americano', 'Signature Coffee Collection'] },
  { id: 'tea-collection', name: 'Tea Collection', icon: '🍵', description: 'Curated tea selections', subcategories: ['Premium Teas', 'Herbal Teas', 'Green Teas', 'International Tea Selection'] },
  { id: 'cocktails', name: 'Cocktails', icon: '🍸', description: 'Premium mixology art', subcategories: ['Signature Cocktails', 'Classic Cocktails', 'Premium Mixology Collection'] },
  { id: 'mocktails', name: 'Mocktails', icon: '🍹', description: 'Alcohol-free sophistication', subcategories: ['Fresh Fruit Mocktails', 'Signature Mocktails', 'Seasonal Mocktails'] },
  { id: 'desserts', name: 'Desserts', icon: '🍰', description: 'Sweet finales', subcategories: ['Cakes', 'Pastries', 'Ice Creams', 'Premium Desserts', 'Jain Desserts', 'Signature Sweet Collection'] },
  { id: 'kids-menu', name: 'Kids Menu', icon: '🧒', description: 'Little gourmand delights', subcategories: ['Child-Friendly Meals', 'Healthy Options', 'Mini Desserts'] },
  { id: 'healthy-menu', name: 'Healthy Menu', icon: '💚', description: 'Nourish & thrive', subcategories: ['Low-Calorie Options', 'Vegan Menu', 'Gluten-Free Selection', 'Organic Dishes'] },
  { id: 'chef-signature', name: "Chef's Signature", icon: '👨‍🍳', description: 'Exclusive culinary artistry', subcategories: ['Exclusive Dishes', 'Limited Edition Creations', 'Seasonal Recommendations'] },
  { id: 'combos', name: 'Combo Offers', icon: '🎁', description: 'Curated dining experiences', subcategories: ['Family Meals', 'Couple Specials', 'Lunch Combos', 'Dinner Combos'] },
];

const generateItems = (categoryId: string, subcategories: string[]): MenuItem[] => {
  const items: MenuItem[] = [];
  const itemData: Record<string, { name: string; desc: string; price: number; veg: boolean; jain?: boolean; vegan?: boolean; spice?: 0|1|2|3; cal?: number; prep?: number; pop?: number; badges?: MenuItem['badges']; allergens?: string[]; ingredients?: string[] }[]> = {
    'starters': [
      { name: 'Truffle Mushroom Crostini', desc: 'Wild mushroom medley on artisan sourdough with truffle oil', price: 520, veg: true, cal: 280, badges: ['bestseller'], spice: 1, ingredients: ['Sourdough', 'Wild Mushrooms', 'Truffle Oil', 'Parmesan'] },
      { name: 'Paneer Tikka Royale', desc: 'Cottage cheese marinated in tandoori spices, chargrilled to perfection', price: 480, veg: true, jain: true, cal: 320, badges: ['favorite', 'recommended'], spice: 2 },
      { name: 'Crispy Lotus Stem', desc: 'Golden fried lotus stem with Kashmiri chili dust', price: 440, veg: true, vegan: true, cal: 220, spice: 2, badges: ['new'] },
      { name: 'Tandoori Chicken Supreme', desc: 'Premium chicken leg piece in aromatic tandoori marinade', price: 680, veg: false, cal: 450, badges: ['bestseller'], spice: 2 },
      { name: 'Seekh Kebab Platter', desc: 'Charcoal-grilled lamb seekh with mint chutney', price: 720, veg: false, cal: 480, spice: 2 },
      { name: 'Dahi Ke Kebab', desc: 'Silky hung curd kebabs with cashew crust', price: 460, veg: true, cal: 260, badges: ['chef-special'], spice: 1 },
      { name: 'Amritsari Fish Fry', desc: 'Crispy battered fish with Punjabi spices', price: 640, veg: false, cal: 380, spice: 2, badges: ['favorite'] },
      { name: 'Jain Stuffed Mushrooms', desc: 'Button mushrooms stuffed with Jain herb filling', price: 420, veg: true, jain: true, vegan: true, cal: 200, spice: 1 },
    ],
    'soups': [
      { name: 'Thai Coconut Lemongrass', desc: 'Fragrant coconut broth with lemongrass and galangal', price: 380, veg: true, vegan: true, cal: 180, badges: ['bestseller'], spice: 1 },
      { name: 'Lobster Bisque', desc: 'Creamy lobster soup finished with brandy and crème fraîche', price: 780, veg: false, cal: 320, badges: ['chef-special'] },
      { name: 'Wild Mushroom Cappuccino', desc: 'Velvety mushroom soup served as a frothy cappuccino', price: 420, veg: true, cal: 200, badges: ['recommended'] },
      { name: 'Tom Yum Goong', desc: 'Spicy Thai shrimp soup with kaffir lime', price: 580, veg: false, cal: 220, spice: 3, badges: ['favorite'] },
      { name: 'Jain Sweet Corn Soup', desc: 'Sweet corn broth with garden vegetables', price: 320, veg: true, jain: true, vegan: true, cal: 150 },
      { name: 'Roasted Tomato Basil', desc: 'Fire-roasted tomatoes with fresh basil and olive oil', price: 360, veg: true, vegan: true, cal: 160, badges: ['new'] },
    ],
    'salads': [
      { name: 'Burrata & Heirloom Tomato', desc: 'Creamy burrata with heritage tomatoes and aged balsamic', price: 620, veg: true, cal: 340, badges: ['bestseller'] },
      { name: 'Grilled Chicken Caesar', desc: 'Romaine hearts with chargrilled chicken and parmesan crisps', price: 580, veg: false, cal: 380, badges: ['favorite'] },
      { name: 'Quinoa Power Bowl', desc: 'Organic quinoa with avocado, edamame and tahini dressing', price: 520, veg: true, vegan: true, cal: 420, badges: ['recommended', 'new'] },
      { name: 'Jain Garden Fresh', desc: 'Seasonal greens with Jain-compliant citrus vinaigrette', price: 380, veg: true, jain: true, vegan: true, cal: 180 },
    ],
    'main-course': [
      { name: 'Dal Makhani', desc: 'Black lentils slow-cooked overnight with butter and cream', price: 520, veg: true, cal: 480, badges: ['bestseller', 'favorite'], spice: 1 },
      { name: 'Butter Chicken', desc: 'Tender chicken in velvety tomato-butter gravy', price: 680, veg: false, cal: 560, badges: ['bestseller'], spice: 1 },
      { name: 'Paneer Lababdar', desc: 'Cottage cheese in rich cashew-tomato gravy', price: 560, veg: true, jain: true, cal: 440, spice: 1, badges: ['recommended'] },
      { name: 'Lamb Rogan Josh', desc: 'Kashmiri aromatic lamb curry with whole spices', price: 820, veg: false, cal: 580, spice: 2, badges: ['chef-special'] },
      { name: 'Truffle Risotto', desc: 'Arborio rice with black truffle and aged parmesan', price: 780, veg: true, cal: 520, badges: ['new'] },
      { name: 'Grilled Sea Bass', desc: 'Pan-seared sea bass with lemon butter sauce', price: 980, veg: false, cal: 380, badges: ['chef-special'] },
    ],
    'indian': [
      { name: 'Shahi Paneer', desc: 'Royal cottage cheese curry with saffron cream', price: 540, veg: true, jain: true, cal: 460, spice: 1, badges: ['bestseller'] },
      { name: 'Hyderabadi Biryani', desc: 'Fragrant basmati rice layered with spiced lamb', price: 780, veg: false, cal: 680, spice: 2, badges: ['bestseller', 'favorite'] },
      { name: 'Dosa Platter', desc: 'Crispy rice crepe with sambar and coconut chutneys', price: 420, veg: true, vegan: true, cal: 380, spice: 1 },
      { name: 'Sarson Ka Saag', desc: 'Punjabi mustard greens with makki di roti', price: 480, veg: true, cal: 420, spice: 1, badges: ['recommended'] },
      { name: 'Dal Baati Churma', desc: 'Rajasthani lentils with wheat balls and sweet crumble', price: 520, veg: true, cal: 580 },
      { name: 'Jain Thali Special', desc: 'Complete Jain meal with 8 accompaniments', price: 680, veg: true, jain: true, vegan: true, cal: 720, badges: ['chef-special'] },
    ],
    'continental': [
      { name: 'Osso Buco', desc: 'Braised lamb shanks with gremolata and saffron risotto', price: 1200, veg: false, cal: 620, badges: ['chef-special'] },
      { name: 'Ratatouille Niçoise', desc: 'Provençal vegetable stew with fresh herbs', price: 580, veg: true, vegan: true, cal: 320, badges: ['new'] },
      { name: 'Chicken Cordon Bleu', desc: 'Stuffed chicken breast with ham and Swiss cheese', price: 820, veg: false, cal: 580, badges: ['favorite'] },
      { name: 'Classic Margherita DOP', desc: 'San Marzano tomatoes, buffalo mozzarella, fresh basil', price: 640, veg: true, cal: 480, badges: ['bestseller'] },
    ],
    'asian': [
      { name: 'Pad Thai Royal', desc: 'Premium rice noodles with tiger prawns and tamarind', price: 720, veg: false, cal: 480, spice: 2, badges: ['bestseller'] },
      { name: 'Sushi Platter', desc: 'Chef selection of 12 premium nigiri and maki rolls', price: 1400, veg: false, cal: 520, badges: ['chef-special', 'recommended'] },
      { name: 'Korean BBQ Platter', desc: 'Marinated bulgogi with banchan and steamed rice', price: 980, veg: false, cal: 620, spice: 2 },
      { name: 'Dim Sum Basket', desc: 'Assorted steamed dumplings with dipping sauces', price: 580, veg: true, cal: 340, badges: ['favorite'] },
      { name: 'Thai Green Curry', desc: 'Fragrant coconut curry with seasonal vegetables', price: 560, veg: true, vegan: true, cal: 380, spice: 2, badges: ['recommended'] },
    ],
    'pizzas-pastas': [
      { name: 'Truffle Mushroom Pizza', desc: 'Wild mushrooms, truffle oil, fontina cheese on sourdough base', price: 780, veg: true, cal: 560, badges: ['bestseller'] },
      { name: 'Lobster Ravioli', desc: 'Handmade ravioli stuffed with lobster in saffron cream', price: 980, veg: false, cal: 480, badges: ['chef-special'] },
      { name: 'Penne Arrabbiata', desc: 'Al dente penne in fiery tomato sauce with fresh chili', price: 480, veg: true, vegan: true, cal: 380, spice: 2 },
      { name: 'Jain Margherita', desc: 'Classic pizza adapted with Jain-compliant ingredients', price: 520, veg: true, jain: true, cal: 440, badges: ['new'] },
    ],
    'burgers-sandwiches': [
      { name: 'Wagyu Beef Burger', desc: 'Premium wagyu patty with aged cheddar and truffle aioli', price: 980, veg: false, cal: 720, badges: ['chef-special', 'bestseller'] },
      { name: 'Truffle Mushroom Burger', desc: 'Portobello and wild mushroom patty with Swiss cheese', price: 620, veg: true, cal: 520, badges: ['favorite'] },
      { name: 'Grilled Chicken Club', desc: 'Triple-decker with grilled chicken, bacon, and avocado', price: 580, veg: false, cal: 580 },
      { name: 'Jain Veg Burger', desc: 'Spiced potato patty with Jain-friendly sauces', price: 420, veg: true, jain: true, vegan: true, cal: 380, badges: ['new'] },
    ],
    'beverages': [
      { name: 'Cold Pressed Orange', desc: 'Freshly cold-pressed Valencia oranges', price: 280, veg: true, vegan: true, cal: 120, badges: ['bestseller'] },
      { name: 'Passion Fruit Mojito', desc: 'Fresh passion fruit with mint and lime', price: 380, veg: true, vegan: true, cal: 140, badges: ['favorite'] },
      { name: 'Mango Lassi', desc: 'Creamy yogurt smoothie with Alphonso mango', price: 320, veg: true, cal: 280 },
      { name: 'Fresh Lime Soda', desc: 'Classic fresh lime with sparkling soda', price: 180, veg: true, vegan: true, cal: 60 },
    ],
    'coffee-bar': [
      { name: 'Single Origin Espresso', desc: 'Ethiopian Yirgacheffe single shot', price: 280, veg: true, vegan: true, cal: 5, badges: ['bestseller'] },
      { name: 'Flat White', desc: 'Double ristretto with microfoam milk', price: 340, veg: true, cal: 120, badges: ['favorite'] },
      { name: 'Caramel Macchiato', desc: 'Vanilla, espresso, caramel drizzle with steamed milk', price: 380, veg: true, cal: 220, badges: ['recommended'] },
      { name: 'Affogato', desc: 'Vanilla gelato drowned in hot espresso', price: 420, veg: true, cal: 280, badges: ['chef-special'] },
      { name: 'Signature Gold Latte', desc: 'Turmeric latte with edible gold flakes', price: 480, veg: true, cal: 180, badges: ['new', 'chef-special'] },
    ],
    'tea-collection': [
      { name: 'Darjeeling First Flush', desc: 'Premium first flush Darjeeling tea', price: 320, veg: true, vegan: true, cal: 2, badges: ['bestseller'] },
      { name: 'Chamomile Blossom', desc: 'Egyptian chamomile with honey notes', price: 280, veg: true, vegan: true, cal: 2 },
      { name: 'Matcha Ceremony', desc: 'Japanese ceremonial grade matcha', price: 420, veg: true, vegan: true, cal: 5, badges: ['recommended', 'new'] },
      { name: 'Masala Chai', desc: 'Traditional Indian spiced tea with fresh ginger', price: 220, veg: true, cal: 80, badges: ['favorite'] },
    ],
    'cocktails': [
      { name: 'Smoked Old Fashioned', desc: 'Bourbon, smoked maple, Angostura bitters', price: 880, veg: true, cal: 180, badges: ['bestseller', 'chef-special'] },
      { name: 'Espresso Martini', desc: 'Vodka, fresh espresso, coffee liqueur', price: 780, veg: true, cal: 220, badges: ['favorite'] },
      { name: 'Negroni Sbagliato', desc: 'Campari, sweet vermouth, prosecco', price: 720, veg: true, cal: 160 },
      { name: 'Garden of Eden', desc: 'Gin, elderflower, cucumber, fresh basil', price: 820, veg: true, cal: 140, badges: ['new'] },
    ],
    'mocktails': [
      { name: 'Berry Bliss', desc: 'Mixed berries, elderflower, sparkling water', price: 380, veg: true, vegan: true, cal: 90, badges: ['bestseller'] },
      { name: 'Cucumber Mint Cooler', desc: 'Fresh cucumber, mint, lime, tonic', price: 340, veg: true, vegan: true, cal: 60, badges: ['favorite'] },
      { name: 'Spiced Pineapple Punch', desc: 'Pineapple, ginger, cinnamon, sparkling', price: 360, veg: true, vegan: true, cal: 110, badges: ['new'] },
    ],
    'desserts': [
      { name: 'Valrhona Chocolate Fondant', desc: 'Molten dark chocolate cake with vanilla ice cream', price: 580, veg: true, cal: 520, badges: ['bestseller', 'chef-special'] },
      { name: 'Crème Brûlée', desc: 'Classic Madagascar vanilla custard with caramelized sugar', price: 480, veg: true, cal: 380, badges: ['favorite'] },
      { name: 'Tiramisu', desc: 'Espresso-soaked ladyfingers with mascarpone cream', price: 520, veg: true, cal: 440, badges: ['recommended'] },
      { name: 'Jain Gulab Jamun', desc: 'Traditional milk dumplings in rose-cardamom syrup', price: 320, veg: true, jain: true, cal: 340 },
      { name: 'Artisan Ice Cream Trio', desc: 'Chef selection of three premium ice cream flavors', price: 420, veg: true, cal: 360, badges: ['new'] },
    ],
    'kids-menu': [
      { name: 'Mini Cheese Burger', desc: 'Beef patty with cheese and fries', price: 380, veg: false, cal: 420 },
      { name: 'Chicken Nuggets & Fries', desc: 'Crispy nuggets with ketchup and fries', price: 340, veg: false, cal: 380, badges: ['favorite'] },
      { name: 'Veggie Pasta', desc: 'Penne with tomato sauce and vegetables', price: 320, veg: true, cal: 320 },
      { name: 'Chocolate Sundae', desc: 'Ice cream with chocolate sauce and sprinkles', price: 280, veg: true, cal: 340, badges: ['bestseller'] },
    ],
    'healthy-menu': [
      { name: 'Acai Bowl', desc: 'Organic acai with granola, banana, and honey', price: 520, veg: true, vegan: true, cal: 320, badges: ['bestseller'] },
      { name: 'Grilled Salmon Bowl', desc: 'Atlantic salmon with quinoa and steamed greens', price: 880, veg: false, cal: 420, badges: ['recommended'] },
      { name: 'Gluten-Free Pancakes', desc: 'Almond flour pancakes with maple syrup', price: 420, veg: true, cal: 360, badges: ['new'] },
      { name: 'Vegan Buddha Bowl', desc: 'Roasted vegetables, hummus, tahini, brown rice', price: 560, veg: true, vegan: true, cal: 480, badges: ['favorite'] },
    ],
    'chef-signature': [
      { name: 'Wagyu Tataki', desc: 'A5 wagyu seared with ponzu and microgreens', price: 1800, veg: false, cal: 380, badges: ['chef-special', 'bestseller'] },
      { name: 'Black Truffle Ravioli', desc: 'Handmade pasta with Périgord truffle', price: 1400, veg: true, cal: 440, badges: ['chef-special'] },
      { name: 'Saffron Lobster Thermidor', desc: 'Whole lobster with saffron cream gratin', price: 2200, veg: false, cal: 520, badges: ['chef-special', 'recommended'] },
      { name: '24K Gold Dessert', desc: 'White chocolate sphere with edible gold and passion fruit', price: 1200, veg: true, cal: 380, badges: ['chef-special', 'new'] },
    ],
    'combos': [
      { name: 'Royal Family Feast', desc: '4 mains, 2 starters, desserts & beverages for family of 4', price: 3800, veg: false, cal: 2800, badges: ['bestseller'] },
      { name: 'Couple Dinner Special', desc: '2 starters, 2 mains, 1 dessert & 2 beverages', price: 2400, veg: false, cal: 1800, badges: ['favorite'] },
      { name: 'Executive Lunch', desc: 'Soup, salad, main course & beverage', price: 880, veg: true, cal: 680, badges: ['recommended'] },
      { name: 'Weekend Brunch Combo', desc: 'Eggs benedict, pancakes, coffee & fresh juice', price: 1200, veg: true, cal: 920, badges: ['new'] },
    ],
  };

  const catItems = itemData[categoryId] || [];
  catItems.forEach((item, i) => {
    items.push({
      id: `${categoryId}-${i}`,
      name: item.name,
      description: item.desc,
      price: item.price,
      category: categoryId,
      subcategory: subcategories[i % subcategories.length],
      isVeg: item.veg,
      isJain: item.jain,
      isVegan: item.vegan,
      spiceLevel: item.spice ?? 0,
      calories: item.cal,
      prepTime: item.prep ?? Math.floor(Math.random() * 20 + 10),
      popularity: item.pop ?? (item.badges?.includes('bestseller') ? 95 : item.badges?.includes('favorite') ? 85 : Math.floor(Math.random() * 60 + 30)),
      badges: item.badges,
      allergens: item.allergens,
      ingredients: item.ingredients,
    });
  });
  return items;
};

export const getAllMenuItems = (): Record<string, MenuItem[]> => {
  const result: Record<string, MenuItem[]> = {};
  menuCategories.forEach(cat => {
    result[cat.id] = generateItems(cat.id, cat.subcategories);
  });
  return result;
};

export const signatureDishes: MenuItem[] = [
  { id: 'sig-1', name: 'Wagyu Tataki', description: 'A5 wagyu seared with ponzu and microgreens', price: 1800, category: 'chef-signature', subcategory: 'Exclusive Dishes', isVeg: false, spiceLevel: 0, calories: 380, badges: ['chef-special', 'bestseller'] },
  { id: 'sig-2', name: 'Saffron Lobster Thermidor', description: 'Whole lobster with saffron cream gratin', price: 2200, category: 'chef-signature', subcategory: 'Exclusive Dishes', isVeg: false, spiceLevel: 0, calories: 520, badges: ['chef-special', 'recommended'] },
  { id: 'sig-3', name: 'Valrhona Chocolate Fondant', description: 'Molten dark chocolate cake with vanilla ice cream', price: 580, category: 'desserts', subcategory: 'Premium Desserts', isVeg: true, spiceLevel: 0, calories: 520, badges: ['bestseller', 'chef-special'] },
  { id: 'sig-4', name: 'Smoked Old Fashioned', description: 'Bourbon, smoked maple, Angostura bitters', price: 880, category: 'cocktails', subcategory: 'Signature Cocktails', isVeg: true, spiceLevel: 0, calories: 180, badges: ['bestseller', 'chef-special'] },
];
