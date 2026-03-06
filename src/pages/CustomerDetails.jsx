import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/customers/${id}`
        );

        if (response.data.success) {
          setCustomer(response.data.data);
        }

        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch customer", error);
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id]);

  if (loading) {
    return <div className="text-center mt-10">Loading customer...</div>;
  }

  if (!customer) {
    return <div className="text-center mt-10">Customer not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Customer Details
        </h1>

        <div className="space-y-3">
          <p>
            <strong>Name:</strong> {customer.name}
          </p>

          <p>
            <strong>Email:</strong> {customer.email}
          </p>

          <p>
            <strong>Phone:</strong> {customer.phone}
          </p>

          <p>
            <strong>Address:</strong> {customer.address}
          </p>

          <p>
            <strong>ID:</strong> {customer._id}
          </p>
        </div>

        <div className="flex gap-4 mt-6">

          <button
            onClick={() => navigate(`/edit-customer/${customer._id}`)}
            className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => navigate("/")}
            className="bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded"
          >
            Back
          </button>

        </div>

      </div>

    </div>
  );
};

export default CustomerDetail;