import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user"   // default role
  });

  const navigate = useNavigate();

  const handleChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/users/register",
        data
      );

      alert("Signup successful");
      navigate("/login");

    } catch (error) {
      console.log(error);
      alert("Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

          {/* Username */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              Username
            </label>
            <input
              type="text"
              name="username"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              onChange={handleChange}
              required
            />
          </div>

          {/* Role */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              Role
            </label>
            <select
              name="role"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="agent">Agent</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-2 bg-purple-500 hover:bg-purple-700 text-white py-2 rounded-lg transition duration-200"
          >
            Sign Up
          </button>

        </form>

      </div>

    </div>
  );
};

export default Signup;