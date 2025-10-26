"use client";
import Image from "next/image";

export default function AboutSection() {
  const sections = [
    {
      title: "PAWCONNECT AT A GLANCE",
      description:
        "PawConnect is your digital companion for lost, found, and adoptable dogs in your community. We bridge the gap between dogs and people.",
      link: "#",
    },
    {
      title: "POST A DOG",
      description:
        "Have you found or lost a dog? Want to help one get adopted? Easily post listings and reach hundreds of dog lovers near you.",
      link: "#",
    },
    {
      title: "DOG SAFETY TIPS",
      description:
        "Stay informed with essential tips on keeping your dogs safe, healthy, and happy at home or in public spaces.",
      link: "#",
    },
    {
      title: "COMMUNITY STORIES",
      description:
        "Read heartwarming reunions and adoptions shared by our PawConnect users. Real stories. Real impact.",
      link: "#",
    },
  ];

  return (
    <>
      <section className="relative h-[400px] md:h-[500px] w-full">
        <Image
          src="/image/about.jpg"
          alt="dog"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 z-10" />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-[#BA55D3] drop-shadow-lg">
            ABOUT
          </h2>
          <h3 className="text-2xl md:text-4xl font-extrabold text-white mt-2 drop-shadow-lg">
            PAWCONNECT
          </h3>
        </div>
      </section>

      <section className="bg-white text-center py-10 px-6">
        <p className="text-xl md:text-2xl font-medium text-[#4B305F]">
          Reuniting lost dogs, sharing found ones, and helping them find loving homes.
        </p>
      </section>

      <section className="bg-[#F4F0FA] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((item, index) => (
            <div
              key={index}
              className="border border-white bg-white text-center p-6 shadow-md rounded-lg"
            >
              <h3 className="text-[#4B305F] text-xl md:text-2xl font-bold mb-4">
                {item.title}
              </h3>
              <p className="text-gray-700 mb-6">{item.description}</p>
              <a
                href={item.link}
                className="inline-block bg-[#BA55D3] hover:bg-[#4B305F] text-white font-bold py-2 px-5 rounded transition"
              >
                LEARN MORE
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
