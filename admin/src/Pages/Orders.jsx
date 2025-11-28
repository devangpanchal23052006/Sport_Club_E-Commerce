import React, { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";

const Orders = () => {
  const [data, setData] = useState([]);

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:5000/orders");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  // Delete order
  const handleDelete = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
      const response = await fetch(`http://localhost:5000/orders/${orderId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Order deleted successfully");
        fetchOrders(); // Refresh table
      } else {
        alert("Failed to delete order");
      }
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Error occurred while deleting order");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <>
      <Navbar>
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4 text-warning">📦 Manage Orders</h2>

        <div className="table-responsive shadow-lg rounded-4 overflow-hidden">
          <table className="table align-middle mb-0">
            <thead className="table-warning text-dark">
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Date</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.length > 0 ? (
                data.map((order) => {
                  const user = order.uid;       // populated user
                  const product = order.pid;    // populated product

                  return (
                    <tr key={order._id}>
                      <td>{order._id.slice(-6)}</td>
                      <td>{user?.name}</td>
                      <td>{product?.pname}</td>
                      <td>{order.quantity}</td>
                      <td>₹{product?.price * order.quantity}</td>
                      <td>{new Date(order.order_date).toLocaleDateString()}</td>
                      <td>
                        <img
                          src={`http://localhost:5000/uploads/${product?.pimg}`}
                          alt={product?.pname}
                          style={{ width: "80px", height: "80px", objectFit: "cover" }}
                        />
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(order._id)}
                        >
                          ❌ Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-muted">
                    🚫 No Orders Found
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

export default Orders;
