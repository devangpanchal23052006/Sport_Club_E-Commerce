// const mongoose = require("mongoose");

// const adminSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//   },
//   password: {
//     type: String,
//     required: true,
//   },
// });

// const productSchema = new mongoose.Schema({
//   pname: String,
//   pimg: String,
//   description: String,
//   price: Number,
// });

// const registerSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   password: String,
//   gender: String,
//   city: String,
//   profile: String,
// });

// const cartSchema = new mongoose.Schema({
//   order_date: { type: Date, default: Date.now },
//   pid: String,
//   uid: String,
//   price: Number,
// });

// // Models
// const Product = mongoose.model("product", productSchema, "products");
// const Admin = mongoose.model("admin", adminSchema, "admins");
// const Register = mongoose.model("user", registerSchema, "user");  // 👈 matches DB collection
// const Cart = mongoose.model("cart", cartSchema, "carts");

// module.exports = { Admin, Product, Register, Cart };
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const productSchema = new mongoose.Schema({
  pname: String,
  pimg: String,
  description: String,
  price: Number,
});

const registerSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  gender: String,
  city: String,
  profile: String,
});

const cartSchema = new mongoose.Schema({
  order_date: { type: Date, default: Date.now },
  pid: String,       // Product ID (string form)
  uid: String,       // User ID (string form)
  quantity: { type: Number, default: 1 },
  price: Number,
});

const Product = mongoose.model("product", productSchema, "products");
const Admin = mongoose.model("admin", adminSchema, "admins");
const Register = mongoose.model("user", registerSchema, "user");
const Cart = mongoose.model("cart", cartSchema, "carts");

module.exports = { Admin, Product, Register, Cart };
