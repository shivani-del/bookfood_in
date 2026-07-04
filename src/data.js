/**
 * BOOKFOOD State Management & Mock Database
 */

// Initial State Setup
const INITIAL_RESTAURANTS = [
  {
    id: "green-gourmet",
    name: "GreenGourmet Kitchen",
    cuisine: "Organic Salads & Wraps",
    distance: "1.2 km",
    rating: 4.8,
    reviews: 142,
    emoji: "🥗",
    healthRating: 98,
    tags: ["Organic", "Gluten-Free", "Low-Carb"],
    priceRange: "$$",
    vegType: "Veg",
    openHours: { open: 8, close: 22 }, // 8 AM - 10 PM
    deliveryTime: "15-25 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    isHealthy: true,
    tables: [
      { id: "T1", seats: 2, status: "available" },
      { id: "T2", seats: 2, status: "reserved" },
      { id: "T3", seats: 4, status: "available" },
      { id: "T4", seats: 4, status: "available" },
      { id: "T5", seats: 6, status: "reserved" },
      { id: "T6", seats: 2, status: "available" }
    ],
    menu: [
      {
        id: "gg-super-salad",
        name: "AI-Optimized Superfood Salad",
        desc: "Kale, quinoa, avocado, blueberries, pumpkin seeds, and organic lemon-tahini dressing.",
        price: 14.50,
        category: "Mains",
        emoji: "🥗",
        healthScore: 99,
        allergens: ["Sesame"],
        tags: ["Vegan", "Gluten-Free", "Low-Carb"],
        macros: { calories: 380, protein: "12g", carbs: "28g", fat: "22g" }
      },
      {
        id: "gg-keto-wrap",
        name: "Avocado Chicken Collard Wrap",
        desc: "Grilled organic chicken, sliced avocado, cherry tomatoes, and herb pesto wrapped in crisp collard greens.",
        price: 13.00,
        category: "Mains",
        emoji: "🥬",
        healthScore: 94,
        allergens: [],
        tags: ["Keto", "Gluten-Free", "Low-Carb"],
        macros: { calories: 420, protein: "34g", carbs: "8g", fat: "28g" }
      },
      {
        id: "gg-ginger-juice",
        name: "Ginger Turmeric Immunity Shot",
        desc: "Cold-pressed ginger root, turmeric, lemon, and cayenne pepper.",
        price: 4.50,
        category: "Drinks",
        emoji: "🥃",
        healthScore: 100,
        allergens: [],
        tags: ["Vegan", "Gluten-Free", "Detox"],
        macros: { calories: 25, protein: "1g", carbs: "5g", fat: "0g" }
      },
      {
        id: "gg-chia-pudding",
        name: "Coconut Chia Seed Pudding",
        desc: "Chia seeds soaked in organic coconut milk, topped with raspberries and toasted coconut flakes.",
        price: 7.00,
        category: "Desserts",
        emoji: "🍧",
        healthScore: 88,
        allergens: [],
        tags: ["Vegan", "Gluten-Free", "Keto"],
        macros: { calories: 240, protein: "6g", carbs: "14g", fat: "16g" }
      }
    ]
  },
  {
    id: "vita-bowl",
    name: "VitaBowl & Grains",
    cuisine: "Warm Grain Bowls & Soups",
    distance: "2.5 km",
    rating: 4.6,
    reviews: 98,
    emoji: "🍲",
    healthRating: 92,
    tags: ["High-Protein", "Vegan-Friendly", "Warm Grains"],
    priceRange: "$",
    vegType: "Both",
    openHours: { open: 9, close: 21 }, // 9 AM - 9 PM
    deliveryTime: "20-30 min",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    isHealthy: true,
    tables: [
      { id: "T1", seats: 2, status: "available" },
      { id: "T2", seats: 2, status: "available" },
      { id: "T3", seats: 4, status: "reserved" },
      { id: "T4", seats: 4, status: "available" }
    ],
    menu: [
      {
        id: "vb-power-quinoa",
        name: "Warm Quinoa Harvest Bowl",
        desc: "Warm tri-color quinoa, roasted sweet potatoes, broccoli, apples, edamame, and maple vinaigrette.",
        price: 15.00,
        category: "Mains",
        emoji: "🍲",
        healthScore: 93,
        allergens: ["Soy"],
        tags: ["Vegan", "Gluten-Free", "High-Protein"],
        macros: { calories: 510, protein: "16g", carbs: "65g", fat: "14g" }
      },
      {
        id: "vb-mushroom-soup",
        name: "Wild Mushroom & Lentil Broth",
        desc: "Cremini and shiitake mushrooms simmered with brown lentils, thyme, and roasted garlic root.",
        price: 8.50,
        category: "Appetizers",
        emoji: "🍜",
        healthScore: 91,
        allergens: [],
        tags: ["Vegan", "Gluten-Free", "Low-Carb"],
        macros: { calories: 180, protein: "9g", carbs: "22g", fat: "3g" }
      },
      {
        id: "vb-protein-smoothie",
        name: "Green Spirulina Protein Shake",
        desc: "Organic almond milk, vegan vanilla protein, spinach, spirulina, and banana.",
        price: 8.00,
        category: "Drinks",
        emoji: "🥤",
        healthScore: 96,
        allergens: ["Nuts"],
        tags: ["Vegan", "Gluten-Free", "High-Protein"],
        macros: { calories: 310, protein: "24g", carbs: "32g", fat: "6g" }
      }
    ]
  },
  {
    id: "keto-kitchen",
    name: "KetoKitchen Steakhouse",
    cuisine: "Premium Low-Carb Dining",
    distance: "0.8 km",
    rating: 4.7,
    reviews: 186,
    emoji: "🥩",
    healthRating: 89,
    tags: ["Keto", "High-Protein", "Zero-Sugar"],
    priceRange: "$$$",
    vegType: "Non-Veg",
    openHours: { open: 11, close: 23 }, // 11 AM - 11 PM
    deliveryTime: "25-35 min",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    isHealthy: false,
    tables: [
      { id: "T1", seats: 2, status: "available" },
      { id: "T2", seats: 4, status: "reserved" },
      { id: "T3", seats: 4, status: "reserved" },
      { id: "T4", seats: 8, status: "available" }
    ],
    menu: [
      {
        id: "kk-ribeye",
        name: "Grass-Fed Ribeye with Asparagus",
        desc: "10oz grass-fed ribeye steak seared in grass-fed butter, served with grilled asparagus spears.",
        price: 28.00,
        category: "Mains",
        emoji: "🥩",
        healthScore: 87,
        allergens: ["Milk"],
        tags: ["Keto", "Gluten-Free", "High-Protein"],
        macros: { calories: 720, protein: "54g", carbs: "3g", fat: "52g" }
      },
      {
        id: "kk-cauli-mash",
        name: "Truffle Cauliflower Mash",
        desc: "Steamed cauliflower blended with cream cheese, white truffle oil, and shaved parmesan.",
        price: 8.00,
        category: "Appetizers",
        emoji: "🥣",
        healthScore: 89,
        allergens: ["Milk"],
        tags: ["Keto", "Gluten-Free", "Low-Carb"],
        macros: { calories: 210, protein: "6g", carbs: "6g", fat: "18g" }
      },
      {
        id: "kk-keto-brownie",
        name: "Avocado Chocolate Brownie",
        desc: "Rich chocolate brownie sweetened with monk fruit, topped with sugar-free chocolate chips.",
        price: 6.50,
        category: "Desserts",
        emoji: "🍩",
        healthScore: 85,
        allergens: ["Eggs"],
        tags: ["Keto", "Gluten-Free", "Low-Carb"],
        macros: { calories: 190, protein: "4g", carbs: "5g", fat: "17g" }
      }
    ]
  }
];

