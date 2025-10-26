"use client";

import { useEffect, useState } from "react";

export default function AdoptionPage() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestedDogs, setRequestedDogs] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Get token from localStorage (only on client)
    const accessToken = localStorage.getItem("access");
    setToken(accessToken);

    const fetchDogs = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/dogs/adoption/");
        if (!res.ok) throw new Error("Failed to fetch adoption dogs");
        const data = await res.json();
        setDogs(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setFetchError(
          "Failed to load dogs. Make sure your Django server is running and the URL is correct."
        );
        setLoading(false);
      }
    };

    const fetchRequests = async () => {
      if (!accessToken) return;

      try {
        const res = await fetch("http://127.0.0.1:8000/api/adoption-requests/", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (!res.ok) return;
        const data = await res.json();
        const requestedIds = data.map((req) => req.dog.id);
        setRequestedDogs(requestedIds);
      } catch (err) {
        console.error("Error fetching adoption requests:", err);
      }
    };

    fetchDogs();
    fetchRequests();
  }, []);

  const handleAdopt = async (dogId) => {
    if (!token) {
      alert("Please log in first!");
      return;
    }

    const alreadyRequested = requestedDogs.includes(dogId);
    if (alreadyRequested) return;

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/dogs/${dogId}/request-adoption/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.ok) {
        alert("Adoption request sent successfully! 🐶");
        setRequestedDogs((prev) => [...prev, dogId]);
      } else {
        const error = await res.json();
        alert(error.message || "Failed to send request. Please try again.");
      }
    } catch (err) {
      console.error("Request error:", err);
      alert(
        "Something went wrong. Make sure your Django server is running and CORS is configured."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96 text-purple-300">
        Loading dogs available for adoption...
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="flex justify-center items-center h-96 text-red-400">
        {fetchError}
      </div>
    );
  }

  return (
    <div className="px-6 py-10 bg-gradient-to-b from-purple-50 to-white min-h-screen">
      <h1 className="text-4xl font-bold text-center text-[#4B305F] mb-10">
        Dogs Available for Adoption
      </h1>

      {dogs.length === 0 ? (
        <p className="text-center text-purple-200 text-lg">
          No dogs are currently available for adoption.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dogs.map((dog) => {
            const alreadyRequested = requestedDogs.includes(dog.id);

            return (
              <div
                key={dog.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-purple-100"
              >
                <img
                  src={dog.image}
                  alt={dog.name || "Adoption Dog"}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-[#BA55D3] mb-1">
                    {dog.name || "Unnamed Dog"}
                  </h2>
                  <p className="text-sm mb-1">Breed: {dog.breed || "Unknown"}</p>
                  <p className="text-sm mb-1">
                    Age: {dog.age ? `${dog.age} years old` : "Unknown"}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {dog.vaccinated && (
                      <span className="bg-purple-100 text-[#BA55D3] text-xs px-2 py-1 rounded-full">
                        Vaccinated 💉
                      </span>
                    )}
                    {dog.spayed && (
                      <span className="bg-purple-100 text-[#BA55D3] text-xs px-2 py-1 rounded-full">
                        Spayed
                      </span>
                    )}
                    {dog.neutered && (
                      <span className="bg-purple-100 text-[#BA55D3] text-xs px-2 py-1 rounded-full">
                        Neutered
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAdopt(dog.id)}
                    disabled={alreadyRequested}
                    className={`mt-4 w-full text-sm py-2 rounded-full transition-all duration-200 ${
                      alreadyRequested
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : "bg-[#BA55D3] hover:bg-[#EADCF5] hover:text-[#4B305F] text-white"
                    }`}
                  >
                    {alreadyRequested ? "Requested" : "Request Adoption"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
