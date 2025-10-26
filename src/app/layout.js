import './globals.css';
import Header from '@/components/header';
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen relative">
        {/* Load Google Maps API */}
        <Script
          src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"
          strategy="beforeInteractive" // ensures window.google is available before your components run
        />

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
