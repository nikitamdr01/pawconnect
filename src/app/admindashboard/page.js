"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [overview, setOverview] = useState(null);
  const [lostDogs, setLostDogs] = useState([]);
  const [activeSection, setActiveSection] = useState("dashboard"); 
  const [selectedDogImage, setSelectedDogImage] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) return router.push("/login");

    const fetchUser = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/users/current-user/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.role !== "admin") router.push("/profile");
        else setUser(data);
      } catch (err) {
        console.error(err);
        router.push("/login");
      }
    };

    const fetchOverview = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/admindashboard/overview/");
        if (!res.ok) throw new Error("Failed to fetch overview");
        const data = await res.json();
        setOverview(data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchLostDogs = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/lostdogs/api/lostdogs/");
        if (!res.ok) throw new Error("Failed to fetch lost dogs");
        const data = await res.json();
        setLostDogs(data);
      } catch (err) {
        console.error("Error fetching lost dogs:", err);
      }
    };

    fetchUser();
    fetchOverview();
    fetchLostDogs();
  }, [router]);

  const handleLogout = () => {
    ["userName", "access", "refresh"].forEach((key) => localStorage.removeItem(key));
    localStorage.setItem("isLoggedIn", "false");
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F9F7FB] flex justify-center py-10">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-6xl flex border border-gray-200 overflow-hidden">
        {/* Sidebar */}
        <div className="w-1/4 border-r border-gray-200 p-6 bg-[#F4ECFA] flex flex-col">
          <h2 className="text-lg font-semibold text-[#4B305F]">{user.username}</h2>
          <p className="text-sm text-gray-600 mt-1">{user.email}</p>
          <nav className="mt-6 space-y-2 flex flex-col">
            <button
              onClick={() => setActiveSection("dashboard")}
              className={`w-full text-left px-4 py-2 rounded-md transition ${
                activeSection === "dashboard"
                  ? "bg-[#BA55D3] text-white"
                  : "hover:bg-purple-100"
              }`}
            >
              🛠 Dashboard
            </button>
            <button
              onClick={() => setActiveSection("lostdogs")}
              className={`w-full text-left px-4 py-2 rounded-md transition ${
                activeSection === "lostdogs"
                  ? "bg-[#BA55D3] text-white"
                  : "hover:bg-purple-100"
              }`}
            >
              🐾 Lost Dogs
            </button>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 rounded-md text-red-600 hover:bg-red-50 transition mt-auto"
            >
              🚪 Logout
            </button>
          </nav>
        </div>

        {/* Main content */}
        <div className="w-3/4 p-8">
          {/* Dashboard Section */}
          {activeSection === "dashboard" && (
            <>
              <h1 className="text-2xl font-bold text-[#4B305F] mb-6">
                Welcome to Admin Dashboard
              </h1>

              {overview ? (
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="bg-purple-50 p-4 rounded-xl shadow-md">
                    <h2 className="text-sm text-gray-500">Total Users</h2>
                    <p className="text-2xl font-bold text-[#4B305F]">{overview.total_users}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-xl shadow-md">
                    <h2 className="text-sm text-gray-500">Active Users</h2>
                    <p className="text-2xl font-bold text-[#4B305F]">{overview.active_users}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-xl shadow-md">
                    <h2 className="text-sm text-gray-500">Total Dogs</h2>
                    <p className="text-2xl font-bold text-[#4B305F]">{overview.total_dogs}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-xl shadow-md">
                    <h2 className="text-sm text-gray-500">Available for Adoption</h2>
                    <p className="text-2xl font-bold text-[#4B305F]">{overview.total_for_adoption}</p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-400 mb-10">Loading dashboard overview...</p>
              )}
            </>
          )}

          {/* Lost Dogs Section */}
          {activeSection === "lostdogs" && (
            <>
              <h1 className="text-2xl font-bold text-[#4B305F] mb-6">Lost Dogs</h1>

              {lostDogs.length === 0 ? (
                <p className="text-gray-400">No lost dogs reported yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead className="bg-purple-50 text-[#4B305F]">
                      <tr>
                        <th className="text-left px-4 py-2 border-b">Photo</th>
                        <th className="text-left px-4 py-2 border-b">Name</th>
                        <th className="text-left px-4 py-2 border-b">Breed</th>
                        <th className="text-left px-4 py-2 border-b">Age</th>
                        <th className="text-left px-4 py-2 border-b">Last Seen</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lostDogs.map((dog) => (
                        <tr key={dog.id} className="hover:bg-purple-50">
                          <td className="px-4 py-2 border-b">
                            {dog.image ? (
                              <img
                                src={dog.image}
                                alt={dog.name || "Unnamed Dog"}
                                className="w-10 h-10 object-cover rounded-full cursor-pointer"
                                onClick={() => setSelectedDogImage(dog.image)}
                              />
                            ) : (
                              <div className="w-10 h-10 bg-gray-300 rounded-full" />
                            )}
                          </td>
                          <td className="px-4 py-2 border-b">{dog.name || "Unnamed Dog"}</td>
                          <td className="px-4 py-2 border-b">{dog.breed || "Unknown"}</td>
                          <td className="px-4 py-2 border-b">{dog.age || "Unknown"}</td>
                          <td className="px-4 py-2 border-b">{dog.last_seen || "Unknown"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Lightbox for dog image */}
              {selectedDogImage && (
                <div
                  className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
                  onClick={() => setSelectedDogImage(null)}
                >
                  <img
                    src={selectedDogImage}
                    alt="Selected Dog"
                    className="max-h-[90%] max-w-[90%] rounded shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <button
                    onClick={() => setSelectedDogImage(null)}
                    className="absolute top-5 right-5 text-white text-3xl font-bold"
                  >
                    &times;
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
