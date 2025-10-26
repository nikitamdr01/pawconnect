'use client';
import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import dynamic from 'next/dynamic';

const MapPicker = dynamic(() => import('./mapPicker'), { ssr: false });

const LostDogForm = ({ onClose, onAddDog }) => {
  const [useMap, setUseMap] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [newDog, setNewDog] = useState({
    name: '',
    breed: '',
    age: '',
    description: '',
    last_seen: '',
    image: null,
    lat: 27.7172,
    lng: 85.324,
    prize_amount: '', // 🏆 Reward amount
  });

  useEffect(() => {
    const token = localStorage.getItem('access');
    setIsLoggedIn(!!token);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setNewDog({ ...newDog, image: files[0] });
    } else {
      setNewDog({ ...newDog, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', newDog.name);
      formData.append('breed', newDog.breed);
      formData.append('age', newDog.age);
      formData.append('description', newDog.description);
      formData.append('last_seen', newDog.last_seen);
      formData.append('lat', newDog.lat);
      formData.append('lng', newDog.lng);

      if (newDog.image) formData.append('image', newDog.image);

      // Only append prize_amount if it is a valid number
      if (newDog.prize_amount && !isNaN(newDog.prize_amount)) {
        formData.append('prize_amount', parseInt(newDog.prize_amount, 10));
      }

      const token = localStorage.getItem('access');

      const res = await fetch('http://127.0.0.1:8000/lostdogs/api/lostdogs/', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error('Server Error:', errorData);
        throw new Error('Failed to add dog');
      }

      const savedDog = await res.json();
      onAddDog(savedDog);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to add dog. Make sure you are logged in and all fields are valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-800"
          onClick={onClose}
        >
          <FaTimes size={20} />
        </button>

        {!isLoggedIn ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-[#6A4B82]">Login Required</h2>
            <p className="mb-4 text-gray-600">
              You must be logged in to report a lost dog.
            </p>
            <a
              href="/login"
              className="bg-[#BA55D3] text-white px-4 py-2 rounded hover:bg-[#6A4B82] transition"
            >
              Go to Login
            </a>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4 text-center text-[#6A4B82]">
              Report Lost Dog
            </h2>

            {!useMap ? (
              <form className="space-y-3" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={newDog.name}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />

                <input
                  type="text"
                  name="breed"
                  placeholder="Breed"
                  value={newDog.breed}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />

                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={newDog.age}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  value={newDog.description}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />

                <div>
                  <label className="block text-sm font-medium mb-1">Last Seen Location</label>
                  <input
                    type="text"
                    name="last_seen"
                    placeholder="Enter last seen location"
                    value={newDog.last_seen}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  />
                  <button
                    type="button"
                    onClick={() => setUseMap(true)}
                    className="mt-2 text-sm text-[#BA55D3] underline"
                  >
                    Or pick location from map
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Dog Image</label>
                  <input
                    type="file"
                    name="image"
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Reward Amount</label>
                  <input
                    type="number"
                    name="prize_amount"
                    placeholder="Enter reward amount"
                    value={newDog.prize_amount}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#BA55D3] text-white p-2 rounded hover:bg-[#6A4B82] transition"
                >
                  {loading ? 'Adding...' : 'Add Dog'}
                </button>
              </form>
            ) : (
              <div>
                <div className="h-80">
                  <MapPicker
                    defaultPosition={[newDog.lat, newDog.lng]}
                    position={[newDog.lat, newDog.lng]}
                    onChange={(pos) =>
                      setNewDog((prev) => ({
                        ...prev,
                        lat: pos[0],
                        lng: pos[1],
                        last_seen: `Lat: ${pos[0].toFixed(4)}, Lng: ${pos[1].toFixed(4)}`,
                      }))
                    }
                  />
                </div>
                <div className="flex justify-between mt-2">
                  <p className="text-sm text-gray-500">Pinpointed: {newDog.last_seen}</p>
                  <button
                    type="button"
                    onClick={() => setUseMap(false)}
                    className="text-sm text-[#BA55D3] underline"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LostDogForm;
