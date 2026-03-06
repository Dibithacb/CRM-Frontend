import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditCustomer = () => {
  const { id } = useParams();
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

  // Fetch existing customer
  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/customers/${id}`);
        if (res.data.success) {
          setCustomer(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching customer:", error);
      }
    };

    fetchCustomer();
  }, [id]);

  // Update customer
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.patch(
        `http://localhost:3000/customers/${id}`,
        customer
      );

      alert("Customer updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update customer");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Edit Customer
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            className="border px-4 py-2 rounded"
            placeholder="Customer Name"
            required
          />

          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            className="border px-4 py-2 rounded"
            placeholder="Email"
            required
          />

          <input
            type="text"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            className="border px-4 py-2 rounded"
            placeholder="Phone"
            required
          />

          <input
            type="text"
            name="address"
            value={customer.address}
            onChange={handleChange}
            className="border px-4 py-2 rounded"
            placeholder="Address"
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white py-2 rounded"
          >
            Update Customer
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-500 hover:bg-gray-700 text-white py-2 rounded"
          >
            Cancel
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditCustomer;