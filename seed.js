require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db/connectDB");
const Category = require("./models/Category");
const Product = require("./models/Product");
const Order = require("./models/Order");

const categoriesData = [
  {
    name: "Electronics",
    description: "Gadgets, devices, and accessories for everyday tech needs.",
  },
  {
    name: "Clothing",
    description: "Everyday and formal wear for men and women.",
  },
  {
    name: "Books",
    description: "Fiction, non-fiction, and educational reading material.",
  },
];

// categoryName below is used only to look up the created category's _id;
// it is stripped out before inserting into the Product collection.
const productsData = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Over-ear headphones with active noise cancellation.",
    price: 79.99,
    stock: 25,
    images: ["headphones-1.jpg"],
    categoryName: "Electronics",
  },
  {
    name: "Smartphone Stand",
    description: "Adjustable aluminum stand compatible with most phones.",
    price: 15.5,
    stock: 100,
    images: ["phone-stand-1.jpg"],
    categoryName: "Electronics",
  },
  {
    name: "Men's Cotton T-Shirt",
    description: "Breathable 100% cotton crew-neck t-shirt.",
    price: 12.99,
    stock: 60,
    images: ["tshirt-1.jpg"],
    categoryName: "Clothing",
  },
  {
    name: "Women's Denim Jacket",
    description: "Classic fit denim jacket with button closure.",
    price: 45.0,
    stock: 30,
    images: ["jacket-1.jpg"],
    categoryName: "Clothing",
  },
  {
    name: "Clean Code",
    description: "A handbook of agile software craftsmanship by Robert C. Martin.",
    price: 34.99,
    stock: 40,
    images: ["clean-code.jpg"],
    categoryName: "Books",
  },
  {
    name: "The Pragmatic Programmer",
    description: "Classic guide to becoming a better software developer.",
    price: 29.99,
    stock: 35,
    images: ["pragmatic-programmer.jpg"],
    categoryName: "Books",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Cleanup order matters: remove dependents before the collections
    // they reference (Orders -> Products -> Categories).
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    console.log("Old data cleaned up (Orders, Products, Categories)");

    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`${createdCategories.length} categories added`);

    const productsToInsert = productsData.map(({ categoryName, ...rest }) => {
      const matchedCategory = createdCategories.find((c) => c.name === categoryName);
      return { ...rest, category: matchedCategory._id };
    });

    const createdProducts = await Product.insertMany(productsToInsert);
    console.log(`${createdProducts.length} products added`);
  } catch (error) {
    console.error(`Seeding Error: ${error.message}`);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected. Seeding process finished.");
  }
};

seedDatabase();