const INITIAL_ORDERS = [
  {
    id: "BF-9021",
    restaurantId: "green-gourmet",
    restaurantName: "GreenGourmet Kitchen",
    items: [
      { id: "gg-super-salad", name: "AI-Optimized Superfood Salad", price: 14.50, quantity: 1 }
    ],
    tableId: "T3",
    subtotal: 14.50,
    tax: 1.16,
    total: 15.66,
    status: "preparing", // pending | preparing | ready | completed
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  },
  {
    id: "BF-8842",
    restaurantId: "vita-bowl",
    restaurantName: "VitaBowl & Grains",
    items: [
      { id: "vb-power-quinoa", name: "Warm Quinoa Harvest Bowl", price: 15.00, quantity: 2 },
      { id: "vb-protein-smoothie", name: "Green Spirulina Protein Shake", price: 8.00, quantity: 1 }
    ],
    tableId: "T1",
    subtotal: 38.00,
    tax: 3.04,
    total: 41.04,
    status: "ready",
    createdAt: new Date(Date.now() - 20 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

const INITIAL_RESERVATIONS = [
  {
    id: "RES-402",
    restaurantId: "green-gourmet",
    restaurantName: "GreenGourmet Kitchen",
    tableId: "T2",
    guests: 2,
    time: "12:30 PM",
    date: "Today",
    name: "Alex Johnson",
    phone: "555-0192",
    status: "confirmed"
  },
  {
    id: "RES-711",
    restaurantId: "keto-kitchen",
    restaurantName: "KetoKitchen Steakhouse",
    tableId: "T3",
    guests: 4,
    time: "07:00 PM",
    date: "Today",
    name: "Sarah Miller",
    phone: "555-3344",
    status: "confirmed"
  }
];

const INITIAL_PARTNERS = [
  { id: "P1", name: "Sprout & Co", manager: "Jane Doe", healthScore: 95, status: "pending" },
  { id: "P2", name: "Clean Bites Cafe", manager: "Mike Smith", healthScore: 92, status: "pending" },
  { id: "P3", name: "Purely Paleo", manager: "Robert Brown", healthScore: 88, status: "approved" }
];

// Database Engine Class
class BookFoodDB {
  constructor() {
    this.loadFromStorage();
  }

  loadFromStorage() {
    const storedRests = localStorage.getItem("bf_restaurants");
    if (storedRests) {
      const parsed = JSON.parse(storedRests);
      // Migration check: check if new fields like priceRange exist
      if (parsed.length > 0 && !parsed[0].priceRange) {
        this.restaurants = INITIAL_RESTAURANTS;
        localStorage.setItem("bf_restaurants", JSON.stringify(INITIAL_RESTAURANTS));
      } else {
        this.restaurants = parsed;
      }
    } else {
      this.restaurants = INITIAL_RESTAURANTS;
    }

    this.orders = JSON.parse(localStorage.getItem("bf_orders")) || INITIAL_ORDERS;
    this.reservations = JSON.parse(localStorage.getItem("bf_reservations")) || INITIAL_RESERVATIONS;
    this.partners = JSON.parse(localStorage.getItem("bf_partners")) || INITIAL_PARTNERS;
    
    // Non-persistent customer states
    this.cart = {
      restaurantId: null,
      items: [],
      selectedTableId: null,
      guests: 2,
      time: "12:00 PM"
    };
    
    this.dietaryPreference = "All"; // All | Keto | Vegan | Low-Carb
  }

  saveToStorage() {
    localStorage.setItem("bf_restaurants", JSON.stringify(this.restaurants));
    localStorage.setItem("bf_orders", JSON.stringify(this.orders));
    localStorage.setItem("bf_reservations", JSON.stringify(this.reservations));
    localStorage.setItem("bf_partners", JSON.stringify(this.partners));
  }

  // --- Cart Operations ---
  addToCart(restaurantId, menuItem) {
    if (this.cart.restaurantId && this.cart.restaurantId !== restaurantId) {
      // Clear cart of previous restaurant
      this.cart.items = [];
    }
    this.cart.restaurantId = restaurantId;
    
    const existing = this.cart.items.find(item => item.id === menuItem.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.items.push({ ...menuItem, quantity: 1 });
    }
  }

  removeFromCart(menuItemId) {
    const idx = this.cart.items.findIndex(item => item.id === menuItemId);
    if (idx !== -1) {
      if (this.cart.items[idx].quantity > 1) {
        this.cart.items[idx].quantity -= 1;
      } else {
        this.cart.items.splice(idx, 1);
      }
    }
    if (this.cart.items.length === 0) {
      this.cart.restaurantId = null;
      this.cart.selectedTableId = null;
    }
  }

  clearCart() {
    this.cart.restaurantId = null;
    this.cart.items = [];
    this.cart.selectedTableId = null;
  }

  getCartTotal() {
    const subtotal = this.cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat((subtotal + tax).toFixed(2))
    };
  }

  getCartCalories() {
    return this.cart.items.reduce((sum, item) => {
      const cal = item.macros ? item.macros.calories : 0;
      return sum + (cal * item.quantity);
    }, 0);
  }

  // --- Transactions ---
  placeReservationAndOrder(customerName, customerPhone) {
    if (!this.cart.restaurantId) return null;
    
    const totals = this.getCartTotal();
    const rest = this.restaurants.find(r => r.id === this.cart.restaurantId);
    
    // Create Booking
    let reservationId = null;
    if (this.cart.selectedTableId) {
      reservationId = "RES-" + Math.floor(100 + Math.random() * 900);
      const newRes = {
        id: reservationId,
        restaurantId: this.cart.restaurantId,
        restaurantName: rest.name,
        tableId: this.cart.selectedTableId,
        guests: this.cart.guests,
        time: this.cart.time,
        date: "Today",
        name: customerName || "Guest User",
        phone: customerPhone || "555-0100",
        status: "confirmed"
      };
      this.reservations.unshift(newRes);
      
      // Update Table Status
      const table = rest.tables.find(t => t.id === this.cart.selectedTableId);
      if (table) table.status = "reserved";
    }

    // Create Pre-Order (if items present)
    let orderId = null;
    if (this.cart.items.length > 0) {
      orderId = "BF-" + Math.floor(1000 + Math.random() * 9000);
      const newOrder = {
        id: orderId,
        restaurantId: this.cart.restaurantId,
        restaurantName: rest.name,
        items: [...this.cart.items],
        tableId: this.cart.selectedTableId,
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        status: "pending",
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      this.orders.unshift(newOrder);
    }

    this.saveToStorage();
    this.clearCart();
    
    return { orderId, reservationId };
  }

  // --- Restaurant Portal Actions ---
  updateOrderStatus(orderId, nextStatus) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = nextStatus; // pending -> preparing -> ready -> completed
      this.saveToStorage();
      return true;
    }
    return false;
  }

  addMenuItem(restaurantId, itemData) {
    const rest = this.restaurants.find(r => r.id === restaurantId);
    if (rest) {
      const newItem = {
        id: restaurantId.slice(0,2) + "-" + itemData.name.toLowerCase().replace(/\s+/g, '-'),
        name: itemData.name,
        desc: itemData.desc || "Prepared with fresh, healthy ingredients.",
        price: parseFloat(itemData.price),
        category: itemData.category || "Mains",
        emoji: itemData.emoji || "🥗",
        healthScore: parseInt(itemData.healthScore) || 90,
        allergens: itemData.allergens || [],
        tags: itemData.tags || [],
        macros: {
          calories: parseInt(itemData.calories) || 350,
          protein: (itemData.protein || "10") + "g",
          carbs: (itemData.carbs || "20") + "g",
          fat: (itemData.fat || "10") + "g"
        }
      };
      rest.menu.push(newItem);
      this.saveToStorage();
      return true;
    }
    return false;
  }

  // --- Admin Actions ---
  approvePartner(partnerId) {
    const partner = this.partners.find(p => p.id === partnerId);
    if (partner) {
      partner.status = "approved";
      
      // Seed new restaurant to demonstrate dynamic approval
      if (!this.restaurants.find(r => r.id === partnerId.toLowerCase())) {
        this.restaurants.push({
          id: partnerId.toLowerCase(),
          name: partner.name,
          cuisine: "Smart Healthy Bistro",
          distance: "3.1 km",
          rating: 4.5,
          reviews: 1,
          emoji: "🍲",
          healthRating: partner.healthScore,
          tags: ["Eco-Friendly", "Organic"],
          tables: [
            { id: "T1", seats: 2, status: "available" },
            { id: "T2", seats: 4, status: "available" }
          ],
          menu: [
            {
              id: partnerId.toLowerCase() + "-signature",
              name: "Signature Green Harvest Bowl",
              desc: "Approved healthy dining bowl curated by platform nutritionists.",
              price: 13.95,
              category: "Mains",
              emoji: "🍲",
              healthScore: partner.healthScore,
              allergens: [],
              tags: ["Vegan", "Gluten-Free"],
              macros: { calories: 340, protein: "11g", carbs: "42g", fat: "12g" }
            }
          ]
        });
      }
      this.saveToStorage();
      return true;
    }
    return false;
  }

  getAdminStats() {
    const approvedCount = this.restaurants.length;
    const totalOrderCount = this.orders.length;
    const totalRevenue = this.orders
      .filter(o => o.status === "completed" || o.status === "ready" || o.status === "preparing")
      .reduce((sum, o) => sum + o.total, 0);
    const platformCommission = totalRevenue * 0.15;
    
    return {
      activeRestaurants: approvedCount,
      totalOrders: totalOrderCount,
      revenue: parseFloat(totalRevenue.toFixed(2)),
      commission: parseFloat(platformCommission.toFixed(2))
    };
  }
}

export const db = new BookFoodDB();
