// server.cjs
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const { User, Product, Order, Cart } = require("./userModel.cjs");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const port = 4000;

// ---------------- Multer Config ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname.toLowerCase());
  },
});
const upload = multer({ storage });

// ---------------- MongoDB ----------------
mongoose
  .connect("mongodb://localhost:27017/dbProject")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// --------------- Sing Up ----------------
app.post("/signup", upload.single("profile"), async (req, res) => {
  try {
    const { name, email, password, gender, city } = req.body;
    const profile = req.file ? req.file.filename : null;

    const checkUser = await User.findOne({ email });
    if (checkUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({
      name,
      email,
      password,
      gender,
      city,
      profile,
    });

    await newUser.save();
    res.status(200).json({ message: "Signup successful" });
  } catch (err) {
    console.log("Signup Error:", err);
    res.status(500).json({ message: "Signup failed" });
  }
});



// ---------------- Login ----------------
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if (user) res.json({ message: "Login successful", id: user._id });
    else res.status(401).json({ message: "Invalid credentials" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Add to Cart ----------------
app.post("/addToCart", async (req, res) => {
  try {
    const { uid, pid } = req.body;
    const exists = await Cart.findOne({ uid, pid });
    if (exists) return res.status(400).json({ message: "Already in cart" });

    const newCart = new Cart({ uid, pid });
    await newCart.save();
    res.json({ message: "Added to cart" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Check Cart ----------------
app.get("/checkCart/:uid/:pid", async (req, res) => {
  try {
    const { uid, pid } = req.params;
    const exists = await Cart.findOne({ uid, pid });
    res.json({ inCart: !!exists });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Place Order ----------------

// app.post("/placeOrder", async (req, res) => {
//   try {
//     const { uid } = req.body;
//     if (!uid) return res.status(400).json({ message: "User ID required" });

//     const cartItems = await Cart.aggregate([
//       { $match: { uid } },
//       {
//         $addFields: {
//           uidObjectId: { $toObjectId: "$uid" },
//           pidObjectId: { $toObjectId: "$pid" },
//         },
//       },
//       {
//         $lookup: {
//           from: "registers",
//           localField: "uidObjectId",
//           foreignField: "_id",
//           as: "user_details",
//         },
//       },
//       {
//         $lookup: {
//           from: "products",
//           localField: "pidObjectId",
//           foreignField: "_id",
//           as: "product_details",
//         },
//       },
//     ]);

//     if (!cartItems.length)
//       return res.status(400).json({ message: "Cart is empty" });

//     const orders = cartItems.map((item) => ({
//       user_details: item.user_details[0],
//       product_details: item.product_details[0],
//       order_date: new Date(),
//       status: "Pending",
//     }));

//     await Order.insertMany(orders);
//     await Cart.deleteMany({ uid });

//     res.json({ message: "Order placed successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// 2nd code cheng 
// app.post("/placeOrder", async (req, res) => {
//   try {
//     const { uid } = req.body;
//     if (!uid) return res.status(400).json({ message: "User ID required" });

//     // Get all cart items
//     const cartItems = await Cart.find({ uid, ordered: false });
//     if (!cartItems.length)
//       return res.status(400).json({ message: "Cart is empty" });

//     // Mark items as ordered
//     await Cart.updateMany(
//       { uid, ordered: false },
//       { $set: { ordered: true, order_date: new Date() } }
//     );

//     res.json({ message: "Order placed successfully and saved in cart collection" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// 3rd code cheng
app.post("/placeOrder", async (req, res) => {
  try {
    const { uid, pid, qty } = req.body;

    const newOrder = new Cart({
      uid,
      pid,
      quantity: qty,
    });

    await newOrder.save();

    res.json({ message: "Order Saved Successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error placing order" });
  }
});


// ---------------- Get Orders (for Admin / Client) ----------------
// app.get("/orders", async (req, res) => {
//   try {
//     const orders = await Order.find();
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });
app.get("/getProducts", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching products" });
  }
});

// ---------------- Products ----------------
app.post("/products", upload.single("pimg"), async (req, res) => {
  try {
    const { pname, description, price } = req.body;
    const pimg = req.file ? req.file.filename : null;

    const product = new Product({ pname, description, price, pimg });
    await product.save();
    res.json({ message: "Product added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/getProducts", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/getProducts/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.put("/updateProducts/:id", async (req, res) => {
  try {
    const { pname, description, price } = req.body;
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { pname, description, price },
      { new: true }
    );
    res.json({ message: "Product updated", product: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.delete("/Delproducts/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Delete Order ----------------
app.delete("/Delorders/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Start Server ----------------
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
