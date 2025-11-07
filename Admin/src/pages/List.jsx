import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { API_BASE_URL } from "../config"; // ✅ import backend URL

function List() {
  const [list, setList] = useState([]);

  // Fetch food list from backend
  const fetchList = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/food/list`);
      const data = response.data.foodItem;
      setList(data);
      console.log("Fetched food list:", data);
    } catch (error) {
      console.error("Error fetching list:", error);
      toast.error("Error occurred while fetching the list");
    }
  };

  // Remove a food item
  const removeHandler = async (id) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/food/remove`, { id });
      await fetchList();

      if (response.data.success) {
        toast.success("Removed successfully");
      } else {
        toast.error("Error while removing");
      }
    } catch (error) {
      console.error("Error removing item:", error);
      toast.error("Error occurred while removing item");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p className="font-bold text-xl mb-4">All Foods List</p>

      <div className="listTable">
        <div className="listTableformat min-w-[80vw] bg-[#f9f9f9] grid border-[1px] border-[#cacaca] text-[13px] grid-cols-[0.5fr_2fr_1fr_1fr_0.5fr] items-center gap-[10px] py-3 px-[15px] title">
          <p>Image</p>
          <p>Name</p>
          <p>Category</p>
          <p>Price</p>
          <p>Action</p>
        </div>

        {list.map((item, index) => (
          <div
            key={index}
            className="listTableformat grid border-[1px] border-[#cacaca] text-[13px] grid-cols-[0.5fr_2fr_1fr_1fr_0.5fr] items-center gap-[10px] py-3 px-[15px]"
          >
            <img
              src={`${API_BASE_URL}/images/${item.image}`}
              className="w-16 h-16 object-cover rounded-md"
              alt={item.name}
            />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>₹{item.price}</p>
            <p
              onClick={() => removeHandler(item.id)} // ✅ use id (MySQL) not _id
              className="font-semibold cursor-pointer text-red-500 hover:text-red-700"
            >
              X
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default List;
