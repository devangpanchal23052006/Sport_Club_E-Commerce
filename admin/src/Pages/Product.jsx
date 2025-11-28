import React, { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import { Link } from "react-router-dom";

const Product = () => {
  const [formData, setFormdata] = useState({});
  const [products, setProducts] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formData, [name]: value });
  };

  const handleChangeImg = (e) => {
    setFormdata({ ...formData, pimg: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Trim values to prevent spaces-only input
    const trimmedData = {
      pname: formData.pname?.trim(),
      description: formData.description?.trim(),
      price: Number(formData.price), // number me convert
      pimg: formData.pimg,
    };

    // Validate fields
    if (!trimmedData.pname || !trimmedData.description || !trimmedData.price) {
      alert("Please fill all fields properly (no empty spaces).");
      return;
    }

    // ✅ Check for negative price
    if (trimmedData.price <= 0) {
      alert("Price cannot be negative!");
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("pname", trimmedData.pname);
    formDataToSend.append("pimg", trimmedData.pimg);
    formDataToSend.append("description", trimmedData.description);
    formDataToSend.append("price", trimmedData.price);

    try {
      const response = await fetch("http://localhost:5000/products", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        alert("Product added successfully");
        fetchData();
      } else {
        alert("Failed to add product");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred");
    } finally {
      setFormdata({
        pname: "",
        pimg: null,
        description: "",
        price: 0,
      });
      document.getElementById("productImage").value = "";
    }
  };

  const handleDelete = async (productId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/Delproducts/${productId}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        alert("🗑️ Product deleted successfully");
        fetchData();
      } else {
        alert("❌ Failed to delete product");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ An error occurred");
    }
  };

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/getProducts");
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error("Failed to fetch products");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Navbar>
      <div className="container my-5">
        {/* Form Section */}
        <div className="card shadow-lg border-0 rounded-4 mb-5">
          <div className="card-body p-4">
            <h3 className="mb-4 fw-bold text-warning">🛒 Manage Products</h3>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <div className="mb-3">
                <label htmlFor="productName" className="form-label fw-semibold">
                  Product Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="productName"
                  name="pname"
                  value={formData.pname}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="productImage" className="form-label fw-semibold">
                  Product Image
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="productImage"
                  name="pimg"
                  onChange={handleChangeImg}
                  required
                />
              </div>

              <div className="mb-3">
                <label
                  htmlFor="productDescription"
                  className="form-label fw-semibold"
                >
                  Product Description
                </label>
                <textarea
                  className="form-control"
                  id="productDescription"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label htmlFor="productPrice" className="form-label fw-semibold">
                  Product Price
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="productPrice"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-warning fw-bold w-100">
                ➕ Add Product
              </button>
            </form>
          </div>
        </div>

        {/* Product List Section */}
        <h3 className="fw-bold text-dark mb-3">📋 Product List</h3>
        <div className="table-responsive shadow-lg rounded-4 overflow-hidden">
          <table className="table align-middle table-striped">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Image</th>
                <th>Description</th>
                <th>Price (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product._id}>
                    <td className="text-muted">{product._id.slice(-6)}</td>
                    <td className="fw-semibold">{product.pname}</td>
                    <td>
                      {product.pimg && (
                        <img
                          src={`http://localhost:5000/uploads/${product.pimg}`}
                          alt={product.pname}
                          className="img-thumbnail rounded-3 shadow-sm"
                          style={{
                            width: "90px",
                            height: "90px",
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </td>
                    <td>{product.description}</td>
                    <td className="fw-bold text-success">₹{product.price}</td>
                    <td>
                      <Link
                        to={`/update-product/${product._id}`}
                        className="btn btn-sm btn-outline-primary me-2"
                      >
                        ✏️ Update
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    🚫 No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      </Navbar>
    </>
  );
};

export default Product;
