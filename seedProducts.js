const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const products = [
  // Men's Category
  {
    name: "Classic White T-Shirt",
    description: "Premium cotton t-shirt perfect for everyday wear. Soft, breathable, and comfortable.",
    price: 29.99,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 100
  },
  {
    name: "Denim Jacket",
    description: "Timeless denim jacket with a modern fit. Perfect for layering in any season.",
    price: 89.99,
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 75
  },
  {
    name: "Slim Fit Jeans",
    description: "Comfortable stretch denim jeans with a modern slim fit. Dark wash for versatile styling.",
    price: 69.99,
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 120
  },
  {
    name: "Casual Hoodie",
    description: "Cozy cotton-blend hoodie with kangaroo pocket. Perfect for casual outings.",
    price: 49.99,
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 90
  },
  {
    name: "Formal Dress Shirt",
    description: "Crisp white dress shirt made from premium cotton. Perfect for office or formal occasions.",
    price: 59.99,
    imageUrl: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 80
  },
  {
    name: "Chino Pants",
    description: "Classic chino pants in khaki. Versatile and comfortable for work or casual wear.",
    price: 54.99,
    imageUrl: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 95
  },
  {
    name: "Polo Shirt",
    description: "Classic polo shirt with ribbed collar. Made from breathable pique cotton.",
    price: 39.99,
    imageUrl: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 110
  },

  // Women's Category
  {
    name: "Floral Summer Dress",
    description: "Light and breezy floral dress perfect for summer days. Feminine and comfortable.",
    price: 79.99,
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 85
  },
  {
    name: "Elegant Blouse",
    description: "Sophisticated silk-blend blouse suitable for office or evening wear.",
    price: 64.99,
    imageUrl: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 70
  },
  {
    name: "High-Waisted Jeans",
    description: "Trendy high-waisted jeans with a flattering fit. Made from stretch denim.",
    price: 74.99,
    imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 100
  },
  {
    name: "Cozy Cardigan",
    description: "Soft knit cardigan perfect for layering. Available in multiple colors.",
    price: 59.99,
    imageUrl: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 80
  },
  {
    name: "Midi Skirt",
    description: "Elegant midi skirt with a flowing silhouette. Perfect for any occasion.",
    price: 54.99,
    imageUrl: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 75
  },
  {
    name: "Leather Jacket",
    description: "Classic leather jacket with modern details. A wardrobe essential.",
    price: 199.99,
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 50
  },
  {
    name: "Casual Tank Top",
    description: "Comfortable cotton tank top in various colors. Perfect for layering or wearing alone.",
    price: 24.99,
    imageUrl: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?w=500",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 120
  },

  // Kids Category
  {
    name: "Kids Graphic T-Shirt",
    description: "Fun graphic t-shirt for kids. Soft cotton fabric for all-day comfort.",
    price: 19.99,
    imageUrl: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 100
  },
  {
    name: "Kids Denim Shorts",
    description: "Comfortable denim shorts for active kids. Durable and stylish.",
    price: 29.99,
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 90
  },
  {
    name: "Kids Hoodie",
    description: "Cozy hoodie for kids with fun colors. Perfect for cooler days.",
    price: 34.99,
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 85
  },
  {
    name: "Kids Dress",
    description: "Adorable dress for special occasions. Comfortable and stylish.",
    price: 44.99,
    imageUrl: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 70
  },
  {
    name: "Kids Joggers",
    description: "Comfortable jogger pants for active kids. Soft and breathable.",
    price: 32.99,
    imageUrl: "https://images.unsplash.com/photo-1560857792-215f9e3534ed?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 95
  },
  {
    name: "Kids Jacket",
    description: "Warm and stylish jacket for kids. Perfect for outdoor adventures.",
    price: 54.99,
    imageUrl: "https://images.unsplash.com/photo-1514846326710-096e4a8035e0?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 60
  },
  {
    name: "Kids Polo Shirt",
    description: "Classic polo shirt for kids. Great for school or casual outings.",
    price: 27.99,
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 80
  }
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany();
    console.log('Products cleared');

    // Insert new products
    await Product.insertMany(products);
    console.log('Products seeded successfully');

    process.exit();
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();