export interface MenuItem {
  id: string
  name: string
  description: string
  image: string
  tags: string[]
  ingredients: string
  restaurant: {
    name: string
    distance: string
  }
  nutritional: {
    kcal: number
    proteins: number
    fats: number
    carbohydrates: number
  }
  sizes: {
    S: {
      price: number
      portion: number
      weight: number
      rating: number
      deliveryTime: string
    }
    M: {
      price: number
      portion: number
      weight: number
      rating: number
      deliveryTime: string
    }
    L: {
      price: number
      portion: number
      weight: number
      rating: number
      deliveryTime: string
    }
  }
  storage: string
  features: string[]
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Chicken and vegetable bowls",
    description:
      "The salad bowl is the perfect example of a healthy, satisfying meal that excites the taste buds with incredible taste",
    image: "/chicken-vegetable-bowl-with-rice-chicken-vegetable.jpg",
    tags: ["healthy", "few calories"],
    ingredients:
      "Rice, stewed chicken, white sauce with mustard, carrot, tomato, broccoli, brown rice, cucumber, cauliflower, purple cabbage, nut sauce, green onions, pepper",
    restaurant: {
      name: "Yakuna Tamata",
      distance: "2.3km",
    },
    nutritional: {
      kcal: 198,
      proteins: 14.1,
      fats: 16.2,
      carbohydrates: 7.6,
    },
    sizes: {
      S: {
        price: 12,
        portion: 1,
        weight: 300,
        rating: 4.3,
        deliveryTime: "~12min",
      },
      M: {
        price: 15,
        portion: 2,
        weight: 450,
        rating: 4.5,
        deliveryTime: "~15min",
      },
      L: {
        price: 19,
        portion: 3,
        weight: 600,
        rating: 4.7,
        deliveryTime: "~18min",
      },
    },
    storage: "No more than a day, a temperature from +3°C to +8°C",
    features: ["special offer", "recyclable packaging", "eco-friendly"],
  },
  {
    id: "2",
    name: "Healthy Buddha Bowl",
    description:
      "A vibrant and nutritious buddha bowl packed with colorful vegetables, grains, and protein for a balanced meal",
    image: "/healthy-buddha-bowl-with-vegetables-chicken.jpg",
    tags: ["vegan friendly", "high protein"],
    ingredients:
      "Quinoa, chickpeas, red cabbage, orange carrots, cauliflower, purple cabbage, sesame seeds, tahini dressing, spinach",
    restaurant: {
      name: "Green Bites",
      distance: "1.8km",
    },
    nutritional: {
      kcal: 215,
      proteins: 16.5,
      fats: 12.8,
      carbohydrates: 18.3,
    },
    sizes: {
      S: {
        price: 11,
        portion: 1,
        weight: 280,
        rating: 4.4,
        deliveryTime: "~10min",
      },
      M: {
        price: 14,
        portion: 2,
        weight: 420,
        rating: 4.6,
        deliveryTime: "~13min",
      },
      L: {
        price: 18,
        portion: 3,
        weight: 560,
        rating: 4.8,
        deliveryTime: "~16min",
      },
    },
    storage: "Best consumed within 24 hours, keep refrigerated at +2°C to +6°C",
    features: ["organic", "gluten-free", "eco-friendly"],
  },
  {
    id: "3",
    name: "Salmon Poke Bowl",
    description: "Fresh salmon poke bowl with sushi rice, avocado, edamame, and a delicious sesame-ginger dressing",
    image: "/salmon-poke-bowl.png",
    tags: ["omega-3 rich", "fresh"],
    ingredients: "Fresh salmon, sushi rice, avocado, edamame, seaweed salad, cucumber, sesame seeds, ginger dressing",
    restaurant: {
      name: "Ocean Delights",
      distance: "3.1km",
    },
    nutritional: {
      kcal: 285,
      proteins: 22.4,
      fats: 15.6,
      carbohydrates: 19.2,
    },
    sizes: {
      S: {
        price: 16,
        portion: 1,
        weight: 320,
        rating: 4.6,
        deliveryTime: "~14min",
      },
      M: {
        price: 20,
        portion: 2,
        weight: 480,
        rating: 4.8,
        deliveryTime: "~17min",
      },
      L: {
        price: 25,
        portion: 3,
        weight: 640,
        rating: 4.9,
        deliveryTime: "~20min",
      },
    },
    storage: "Consume immediately or within 12 hours, store at +1°C to +4°C",
    features: ["fresh catch", "high protein", "premium"],
  },
  {
    id: "4",
    name: "Spicy Tofu Rice Bowl",
    description:
      "Crispy tofu with spicy sauce, brown rice, and a medley of fresh vegetables for a satisfying plant-based meal",
    image: "/spicy-tofu-rice-bowl.jpg",
    tags: ["vegan", "spicy"],
    ingredients: "Crispy tofu, brown rice, bell peppers, snap peas, carrots, scallions, spicy chili sauce, sesame oil",
    restaurant: {
      name: "Veggie Paradise",
      distance: "2.5km",
    },
    nutritional: {
      kcal: 245,
      proteins: 18.2,
      fats: 11.4,
      carbohydrates: 24.6,
    },
    sizes: {
      S: {
        price: 10,
        portion: 1,
        weight: 290,
        rating: 4.2,
        deliveryTime: "~11min",
      },
      M: {
        price: 13,
        portion: 2,
        weight: 435,
        rating: 4.4,
        deliveryTime: "~14min",
      },
      L: {
        price: 16,
        portion: 3,
        weight: 580,
        rating: 4.6,
        deliveryTime: "~17min",
      },
    },
    storage: "Store at +3°C to +7°C, best within 24 hours",
    features: ["100% plant-based", "recyclable packaging", "sustainable"],
  },
  {
    id: "5",
    name: "Mediterranean Grain Bowl",
    description:
      "A taste of the Mediterranean with falafel, hummus, tabbouleh, and fresh vegetables on a bed of couscous",
    image: "/mediterranean-grain-bowl-falafel.jpg",
    tags: ["middle eastern", "vegetarian"],
    ingredients: "Falafel, couscous, hummus, tabbouleh, cherry tomatoes, cucumber, red onion, tzatziki, olive oil",
    restaurant: {
      name: "Med Express",
      distance: "1.5km",
    },
    nutritional: {
      kcal: 265,
      proteins: 12.8,
      fats: 14.2,
      carbohydrates: 26.4,
    },
    sizes: {
      S: {
        price: 11,
        portion: 1,
        weight: 310,
        rating: 4.5,
        deliveryTime: "~9min",
      },
      M: {
        price: 14,
        portion: 2,
        weight: 465,
        rating: 4.7,
        deliveryTime: "~12min",
      },
      L: {
        price: 17,
        portion: 3,
        weight: 620,
        rating: 4.8,
        deliveryTime: "~15min",
      },
    },
    storage: "Refrigerate at +2°C to +8°C, consume within 2 days",
    features: ["authentic flavors", "vegetarian", "eco-friendly"],
  },
  {
    id: "6",
    name: "Steak and Sweet Potato Bowl",
    description: "Grilled steak strips with roasted sweet potatoes, kale, and a tangy chimichurri sauce",
    image: "/steak-sweet-potato-bowl.jpg",
    tags: ["high protein", "hearty"],
    ingredients: "Grilled steak, roasted sweet potato, kale, cherry tomatoes, red onion, chimichurri sauce, quinoa",
    restaurant: {
      name: "Carnivore Kitchen",
      distance: "2.9km",
    },
    nutritional: {
      kcal: 325,
      proteins: 28.6,
      fats: 16.8,
      carbohydrates: 22.1,
    },
    sizes: {
      S: {
        price: 17,
        portion: 1,
        weight: 340,
        rating: 4.7,
        deliveryTime: "~15min",
      },
      M: {
        price: 21,
        portion: 2,
        weight: 510,
        rating: 4.9,
        deliveryTime: "~18min",
      },
      L: {
        price: 26,
        portion: 3,
        weight: 680,
        rating: 5.0,
        deliveryTime: "~21min",
      },
    },
    storage: "Keep refrigerated at +1°C to +5°C, best within 24 hours",
    features: ["premium quality", "grass-fed beef", "high protein"],
  },
]
