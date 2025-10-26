'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Vision = () => {
  return (
    <div className="font-serif text-[#4B305F]">

      {/*  PawConnect Section */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">
            Who is <span className="text-[#BA55D3]">PawConnect</span>?
          </h2>

          <p className="text-lg leading-relaxed text-justify md:text-center">
            <span className="text-[#BA55D3] font-semibold">PawConnect</span> is a community-driven platform dedicated 
            to rescuing lost dogs, reuniting them with families, and helping homeless dogs find loving homes. 
            We provide adoption support, foster connections, and run awareness programs to promote responsible 
            pet ownership. Our team of volunteers and animal lovers works tirelessly to give every dog a chance 
            at a better life.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-8">
            <Link 
              href="/adopt" 
              className="bg-[#FF8C42] text-white font-bold px-8 py-4 text-lg rounded-lg shadow-lg hover:scale-105 transition"
            >
              ADOPT.
            </Link>
            <Link 
              href="/donate" 
              className="bg-[#4B305F] text-white font-bold px-8 py-4 text-lg rounded-lg shadow-lg hover:scale-105 transition"
            >
              DONATE.
            </Link>
            <Link 
              href="/volunteer" 
              className="bg-[#0097A7] text-white font-bold px-8 py-4 text-lg rounded-lg shadow-lg hover:scale-105 transition"
            >
              VOLUNTEER.
            </Link>
          </div>
        </div>
      </section>

      {/* Vision & History */}
      <div className="bg-[#F4F0FA] py-16">
        <div className="max-w-6xl mx-auto px-6 space-y-24">

          {/* Vision */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2 w-full flex justify-center">
              <div className="border-[6px] border-[#C8A2C8] rounded-2xl shadow-xl p-2 w-[80%]">
                <Image
                  src="/image/team.jpg"
                  alt="A smiling volunteer beside a dog rescue poster"
                  width={400}
                  height={270}
                  className="rounded-xl object-cover"
                  priority
                />
              </div>
            </div>

            <div className="md:w-1/2 w-full">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-wide text-center md:text-left">
                OUR VISION AS A TEAM
              </h2>
              <p className="text-lg leading-relaxed text-justify">
                At <span className="text-[#BA55D3] font-semibold">PawConnect</span>, our vision is to become a catalyst for positive change—promoting animal
                welfare and reducing the overpopulation of stray animals. We aim to foster a unified
                community that gives a voice to the voiceless and creates lasting impact through
                compassion and action.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-justify">
                Established in 2024, our small but dedicated team handles everything from rescue
                coordination to community outreach. Each member plays a hands-on role in fulfilling our
                mission across various areas of need.
              </p>
            </div>
          </div>

          {/* History */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10">
            <div className="md:w-1/2 w-full flex justify-center">
              <div className="border-[6px] border-[#C8A2C8] rounded-2xl shadow-xl p-2 w-[80%]">
                <Image
                  src="/image/cute_dog.jpg"
                  alt="Dog rescued by PawConnect"
                  width={400}
                  height={270}
                  className="rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="md:w-1/2 w-full">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-wide text-center md:text-left">
                OUR HISTORY
              </h2>
              <p className="text-lg leading-relaxed text-justify">
                <span className="text-[#BA55D3] font-semibold">PawConnect</span> began as a grassroots initiative to rescue lost dogs and
                connect them with loving homes. Through volunteer-driven efforts, we've provided spay/neuter
                programs, vaccinations, medical care, and adoption services across local communities.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-justify">
                Our mission continues to grow through partnerships, outreach events, and technology. By combining
                compassion with strategic action, we work toward a future where no dog is left behind.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Vision;
