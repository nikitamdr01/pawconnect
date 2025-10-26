"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  try {
    const response = await fetch("http://localhost:8000/users/token/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      localStorage.setItem("userName", username);
      localStorage.setItem("isLoggedIn", "true");

      // Fetch user role
      const userRes = await fetch("http://localhost:8000/users/current-user/", {
        headers: { Authorization: `Bearer ${data.access}` },
      });
      const userData = await userRes.json();

      setSuccess("Login successful!");

      if (userData.role === "admin") router.push("/admindashboard");
      else router.push("/profile");
    } else {
      setError(data.detail || "Invalid credentials");
    }
  } catch (err) {
    console.error(err);
    setError("Network error. Please try again.");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white shadow-xl rounded-xl overflow-hidden">
        {/* Left side - Illustration */}
        <div className="hidden md:flex md:w-1/2 bg-[#F4F0FA] items-center justify-center p-6">
          <div className="text-center">
            <img
              src="/image/login.jpg" 
              alt="Dog Illustration"
              className="max-w-full h-auto object-contain mx-auto"
              style={{ maxHeight: "400px" }}
            />
            <h2 className="text-2xl font-bold text-[#4B305F] mt-6 mb-2">
              Welcome to PawConnect 🐾
            </h2>
            <p className="text-gray-600 px-2">
              Log in to report lost pets, adopt dogs, or connect with pet lovers.
            </p>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-bold text-[#4B305F] mb-6 text-center">
            Login
          </h1>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm text-center">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-green-100 text-green-700 rounded text-sm text-center">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1" htmlFor="username">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#BA55D3]"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#BA55D3]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#BA55D3] text-white py-3 rounded-lg font-semibold hover:bg-[#9B33B0] transition-colors"
            >
              Log In
            </button>
          </form>

          <div className="flex justify-between mt-6 text-sm text-gray-500">
            <a href="#" className="hover:underline">
              Forgot your password?
            </a>
            <a href="/signup" className="hover:underline">
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
