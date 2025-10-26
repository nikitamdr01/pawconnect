'use client';

import { FaHeart, FaPaw } from 'react-icons/fa'; 
import Image from 'next/image';

const LandingHero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <Image
        src="/image/dog.jpg"
        alt="Foster Dog"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/30 z-10" />

      <div className="absolute inset-0 z-20 flex items-center px-6 md:px-16">
        <div className="max-w-xl">
          <h2
            className="text-xl md:text-3xl font-semibold mb-2"
            style={{ fontFamily: "'Dancing Script', cursive", color: '#ffffff' }}
          >
            EVERY PAW MATTERS.
          </h2>
          <h1
            className="text-4xl md:text-6xl font-extrabold drop-shadow-lg mb-6"
            style={{ fontFamily: "'Dancing Script', cursive", color: '#9F7BB5' }}
          >
            Open your heart and home to a foster dog.
          </h1>
          <button className="flex items-center space-x-2 bg-[#BA55D3] hover:bg-[#EADCF5] hover:text-[#4B305F] px-6 py-3 rounded-full text-sm md:text-base font-semibold shadow-lg text-white transition">
            <span>GET INVOLVED</span>
            <FaPaw />
          </button>
        </div>
      </div>
    </section>
  );
};

export default LandingHero;
