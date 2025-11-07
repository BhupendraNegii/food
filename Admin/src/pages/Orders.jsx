import React, { useEffect, useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { API_BASE_URL } from "../config"; // ✅ use backend URL from config
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  // ✅ Fetch all orders from backend
  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/order/all`);
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Failed to fetch orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Error occurred while fetching orders");
    }
  };

  // ✅ Update order status
  const statusHandler = async (e, orderId) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/order/update`, {
        orderid: orderId,
        status: e.target.value,
      });

      if (response.data.success) {
        await fetchAllOrders();
        toast.success("Status updated successfully");
      } else {
        toast.error("Failed to update order status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Error occurred while updating status");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="w-full py-1 px-2 font-mukta">
      <h1 className="text-center text-2xl mb-4 font-semibold text-orange-600">
        Orders Management
      </h1>

      <div className="container">
        {orders.length === 0 ? (
          <p className="text-center text-gray-500 mt-5">
            No orders available yet.
          </p>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              className="grid rounded-lg border border-orange-500 p-5 my-5 text-sm text-gray-700 grid-cols-[0.5fr_2fr_1fr_1fr_1fr] items-start"
            >
              <img
                src={assets.parcel_icon}
                alt="parcel"
                className="w-10 h-10 object-contain"
              />

              {/* Order Details */}
              <div className="font-semibold">
                <p>
                  {order.items.map((item, idx) => (
                    <span key={idx}>
                      {item.name} x {item.quantity}
                      {idx < order.items.length - 1 && ", "}
                    </span>
                  ))}
                </p>

                <p className="font-semibold mt-3 mb-1">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <div className="font-medium text-gray-500">
                  <p>{order.address.street},</p>
                  <p>
                    {order.address.city}, {order.address.state},{" "}
                    {order.address.country}, {order.address.zipcode}
                  </p>
                </div>
                <p className="font-medium text-gray-500 mt-1">
                  {order.address.phone}
                </p>
              </div>

              <p className="font-semibold text-gray-600">
                Items: {order.items.length}
              </p>
              <p className="font-bold text-orange-600">₹{order.amount}</p>

              <select
                onChange={(e) => statusHandler(e, order.id)} // ✅ use order.id (MySQL)
                value={order.status}
                className="bg-orange-50 border border-orange-500 rounded-md py-1 px-2 outline-none w-[max(10vw,120px)]"
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out For Delivery">Out For Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        )}
      </div>

      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default Orders;
