import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: ""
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
        "http://localhost:3000/users/login",
        data,{withCredentials:true}
      );

      alert("Login successful");
      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

        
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

          

          {/* Button */}
          <button
            type="submit"
            className="mt-2 bg-purple-500 hover:bg-purple-700 text-white py-2 rounded-lg transition duration-200"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;