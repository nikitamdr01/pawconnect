"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Profile() {
  const [user, setUser] = useState(null); // backend user info
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [activeTab, setActiveTab] = useState("view");
  const [loading, setLoading] = useState(true); // loading state
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:8000/users/current-user/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch user");

        const data = await res.json();
        setUser({ username: data.username, email: data.email });
        setPhone(data.phone || "");
        setAddress(data.address || "");
      } catch (err) {
        console.error(err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  const handleLogout = () => {
    ["access", "refresh"].forEach((key) => localStorage.removeItem(key));
    router.push("/login");
  };

  const handleSave = async () => {
    const token = localStorage.getItem("access");
    if (!token) return;

    try {
      const response = await fetch("http://localhost:8000/users/update-profile/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ phone, address }),
      });

      if (!response.ok) throw new Error("Failed to update profile");
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Error updating profile.");
    }
  };

  // Show loading while fetching user
  if (loading) return <div className="p-8 text-center text-gray-600">Loading profile...</div>;
  if (!user) return null;

  const renderContent = () => {
    switch (activeTab) {
      case "view":
        return (
          <div>
            <h2 className="text-xl font-semibold text-[#4B305F] mb-4">My Profile</h2>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {phone || "Not set"}</p>
            <p><strong>Address:</strong> {address || "Not set"}</p>
          </div>
        );
      case "edit":
        return (
          <div>
            <h2 className="text-xl font-semibold text-[#4B305F] mb-4">Edit Profile</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              <div>
                <label className="block text-gray-700 mb-1">Username</label>
                <input type="text" value={user.username} readOnly className="w-full border p-2 rounded bg-gray-100" />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input type="email" value={user.email} readOnly className="w-full border p-2 rounded bg-gray-100" />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full border p-2 rounded"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your address"
                  className="w-full border p-2 rounded"
                />
              </div>
              <button
                type="submit"
                className="bg-[#BA55D3] text-white px-4 py-2 rounded hover:bg-[#9B45B0]"
              >
                Save Changes
              </button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7FB] flex justify-center py-10">
      <div className="bg-white shadow-md rounded-xl w-full max-w-4xl flex border border-gray-200">
        {/* Sidebar */}
        <div className="w-1/3 border-r border-gray-200 p-6 bg-[#F4ECFA]">
          <h2 className="text-lg font-semibold text-[#4B305F] mb-6">{user.username}</h2>
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab("view")}
              className={`w-full text-left px-4 py-2 rounded-md transition ${activeTab === "view" ? "bg-[#BA55D3] text-white" : "hover:bg-[#F9F4FF] text-gray-700"}`}
            >
              👤 View Profile
            </button>
            <button
              onClick={() => setActiveTab("edit")}
              className={`w-full text-left px-4 py-2 rounded-md transition ${activeTab === "edit" ? "bg-[#BA55D3] text-white" : "hover:bg-[#F9F4FF] text-gray-700"}`}
            >
              ✏️ Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 rounded-md text-red-600 hover:bg-red-50 transition"
            >
              🚪 Logout
            </button>
          </nav>
        </div>

        {/* Right Side Content */}
        <div className="w-2/3 p-8">{renderContent()}</div>
      </div>
    </div>
  );
}
