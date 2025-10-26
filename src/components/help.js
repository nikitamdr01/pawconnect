'use client';

import Link from 'next/link';
import { FaDonate, FaHandsHelping, FaPaw, FaExclamationTriangle } from 'react-icons/fa';

const HowYouCanHelp = () => {
  const helpOptions = [
    {
      icon: <FaDonate size={40} className="text-[#BA55D3]" />,
      title: 'Donate',
      description: 'Support our mission by donating funds. Your contribution helps provide food, shelter, and medical care.',
      link: '/donate',
    },
    {
      icon: <FaHandsHelping size={40} className="text-[#1e3a8a]" />,
      title: 'Volunteer',
      description: 'Join our team of volunteers to help at shelters, events, and adoption drives. Make a real difference!',
      link: '/volunteer',
    },
    {
      icon: <FaPaw size={40} className="text-[#f59e0b]" />,
      title: 'Adopt',
      description: 'Give a loving home to a dog in need. Browse available dogs and start the adoption process today.',
      link: '/adopt',
    },
    {
      icon: <FaExclamationTriangle size={40} className="text-[#ef4444]" />,
      title: 'Lost & Found',
      description: 'Help reunite lost dogs with their families by reporting sightings or submitting lost/found reports.',
      link: '/lostdog',
    },
  ];

  return (
    <div className="flex-1 p-8 bg-gray-50">
      {/* Header */}
      <h1 className="text-4xl font-bold text-[#1e3a8a] mb-6 text-center">How You Can Help</h1>
      <p className="text-center text-lg text-gray-700 mb-12">
        There are many ways you can make a difference in the lives of dogs. Explore the options below to get involved.
      </p>

      {/* Help Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {helpOptions.map((option, idx) => (
          <Link href={option.link} key={idx}>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:scale-105 transform transition duration-300 cursor-pointer">
              <div className="mb-4 flex justify-center">{option.icon}</div>
              <h2 className="text-xl font-bold mb-2 text-[#1e3a8a]">{option.title}</h2>
              <p className="text-gray-600">{option.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Impact Stats */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-bold text-center text-[#1e3a8a] mb-12">Our Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="bg-purple-100 p-8 rounded-xl shadow">
            <h3 className="text-4xl font-bold text-[#1e3a8a]">200+</h3>
            <p className="text-gray-600 mt-2">Dogs Rescued</p>
          </div>
          <div className="bg-yellow-100 p-8 rounded-xl shadow">
            <h3 className="text-4xl font-bold text-[#1e3a8a]">150+</h3>
            <p className="text-gray-600 mt-2">Successful Adoptions</p>
          </div>
          <div className="bg-pink-100 p-8 rounded-xl shadow">
            <h3 className="text-4xl font-bold text-[#1e3a8a]">80+</h3>
            <p className="text-gray-600 mt-2">Active Volunteers</p>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="max-w-6xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-center text-[#1e3a8a] mb-12">Success Stories</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <img
              src="/image/story1.jpg"
              className="rounded-lg mb-4 w-full h-52 object-cover"
              alt="Bella"
            />
            <h3 className="font-bold text-xl mb-2 text-[#BA55D3]">Pucu’s New Home</h3>
            <p className="text-gray-600">
              Pucu was rescued from the streets and now lives happily with her
              new family. She enjoys playing fetch and endless cuddles.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <img
              src="/image/story2.jpg"
              className="rounded-lg mb-4 w-full h-52 object-cover"
              alt="Max"
            />
            <h3 className="font-bold text-xl mb-2 text-[#BA55D3]">Chulbul Reunited</h3>
            <p className="text-gray-600">
              Thanks to our Lost & Found program, Chulbul was reunited with his owner
              after being missing for 2 weeks. A true happy ending!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowYouCanHelp;
