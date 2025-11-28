import React, { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import { useNavigate, useParams } from "react-router-dom";

const UpdateProduct = () => {
  const [formData, setFormdata] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const fetchData = async () => {
    const response = await fetch(`http://localhost:5000/getProducts/${id}`);
    if (response.ok) {
      const data = await response.json();
      setFormdata(data);
    } else {
      console.error("Failed to fetch product");
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formData, [name]: value });
    console.log(formData);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`http://localhost:5000/updateProducts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    if (response.ok) {
      console.log("Product updated successfully");
      navigate("/");
    } else {
      console.error("Failed to update product");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <>
      <Navbar>
        <div className=" p-4">
          <form
            className="bg-white p-4 rounded shadow border"
            onSubmit={handleSubmit}
          >
            <h3 className="border-bottom pb-3">Manage Products</h3>
            <div className="mb-3">
              <label
                htmlFor="productName"
                className="form-label border-secondary"
              >
                Product Name
              </label>
              <input
                type="text"
                className="form-control border-secondary"
                id="productName"
                name="pname"
                value={formData.pname}
                onChange={(e) => handleChange(e)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="productDescription" className="form-label">
                Product Description
              </label>
              <textarea
                className="form-control border-secondary"
                id="productDescription"
                name="description"
                rows="3"
                value={formData.description}
                onChange={(e) => handleChange(e)}
                required
              ></textarea>
            </div>
            <div className="mb-3">
              <label htmlFor="productPrice" className="form-label">
                Product Price
              </label>
              <input
                type="number"
                className="form-control border-secondary"
                id="productPrice"
                name="price"
                value={formData.price}
                onChange={(e) => handleChange(e)}
                required
              />
            </div>
            <button type="submit" className="btn btn-outline-secondary">
              Update Product
            </button>
          </form>
        </div>
      </Navbar>
    </>
  );
};

export default UpdateProduct;
