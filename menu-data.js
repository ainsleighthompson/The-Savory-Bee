// Menu Items Database
const menuItems = [
    {
        id: 1,
        name: "Avocado Toast",
        category: "breakfast",
        price: 8.99,
        image: "🥑",
        description: "Sourdough toast with smashed avocado, cherry tomatoes, feta cheese, and a drizzle of olive oil",
        tags: ["vegan-friendly", "breakfast"]
    },
    {
        id: 2,
        name: "Sunrise Bowl",
        category: "breakfast",
        price: 10.99,
        image: "🥣",
        description: "Quinoa bowl with scrambled eggs, roasted vegetables, spinach, and hollandaise sauce",
        tags: ["breakfast", "warm"]
    },
    {
        id: 3,
        name: "Signature Buddha Bowl",
        category: "bowls",
        price: 11.99,
        image: "🥗",
        description: "Kale, chickpeas, roasted sweet potato, avocado, tahini dressing, and seeds",
        tags: ["vegan", "lunch", "healthy"]
    },
    {
        id: 4,
        name: "Mediterranean Wrap",
        category: "lunch",
        price: 9.49,
        image: "🌯",
        description: "Grilled vegetables, hummus, feta, tomatoes, and fresh herbs in a whole wheat wrap",
        tags: ["vegetarian", "lunch"]
    },
    {
        id: 5,
        name: "Spiced Chicken Bowl",
        category: "bowls",
        price: 12.99,
        image: "🍗",
        description: "Seasoned grilled chicken, jasmine rice, roasted carrots, and ginger soy sauce",
        tags: ["lunch", "protein"]
    },
    {
        id: 6,
        name: "Seasonal Salad",
        category: "lunch",
        price: 10.99,
        image: "🥗",
        description: "Mixed greens with seasonal vegetables, candied nuts, goat cheese, and house vinaigrette",
        tags: ["lunch", "light"]
    },
    {
        id: 7,
        name: "Cold Brew Coffee",
        category: "drinks",
        price: 3.99,
        image: "☕",
        description: "Smooth, refreshing cold brew coffee - perfect for any time of day",
        tags: ["drinks", "morning"]
    },
    {
        id: 8,
        name: "Fresh Pressed Juice",
        category: "drinks",
        price: 5.99,
        image: "🧃",
        description: "Daily selection of fresh-pressed juices with organic fruits and vegetables",
        tags: ["drinks", "healthy", "vegan"]
    },
    {
        id: 9,
        name: "Chocolate Avocado Mousse",
        category: "lunch",
        price: 7.99,
        image: "🍫",
        description: "Creamy dark chocolate and avocado mousse with fresh berries and whipped coconut cream",
        tags: ["dessert", "vegan"]
    },
    {
        id: 10,
        name: "Protein Power Bowl",
        category: "bowls",
        price: 13.99,
        image: "💪",
        description: "Grilled salmon, wild rice, steamed broccoli, edamame, and lemon dill sauce",
        tags: ["protein", "lunch", "healthy"]
    },
    {
        id: 11,
        name: "Breakfast Burrito",
        category: "breakfast",
        price: 11.49,
        image: "🌯",
        description: "Scrambled eggs, chorizo, black beans, cheddar, avocado, wrapped and pan-fried until golden",
        tags: ["breakfast", "hearty"]
    },
    {
        id: 12,
        name: "Matcha Latte",
        category: "drinks",
        price: 5.49,
        image: "🍵",
        description: "Ceremonial grade matcha whisked with steamed milk and a touch of sweetness",
        tags: ["drinks", "morning"]
    }
];

// Customer Reviews Database (from Google & Yelp)
const reviews = [
    {
        id: 1,
        author: "Sarah M.",
        source: "Google Reviews",
        rating: 5,
        text: "Absolutely love the Avocado Toast and Fresh Pressed Juice combo! Best breakfast spot in town. Fresh ingredients and beautiful presentation.",
        itemsMentioned: [1, 8],
        date: "2025-12-15"
    },
    {
        id: 2,
        author: "John D.",
        source: "Yelp",
        rating: 5,
        text: "The Signature Buddha Bowl is perfection. So fresh, so healthy, and incredibly tasty. I've been back three times in two weeks!",
        itemsMentioned: [3],
        date: "2025-12-10"
    },
    {
        id: 3,
        author: "Maria L.",
        source: "Google Reviews",
        rating: 5,
        text: "Quick service, amazing food. The Mediterranean Wrap is my go-to lunch. Every ingredient tastes premium.",
        itemsMentioned: [4],
        date: "2025-12-08"
    },
    {
        id: 4,
        author: "James T.",
        source: "Yelp",
        rating: 5,
        text: "The Spiced Chicken Bowl is absolutely divine. Great flavors, perfectly cooked chicken, and generous portions. Worth every penny!",
        itemsMentioned: [5],
        date: "2025-12-05"
    },
    {
        id: 5,
        author: "Elena K.",
        source: "Google Reviews",
        rating: 5,
        text: "Their Cold Brew Coffee is the smoothest I've had. And the Chocolate Avocado Mousse? Pure heaven. Definitely coming back!",
        itemsMentioned: [7, 9],
        date: "2025-11-28"
    },
    {
        id: 6,
        author: "David P.",
        source: "Yelp",
        rating: 5,
        text: "The Protein Power Bowl is exactly what I needed. Perfectly balanced meal with high-quality salmon. Best post-workout food!",
        itemsMentioned: [10],
        date: "2025-11-25"
    },
    {
        id: 7,
        author: "Lisa R.",
        source: "Google Reviews",
        rating: 5,
        text: "Every item I've tried here has been exceptional. The Breakfast Burrito is massive and delicious. Highly recommend this place!",
        itemsMentioned: [11],
        date: "2025-11-20"
    },
    {
        id: 8,
        author: "Michael C.",
        source: "Yelp",
        rating: 5,
        text: "Consistently excellent food quality. The Seasonal Salad changes regularly and it's always amazing. Fresh, flavorful, and filling.",
        itemsMentioned: [6],
        date: "2025-11-18"
    },
    {
        id: 9,
        author: "Patricia W.",
        source: "Google Reviews",
        rating: 5,
        text: "Love supporting local! The Sunrise Bowl is the perfect way to start my day. Quality ingredients and thoughtful preparation.",
        itemsMentioned: [2],
        date: "2025-11-15"
    },
    {
        id: 10,
        author: "Robert H.",
        source: "Yelp",
        rating: 5,
        text: "The Matcha Latte is prepared perfectly and the Fresh Pressed Juice selection is incredible. Such a welcoming atmosphere!",
        itemsMentioned: [12, 8],
        date: "2025-11-10"
    }
];

// Function to get reviews for a specific item
function getItemReviews(itemId) {
    return reviews.filter(review => review.itemsMentioned.includes(itemId));
}

// Function to get item by ID
function getItemById(itemId) {
    return menuItems.find(item => item.id === itemId);
}

// Function to get items by category
function getItemsByCategory(category) {
    if (category === 'all') {
        return menuItems;
    }
    return menuItems.filter(item => item.category === category);
}
