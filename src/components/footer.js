'use client';

import { FaFacebook, FaInstagram, FaTwitter, FaPaw } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-[#F4F0FA] text-gray-800 py-10 mt-10 border-t-4 border-purple-600">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Logo +  Description */}
                <div>
                    <div className="flex items-center gap-2 text-2xl font-bold">
                        <FaPaw className="text-purple-600" />
                        <span>PawConnect</span>
                    </div>
                    <p className="mt-3 text-sm text-gray-600">
                        Connecting loving families with dogs in need.
                        Adopt, report lost & found, and give every dog a chance for a home.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-purple-700">Quick Links</h3>
                    <ul className="space-y-2 text-gray-700">
                        <li><a href="/" className="hover:text-purple-600 transition">Home</a></li>
                        <li><a href="/gallery" className="hover:text-purple-600 transition">Gallery</a></li>
                        <li><a href="/lostfound" className="hover:text-purple-600 transition">Lost & Found</a></li>
                        <li><a href="/about" className="hover:text-purple-600 transition">About Us</a></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-purple-700">Support</h3>
                    <ul className="space-y-2 text-gray-700">
                        <li><a href="/contact" className="hover:text-purple-600 transition">Contact</a></li>
                        <li><a href="/faq" className="hover:text-purple-600 transition">FAQs</a></li>
                        <li><a href="/privacy" className="hover:text-purple-600 transition">Privacy Policy</a></li>
                        <li><a href="/terms" className="hover:text-purple-600 transition">Terms of Service</a></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-purple-700">Follow Us</h3>
                    <div className="flex gap-4 text-gray-700">
                        <a href="#" className="hover:text-purple-600 transition"><FaFacebook size={22} /></a>
                        <a href="#" className="hover:text-purple-600 transition"><FaInstagram size={22} /></a>
                        <a href="#" className="hover:text-purple-600 transition"><FaTwitter size={22} /></a>
                    </div>
                    <p className="mt-4 text-sm text-gray-500">
                        © {new Date().getFullYear()} PawConnect. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
