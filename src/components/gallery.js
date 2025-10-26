'use client';

import { useState, useEffect } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const DogGalleryPage = () => {
  const [featuredDogs, setFeaturedDogs] = useState([]);
  const [galleryDogs, setGalleryDogs] = useState([]);
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0);

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(null);

  // Fetch Featured Dogs 
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dogs/featured/')
      .then(res => res.json())
      .then(data => setFeaturedDogs(data))
      .catch(err => console.error(err));
  }, []);

  // Fetch Gallery Dogs 
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dogs/gallery/')
      .then(res => res.json())
      .then(data => setGalleryDogs(data))
      .catch(err => console.error(err));
  }, []);

  //  slider 
  const prevFeatured = () =>
    setCurrentFeaturedIndex(
      currentFeaturedIndex === 0 ? featuredDogs.length - 1 : currentFeaturedIndex - 1
    );
  const nextFeatured = () =>
    setCurrentFeaturedIndex(
      currentFeaturedIndex === featuredDogs.length - 1 ? 0 : currentFeaturedIndex + 1
    );

  // Gallery  
  const prevGallery = () => {
    if (selectedGalleryIndex === null) return;
    const newIndex =
      selectedGalleryIndex === 0 ? galleryDogs.length - 1 : selectedGalleryIndex - 1;
    setSelectedGalleryIndex(newIndex);
    setSelectedImage(galleryDogs[newIndex].image);
  };

  const nextGallery = () => {
    if (selectedGalleryIndex === null) return;
    const newIndex =
      selectedGalleryIndex === galleryDogs.length - 1 ? 0 : selectedGalleryIndex + 1;
    setSelectedGalleryIndex(newIndex);
    setSelectedImage(galleryDogs[newIndex].image);
  };

  const openGalleryLightbox = (img, index) => {
    setSelectedImage(img);
    setSelectedGalleryIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setSelectedGalleryIndex(null);
  };

  if (!featuredDogs.length || !galleryDogs.length)
    return <p className="text-center mt-10">Loading images...</p>;

  const currentFeaturedDog = featuredDogs[currentFeaturedIndex];

  return (
    <div className="w-full">

      {/* Featured Slider */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-gradient-to-br from-[#f5f5f5] to-[#e0e0ff] p-4 md:p-6 rounded-lg shadow-md">
        <div className="w-full md:w-3/5 relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden rounded-lg">
          {currentFeaturedDog && (
            <img
              src={currentFeaturedDog.image}
              alt={`Dog ${currentFeaturedDog.id}`}
              className="w-full h-full object-cover cursor-pointer transition duration-500"
              onClick={() => openGalleryLightbox(currentFeaturedDog.image, currentFeaturedIndex)}
            />
          )}
          <button
            onClick={prevFeatured}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-[#BA55D3] hover:text-white transition"
          >
            <FaArrowLeft size={20} />
          </button>
          <button
            onClick={nextFeatured}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-[#BA55D3] hover:text-white transition"
          >
            <FaArrowRight size={20} />
          </button>
        </div>

        {/* Info */}
        <div className="w-full md:w-2/5 flex flex-col justify-center p-6">
          <h2 className="text-4xl font-bold mb-4 text-[#1e3a8a] text-center md:text-left">
            Meet Our Dogs
          </h2>
          <p className="text-lg text-gray-700 text-center md:text-left">
            Browse through adorable dogs ready for adoption or sharing stories. Find your new furry friend today!
          </p>
        </div>
      </div>

      {/* Gallery */}
      <h2 className="text-center text-3xl font-serif mb-6 text-[#1e3a8a]">
        Our Lovely Dogs
      </h2>

      <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
        {galleryDogs.map((dog, idx) => (
          <img
            key={idx}
            src={dog.image}
            alt={`Dog ${dog.id}`}
            className="w-full rounded-lg shadow-md cursor-pointer hover:scale-[1.03] transition-transform duration-300"
            onClick={() => openGalleryLightbox(dog.image, idx)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
          onClick={closeLightbox}
        >
          <button
            onClick={(e) => { e.stopPropagation(); prevGallery(); }}
            className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-[#BA55D3] hover:text-white transition"
          >
            <FaArrowLeft size={24} />
          </button>
          <img
            src={selectedImage}
            alt="Selected Dog"
            className="max-h-[90%] max-w-[90%] rounded shadow-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); nextGallery(); }}
            className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-[#BA55D3] hover:text-white transition"
          >
            <FaArrowRight size={24} />
          </button>

          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white text-3xl font-bold"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
};

export default DogGalleryPage;
