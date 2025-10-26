'use client';

import { useState, useEffect } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';
import LostDogForm from './lostdogForm';

const LostDogPage = ({ isAdmin = false }) => {
  const [dogs, setDogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedDog, setSelectedDog] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('');

  // Fetch all dogs from backend
  useEffect(() => {
    fetch('http://127.0.0.1:8000/lostdogs/api/lostdogs/')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => setDogs(data))
      .catch(err => console.error('Failed to fetch dogs:', err));
  }, []);

  // Add newly reported dog to the state
  const handleAddDog = (dog) => {
    // Ensure all necessary fields exist
    const newDog = {
      ...dog,
      sightings: dog.sightings || 0,
    };
    setDogs([newDog, ...dogs]);
    setShowForm(false);
  };

  // Filtered and sorted dogs
  const filteredDogs = dogs
    .filter(dog => dog.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortOption === 'name') return a.name.localeCompare(b.name);
      if (sortOption === 'age') return (a.age || 0) - (b.age || 0);
      if (sortOption === 'last_seen') return a.last_seen?.localeCompare(b.last_seen) || 0;
      return 0;
    });

  // Increment sighting count
  const reportSighting = (dogId) => {
    const updatedDogs = dogs.map(d => {
      if (d.id === dogId) {
        return { ...d, sightings: (d.sightings || 0) + 1 };
      }
      return d;
    });
    setDogs(updatedDogs);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 relative">
      <h1 className="text-3xl font-bold mb-6 text-[#4B305F] text-center">
        Lost Dog Search
      </h1>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row sm:justify-between mb-6 gap-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-2 border rounded w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="p-2 border rounded w-full sm:w-1/4 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="age">Age</option>
          <option value="last_seen">Last Seen</option>
        </select>
      </div>

      {/* Dog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDogs.length === 0 && (
          <p className="text-center col-span-full text-gray-500 mt-4">No dogs found</p>
        )}
        {filteredDogs.map(dog => (
          <div
            key={dog.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition cursor-pointer"
          >
            <div
              className="h-56 bg-gray-100 flex items-center justify-center text-gray-400"
              onClick={() => setSelectedDog(dog)}
            >
              {dog.image ? (
                <img
                  src={dog.image}
                  alt={dog.name}
                  className="h-full w-full object-cover"
                />
              ) : 'No Image'}
            </div>

            <div className="p-4 text-center flex flex-col gap-2">
              <h3 className="text-lg font-bold text-[#BA55D3]">{dog.name}</h3>

              {dog.sightings > 0 && (
                <p className="text-sm text-gray-600">{dog.sightings} sightings reported</p>
              )}

              {/* Reward */}
              {dog.prize_amount && (
                <p className="text-sm text-green-600 font-semibold">
                  Reward: Rs {dog.prize_amount}
                </p>
              )}

              {/* Report Sighting */}
              <button
                onClick={() => reportSighting(dog.id)}
                className="mt-2 bg-[#BA55D3] text-white p-1 rounded hover:bg-[#6A4B82] transition text-sm relative"
                title="Report a sighting for this dog"
              >
                Report Sighting
              </button>

              {/* Admin Info */}
              {isAdmin && (
                <p className="text-xs text-purple-600 mt-1">
                  Admin: {dog.sightings || 0} reports
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Floating + Button */}
      <button
        onClick={() => setShowForm(true)}
        className="fixed bottom-8 right-8 bg-[#BA55D3] text-white p-4 rounded-full shadow-lg hover:bg-[#6A4B82] animate-bounce transition"
      >
        <FaPlus size={20} />
      </button>

      {/* Lost Dog Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <LostDogForm onClose={() => setShowForm(false)} onAddDog={handleAddDog} />
        </div>
      )}

      {/* Dog Detail Overlay */}
      {selectedDog && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="absolute inset-0 bg-white/30 pointer-events-auto"></div>
          <div className="relative bg-white rounded-xl shadow-xl p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto pointer-events-auto">
            <button
              onClick={() => setSelectedDog(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FaTimes size={24} />
            </button>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/2">
                <img
                  src={selectedDog.image || ''}
                  alt={selectedDog.name}
                  className="w-full h-96 md:h-full object-cover rounded-lg"
                />
              </div>
              <div className="md:w-1/2 flex flex-col gap-3">
                <h2 className="text-4xl font-bold text-[#BA55D3]">{selectedDog.name}</h2>
                <p><strong>Breed:</strong> {selectedDog.breed}</p>
                <p><strong>Age:</strong> {selectedDog.age} years</p>
                <p><strong>Last Seen:</strong> {selectedDog.last_seen}</p>
                <p><strong>Description:</strong> {selectedDog.description}</p>

                {selectedDog.prize_amount && (
                  <p className="text-green-600 font-semibold">
                    Reward: Rs {selectedDog.prize_amount}
                  </p>
                )}

                {selectedDog.lat && selectedDog.lng ? (
                  <div className="mt-4">
                    <iframe
                      title={`map-${selectedDog.id}`}
                      width="100%"
                      height="300"
                      loading="lazy"
                      className="rounded-lg border"
                      src={`https://maps.google.com/maps?q=${parseFloat(selectedDog.lat)},${parseFloat(selectedDog.lng)}&z=15&output=embed`}
                    ></iframe>
                  </div>
                ) : (
                  <p className="mt-4 text-red-500">Location not available for this dog.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LostDogPage;
