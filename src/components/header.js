"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FaUserCircle, FaDog, FaSearch, FaCheckCircle, FaPaw } from "react-icons/fa";

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [lostFoundOpen, setLostFoundOpen] = useState(false);
  const [adoptionOpen, setAdoptionOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Fetch user info on mount
  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("access");
    if (token) {
      fetch("http://localhost:8000/users/current-user/", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setUser(data))
        .catch(() => setUser(null))
        .finally(() => setLoadingUser(false));
    } else {
      setLoadingUser(false);
    }
  }, []);

  const handleProfileClick = () => {
    if (!user) router.push("/login");
    else if (user.role === "admin") router.push("/admin-dashboard");
    else router.push("/profile");
  };

  const handleLogout = () => {
    ["userName", "access", "refresh"].forEach((key) => localStorage.removeItem(key));
    localStorage.setItem("isLoggedIn", "false");
    setUser(null);
    router.push("/");
  };

if (!mounted || loadingUser) return null;

  const navItemClasses =
    "px-3 py-1 rounded flex items-center space-x-1 cursor-pointer transition duration-200 hover:bg-[#EADCF5]";

  const isActive = (path) => pathname === path;
  const isLostFoundActive = pathname.startsWith("/lostdog") || pathname.startsWith("/founddog");
  const isAdoptionActive = pathname.startsWith("/adoption");

  return (
    <>
      {/* Upper Header */}
      <header className="w-full bg-[#F4F0FA] shadow-md py-4 border-b" style={{ borderColor: "#BA55D3" }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer select-none">
            <FaPaw size={28} color="#BA55D3" />
            <h1 className="text-3xl font-extrabold font-serif tracking-wide" style={{ color: "#4B305F" }}>
              PawConnect
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-grow max-w-xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search dog by name or breed ..."
                className="w-full rounded-full border border-[#EADCF5] py-3 px-5 pr-14 text-[#4B305F] text-sm placeholder-[#9370DB] focus:outline-none focus:ring-2 focus:ring-[#BA55D3] transition"
              />
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#BA55D3] hover:bg-[#EADCF5] hover:text-[#4B305F] text-white rounded-full p-2 transition"
                aria-label="Search"
              >
                <FaSearch size={16} />
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-6 text-[#C8A2C8]">
            <button className="text-[#BA55D3] font-semibold rounded-full px-4 py-1 bg-[#FADADD] hover:bg-[#EADCF5] transition">
              Donate Now
            </button>

            <div
              className="flex items-center space-x-2 cursor-pointer hover:text-[#BA55D3] transition"
              onClick={handleProfileClick}
            >
              <FaUserCircle size={28} />
              {!loadingUser && user && (
                <span className="text-[#4B305F] font-medium hidden sm:inline">
                  Hi, {user.username}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Lower Header */}
      <nav className="sticky top-0 z-50 bg-[#FAF9FC] text-[#4B305F] shadow-md w-full border-b border-[#EADCF5]">
        <ul className="flex justify-center space-x-6 px-6 py-3 font-semibold relative">
          <li>
            <Link
              href="/"
              className={`${navItemClasses} ${isActive("/") ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
            >
              HOME 🐾
            </Link>
          </li>

          {/* LOST AND FOUND */}
          <li>
            <button
              className={`${navItemClasses} relative ${lostFoundOpen || isLostFoundActive ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
              onClick={() => {
                setLostFoundOpen(!lostFoundOpen);
                if (!lostFoundOpen) setAdoptionOpen(false);
              }}
            >
              LOST AND FOUND
              <svg
                className={`w-4 h-4 ml-1 transform transition-transform duration-200 ${lostFoundOpen ? "rotate-180 text-white" : "text-[#4B305F]"}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </li>

          <li>
            <Link
              href="/gallery"
              className={`${navItemClasses} ${isActive("/gallery") ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
            >
              GALLERY
            </Link>
          </li>

          <li>
            <Link
              href="/help"
              className={`${navItemClasses} ${isActive("/help") ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
            >
              HOW YOU CAN HELP?
            </Link>
          </li>

          {/* READY FOR ADOPTION */}
          <li>
            <button
              className={`${navItemClasses} relative ${adoptionOpen || isAdoptionActive ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
              onClick={() => {
                setAdoptionOpen(!adoptionOpen);
                if (!adoptionOpen) setLostFoundOpen(false);
              }}
            >
              READY FOR ADOPTION
              <svg
                className={`w-4 h-4 ml-1 transform transition-transform duration-200 ${adoptionOpen ? "rotate-180 text-white" : "text-[#4B305F]"}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </li>

          <li>
            <Link
              href="/about"
              className={`${navItemClasses} ${isActive("/about") ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
            >
              ABOUT
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className={`${navItemClasses} ${isActive("/contact") ? "bg-[#BA55D3] text-white" : "text-[#4B305F]"}`}
            >
              CONTACT US
            </Link>
          </li>
        </ul>
      </nav>

      {/* LOST AND FOUND DROPDOWN */}
      {lostFoundOpen && (
        <div
          className="sticky top-[57px] z-40 bg-[#FADADD] border-t border-[#EADCF5] shadow-md py-8 flex justify-center gap-40 font-semibold text-[#4B305F]"
          role="region"
          aria-label="Lost and Found options"
        >
          <div className="flex flex-col items-center space-y-4 transition hover:text-[#BA55D3]">
            <FaDog size={48} className="text-[#C8A2C8]" />
            <h2 className="text-2xl font-semibold text-[#BA55D3]">Lost Dog Search</h2>
            <Link href="/lostdog">
              <button className={`px-8 py-3 rounded-full transition ${isActive("/lostdog") ? "bg-[#4B305F] text-white" : "bg-[#BA55D3] text-white hover:bg-[#EADCF5] hover:text-[#4B305F]"}`}>
                SEARCH LOST DOGS
              </button>
            </Link>
          </div>

          <div className="flex flex-col items-center space-y-4 transition hover:text-[#BA55D3]">
            <FaCheckCircle size={48} className="text-[#C8A2C8]" />
            <h2 className="text-2xl font-semibold text-[#BA55D3]">Found Dog Search</h2>
            <Link href="/founddog">
              <button className={`px-8 py-3 rounded-full transition ${isActive("/founddog") ? "bg-[#4B305F] text-white" : "bg-[#BA55D3] text-white hover:bg-[#EADCF5] hover:text-[#4B305F]"}`}>
                SEARCH FOUND DOGS
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* READY FOR ADOPTION DROPDOWN */}
      {adoptionOpen && (
        <div
          className="sticky top-[57px] z-40 bg-[#FADADD] border-t border-[#EADCF5] shadow-md py-8 flex justify-center gap-40 font-semibold text-[#4B305F]"
          role="region"
          aria-label="Ready for Adoption options"
        >
          <div className="flex flex-col items-center space-y-4 transition hover:text-[#BA55D3]">
            <FaPaw size={48} className="text-[#C8A2C8]" />
            <h2 className="text-2xl font-semibold text-[#BA55D3]">Be a VOLUNTEER</h2>
            <button className="px-8 py-3 bg-[#BA55D3] text-white rounded-full hover:bg-[#EADCF5] hover:text-[#4B305F] transition">
              CONTACT US
            </button>
          </div>

          <div className="flex flex-col items-center space-y-4 transition hover:text-[#BA55D3]">
            <FaPaw size={48} className="text-[#C8A2C8]" />
            <h2 className="text-2xl font-semibold text-[#BA55D3]">Want to ADOPT?</h2>
            <Link href="/adoption">
              <button className={`px-8 py-3 rounded-full transition ${isActive("/adoption") ? "bg-[#4B305F] text-white" : "bg-[#BA55D3] text-white hover:bg-[#EADCF5] hover:text-[#4B305F]"}`}>
                VIEW DOGS
              </button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
