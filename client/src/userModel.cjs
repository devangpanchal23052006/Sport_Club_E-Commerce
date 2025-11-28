const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  pname: String,
  pimg: String,
  description: String,
  price: Number,
});

const user = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  gender: String,
  city: String,
  profile: String
});

// const carts = new mongoose.Schema({
//   order_date: { type: Date, default: Date.now },
//   pid: String,
//   uid: String,
//   qty: { type: Number, default: 1 },
//   ordered: { type: Boolean, default: false }, // ✅ mark if this item is ordered
// });

const cartSchema = new mongoose.Schema({
  pid: String,
  uid: String,
  quantity: { type: Number, default: 1 },
  order_date: { type: Date, default: Date.now },
  price: Number
});
const Product = mongoose.model("product", productSchema, "products");

const User = mongoose.model("user", user, "user");

// const Carts = mongoose.model("carts", carts, "carts");
const Cart = mongoose.model("Cart", cartSchema, "carts");

module.exports = { Product, User, Cart };
