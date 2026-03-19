export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  image: string;
  menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Bella Italia",
    cuisine: "Italian",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    minOrder: 15,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    menu: [
      {
        id: "1-1",
        name: "Margherita Pizza",
        description: "Classic tomato sauce, mozzarella, and fresh basil",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&q=80",
        category: "Pizza"
      },
      {
        id: "1-2",
        name: "Pepperoni Pizza",
        description: "Tomato sauce, mozzarella, and pepperoni",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
        category: "Pizza"
      },
      {
        id: "1-3",
        name: "Spaghetti Carbonara",
        description: "Creamy sauce with bacon and parmesan",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80",
        category: "Pasta"
      },
      {
        id: "1-4",
        name: "Lasagna",
        description: "Layers of pasta with meat sauce and cheese",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80",
        category: "Pasta"
      },
      {
        id: "1-5",
        name: "Caesar Salad",
        description: "Romaine lettuce, croutons, parmesan, Caesar dressing",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80",
        category: "Salads"
      },
      {
        id: "1-6",
        name: "Tiramisu",
        description: "Classic Italian coffee-flavored dessert",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
        category: "Desserts"
      }
    ]
  },
  {
    id: "2",
    name: "Sushi Master",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "30-40 min",
    deliveryFee: 3.49,
    minOrder: 20,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80",
    menu: [
      {
        id: "2-1",
        name: "California Roll",
        description: "Crab, avocado, and cucumber",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80",
        category: "Sushi Rolls"
      },
      {
        id: "2-2",
        name: "Salmon Nigiri",
        description: "Fresh salmon over rice (2 pieces)",
        price: 7.99,
        image: "https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=400&q=80",
        category: "Nigiri"
      },
      {
        id: "2-3",
        name: "Spicy Tuna Roll",
        description: "Tuna with spicy mayo and cucumber",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&q=80",
        category: "Sushi Rolls"
      },
      {
        id: "2-4",
        name: "Miso Soup",
        description: "Traditional Japanese soup with tofu and seaweed",
        price: 3.99,
        image: "https://images.unsplash.com/photo-1546552768-72d1ad9019c6?w=400&q=80",
        category: "Soup"
      },
      {
        id: "2-5",
        name: "Ramen Bowl",
        description: "Rich broth with noodles, egg, and pork",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
        category: "Ramen"
      }
    ]
  },
  {
    id: "3",
    name: "Burger House",
    cuisine: "American",
    rating: 4.6,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 10,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
    menu: [
      {
        id: "3-1",
        name: "Classic Burger",
        description: "Beef patty, lettuce, tomato, cheese, and special sauce",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
        category: "Burgers"
      },
      {
        id: "3-2",
        name: "Bacon Cheeseburger",
        description: "Double beef patty, bacon, cheese, and BBQ sauce",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80",
        category: "Burgers"
      },
      {
        id: "3-3",
        name: "French Fries",
        description: "Crispy golden fries",
        price: 4.99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80",
        category: "Sides"
      },
      {
        id: "3-4",
        name: "Onion Rings",
        description: "Crispy breaded onion rings",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80",
        category: "Sides"
      },
      {
        id: "3-5",
        name: "Milkshake",
        description: "Creamy vanilla, chocolate, or strawberry",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80",
        category: "Drinks"
      }
    ]
  },
  {
    id: "4",
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.7,
    deliveryTime: "25-35 min",
    deliveryFee: 2.49,
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    menu: [
      {
        id: "4-1",
        name: "Beef Tacos",
        description: "Three soft tacos with seasoned beef (3 pieces)",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
        category: "Tacos"
      },
      {
        id: "4-2",
        name: "Chicken Burrito",
        description: "Large burrito with grilled chicken, rice, and beans",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80",
        category: "Burritos"
      },
      {
        id: "4-3",
        name: "Quesadilla",
        description: "Cheese quesadilla with sour cream and salsa",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400&q=80",
        category: "Quesadillas"
      },
      {
        id: "4-4",
        name: "Nachos Supreme",
        description: "Tortilla chips with cheese, beans, jalapeños, and sour cream",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&q=80",
        category: "Appetizers"
      }
    ]
  },
  {
    id: "5",
    name: "Dragon Wok",
    cuisine: "Chinese",
    rating: 4.5,
    deliveryTime: "30-45 min",
    deliveryFee: 2.99,
    minOrder: 15,
    image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=800&q=80",
    menu: [
      {
        id: "5-1",
        name: "Kung Pao Chicken",
        description: "Spicy stir-fried chicken with peanuts and vegetables",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",
        category: "Mains"
      },
      {
        id: "5-2",
        name: "Beef Fried Rice",
        description: "Fried rice with beef and mixed vegetables",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
        category: "Rice"
      },
      {
        id: "5-3",
        name: "Spring Rolls",
        description: "Crispy vegetable spring rolls (4 pieces)",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1625804410503-51e89b6cf0f5?w=400&q=80",
        category: "Appetizers"
      },
      {
        id: "5-4",
        name: "Sweet & Sour Pork",
        description: "Battered pork with sweet and sour sauce",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&q=80",
        category: "Mains"
      }
    ]
  },
  {
    id: "6",
    name: "Curry Palace",
    cuisine: "Indian",
    rating: 4.8,
    deliveryTime: "35-45 min",
    deliveryFee: 3.99,
    minOrder: 18,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    menu: [
      {
        id: "6-1",
        name: "Chicken Tikka Masala",
        description: "Tender chicken in creamy tomato sauce",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80",
        category: "Curry"
      },
      {
        id: "6-2",
        name: "Butter Chicken",
        description: "Rich and creamy curry with tender chicken",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",
        category: "Curry"
      },
      {
        id: "6-3",
        name: "Garlic Naan",
        description: "Freshly baked flatbread with garlic",
        price: 3.99,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80",
        category: "Bread"
      },
      {
        id: "6-4",
        name: "Samosas",
        description: "Crispy pastries filled with spiced potatoes (3 pieces)",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80",
        category: "Appetizers"
      }
    ]
  }
];
