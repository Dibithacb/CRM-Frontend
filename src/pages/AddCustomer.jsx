import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddCustomer = () => {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/customers", customer);
      alert("Customer added successfully");

      navigate("/"); // go back to Home page
    } catch (error) {
      console.error(error);
      alert("Failed to add customer");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Add New Customer
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            className="border px-4 py-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Customer Email"
            className="border px-4 py-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="border px-4 py-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="address"
            className="border px-4 py-2 rounded"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-700 text-white py-2 rounded"
          >
            Add Customer
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-400 hover:bg-gray-600 text-white py-2 rounded"
          >
            Cancel
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddCustomer;