"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const signupData = {
      username,
      email,
      password,
      confirm_password: confirmPassword,
    };

    try {
      const response = await fetch("http://localhost:8000/users/users/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.non_field_errors?.[0] ||
          data.username?.[0] ||
          data.email?.[0] ||
          "Signup failed. Please try again."
        );
        return;
      }

      setSuccess("Signup successful! Redirecting to login...");
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push("/login");
      }, 2000);

    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white shadow-xl rounded-xl overflow-hidden">
        {/* Left side - Illustration */}
        <div className="hidden md:flex md:w-1/2 bg-[#F4F0FA] items-center justify-center p-8">
          <div className="text-center">
            <img
              src="/image/signup.jpg"
              alt="Dog Illustration"
              className="w-3/4 mx-auto mb-6"
            />
            <h2 className="text-3xl font-bold text-[#4B305F] mb-4">
              Join PawConnect 🐾
            </h2>
            <p className="text-gray-600">
              Create an account to adopt pets, report lost dogs, or connect with pet lovers.
            </p>
          </div>
        </div>

        {/* Right side - Signup form */}
        <div className="w-full md:w-1/2 p-10">
          <h1 className="text-2xl md:text-3xl font-bold text-[#4B305F] mb-6 text-center">
            Sign Up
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

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-1" htmlFor="username">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose a username"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#BA55D3]"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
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

            <div>
              <label className="block text-gray-700 mb-1" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#BA55D3]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#BA55D3] text-white py-3 rounded-lg font-semibold hover:bg-[#9B33B0] transition-colors"
            >
              Sign Up
            </button>
          </form>

          <div className="flex justify-center mt-6 text-sm text-gray-500">
            <a href="/login" className="hover:underline">
              Already have an account? Log In
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
