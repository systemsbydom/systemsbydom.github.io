/* Sample restaurant for the Systems by Dom ordering demo. Every name, price, cost and phone number here is made up. */
(function () {
  const pic = (emoji, a, b) => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${a}"/><circle cx="200" cy="158" r="112" fill="${b}"/><circle cx="200" cy="158" r="88" fill="#fff" opacity=".55"/><text x="200" y="204" font-size="124" text-anchor="middle">${emoji}</text></svg>`);
  const IMG = {
    burger: pic("🍔", "#f6c177", "#fbe3bd"), chicken: pic("🍗", "#e9a03b", "#f8d9a0"), rice: pic("🍛", "#d9684a", "#f6cdbf"),
    pasta: pic("🍝", "#c9483a", "#f3c3b8"), salad: pic("🥗", "#7fae6a", "#d5e8c8"), fries: pic("🍟", "#e4b33a", "#f8e6b0"),
    coffee: pic("☕", "#a77b57", "#e6d2bf"), iced: pic("🧋", "#b98d66", "#eedcc8"), juice: pic("🍹", "#ef8f5a", "#fbd8c2"), cake: pic("🍰", "#d98aa0", "#f7dbe3")
  };
  const names = { burger: "Burger", chicken: "Chicken", rice: "Rice bowl", pasta: "Pasta", salad: "Salad", fries: "Fries", coffee: "Hot coffee", iced: "Iced drink", juice: "Juice", cake: "Dessert" };
  window.DEMO_IMAGES = Object.values(IMG);
  window.DEMO_IMAGE_NAMES = Object.fromEntries(Object.entries(IMG).map(([k, v]) => [v, "Sample photo: " + names[k]]));

  window.PP_DEFAULTS = {
    business: {
      name: "Your Restaurant", tagline: "Burgers, rice bowls and coffee.", est: "2026", address: "Sample Street, Your City", maps: "",
      hours: "Open every day (demo is always open)", openHour: 0, closeHour: 24, phone: "0900 000 0000",
      facebook: "#", instagram: "#", instagramHandle: "@yourrestaurant", services: ["Dine in", "Take out", "Delivery"]
    },
    settings: {
      currency: "₱", store: { lat: 14.5826, lng: 120.9787 },
      delivery: { baseFee: 40, includedKm: 1, perKm: 12, maxKm: 10, roadFactor: 1.3 },
      gcashNumber: "0900 000 0000 (sample)", gcashFeePct: 0, acceptOrdersWhenClosed: true, orderingOn: true, advanceOrders: true, advanceDays: 3,
      payoutSplit: [
        { id: "ops", label: "Rent, utilities and running costs", pct: 30 }, { id: "staff", label: "Staff pool", pct: 25 },
        { id: "owner", label: "Owner", pct: 30 }, { id: "savings", label: "Savings", pct: 15 }
      ],
      staff: [{ id: "s1", name: "Kitchen", weight: 1 }, { id: "s2", name: "Counter", weight: 1 }], riders: []
    },
    categories: [{ id: "mains", label: "Mains" }, { id: "sides", label: "Sides" }, { id: "drinks", label: "Drinks" }],
    menu: [
      { id: "classic-burger", cat: "mains", name: "Classic Burger", price: 165, badge: "Best seller", desc: "Beef patty, cheese, lettuce and house sauce.", img: IMG.burger, recipe: { bun: 1, beef: 1, cheese: 1, lettuce: 20, sauce: 20, box: 1 } },
      { id: "double-burger", cat: "mains", name: "Double Burger", price: 235, desc: "Two patties, two slices of cheese.", img: IMG.burger, recipe: { bun: 1, beef: 2, cheese: 2, lettuce: 20, sauce: 25, box: 1 } },
      { id: "chicken-rice", cat: "mains", name: "Fried Chicken & Rice", price: 155, desc: "Two pieces of chicken, rice and gravy.", img: IMG.chicken, recipe: { chicken: 2, rice: 1, gravy: 50, box: 1 } },
      { id: "beef-bowl", cat: "mains", name: "Beef Rice Bowl", price: 175, desc: "Seared beef over rice with a soft egg.", img: IMG.rice, recipe: { beef: 1, rice: 1, egg: 1, sauce: 25, box: 1 } },
      { id: "tomato-pasta", cat: "mains", name: "Tomato Pasta", price: 160, desc: "Slow-cooked tomato sauce and cheese.", img: IMG.pasta, recipe: { pasta: 120, tomato: 150, cheese: 1, box: 1 } },
      { id: "garden-salad", cat: "sides", name: "Garden Salad", price: 110, desc: "Lettuce, tomato and house dressing.", img: IMG.salad, recipe: { lettuce: 120, tomato: 60, sauce: 20, box: 1 } },
      { id: "fries", cat: "sides", name: "Crispy Fries", price: 85, desc: "Salted and served hot.", img: IMG.fries, recipe: { fries: 180, box: 1 } },
      { id: "cake", cat: "sides", name: "Strawberry Cake", price: 120, desc: "One slice, made in-house.", img: IMG.cake, recipe: { cake: 1, box: 1 } },
      { id: "latte", cat: "drinks", name: "Hot Latte", price: 120, desc: "Double shot with steamed milk.", img: IMG.coffee, recipe: { espresso: 2, milk: 200, cup: 1 } },
      { id: "iced-latte", cat: "drinks", name: "Iced Caramel Latte", price: 135, desc: "Espresso, milk and caramel over ice.", img: IMG.iced, recipe: { espresso: 2, milk: 180, syrup: 20, cup: 1 } },
      { id: "juice", cat: "drinks", name: "Mango Cooler", price: 105, desc: "Mango, ice and a little lime.", img: IMG.juice, recipe: { mango: 120, syrup: 15, cup: 1 } }
    ],
    addons: [
      { id: "rice", name: "Extra rice", price: 25, recipe: { rice: 1 } }, { id: "egg", name: "Egg", price: 20, recipe: { egg: 1 } },
      { id: "cheese", name: "Cheese slice", price: 20, recipe: { cheese: 1 } }, { id: "gravy", name: "Gravy", price: 15, recipe: { gravy: 40 } },
      { id: "espresso", name: "Extra shot", price: 30, recipe: { espresso: 1 } }, { id: "syrup", name: "Syrup", price: 20, recipe: { syrup: 15 } }
    ],
    ingredients: [
      { id: "bun", name: "Burger buns", unit: "pcs", stock: 64, low: 20, cost: 11 }, { id: "beef", name: "Beef patties", unit: "pcs", stock: 48, low: 20, cost: 38 },
      { id: "chicken", name: "Chicken pieces", unit: "pcs", stock: 14, low: 20, cost: 32 }, { id: "cheese", name: "Cheese slices", unit: "pcs", stock: 90, low: 25, cost: 7 },
      { id: "egg", name: "Eggs", unit: "pcs", stock: 60, low: 24, cost: 9 }, { id: "rice", name: "Cooked rice", unit: "cup", stock: 80, low: 20, cost: 8 },
      { id: "pasta", name: "Pasta", unit: "g", stock: 6000, low: 1500, cost: 0.12 }, { id: "tomato", name: "Tomatoes", unit: "g", stock: 5200, low: 1500, cost: 0.11 },
      { id: "lettuce", name: "Lettuce", unit: "g", stock: 700, low: 800, cost: 0.18 }, { id: "fries", name: "Frozen fries", unit: "g", stock: 9000, low: 2500, cost: 0.17 },
      { id: "sauce", name: "House sauce", unit: "ml", stock: 3200, low: 600, cost: 0.1 }, { id: "gravy", name: "Gravy", unit: "ml", stock: 2800, low: 500, cost: 0.07 },
      { id: "cake", name: "Cake slices", unit: "pcs", stock: 11, low: 4, cost: 42 }, { id: "espresso", name: "Espresso shots", unit: "shot", stock: 180, low: 40, cost: 11 },
      { id: "milk", name: "Fresh milk", unit: "ml", stock: 11000, low: 3000, cost: 0.1 }, { id: "syrup", name: "Syrup", unit: "ml", stock: 1800, low: 400, cost: 0.2 },
      { id: "mango", name: "Mango", unit: "g", stock: 3500, low: 800, cost: 0.16 }, { id: "cup", name: "Cups and lids", unit: "pcs", stock: 260, low: 60, cost: 6 },
      { id: "box", name: "Food boxes", unit: "pcs", stock: 240, low: 60, cost: 7 }
    ]
  };
})();
