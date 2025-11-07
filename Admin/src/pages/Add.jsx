import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";

const Add = () => {
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setData({ ...data, image: files[0] });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("category", data.category);
      formData.append("image", data.image);

      const response = await axios.post(`${API_BASE_URL}/api/food/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        alert("✅ Food item added successfully!");
        setData({
          name: "",
          description: "",
          price: "",
          category: "",
          image: null,
        });
      } else {
        alert("❌ Error adding food item: " + response.data.message);
      }
    } catch (error) {
      console.error("Error adding food item:", error);
      alert("Something went wrong while adding food item!");
    }
  };

  return (
    <div className="add-container">
      <h2>Add New Food Item</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={data.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={data.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={data.price}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={data.category}
          onChange={handleChange}
          required
        />
        <input type="file" name="image" onChange={handleChange} required />
        <button type="submit">Add Food</button>
      </form>
    </div>
  );
};

export default Add;
