import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { HOTEL_INFO } from "@/lib/hotel-data";

export const metadata: Metadata = {
  title: "Hotel Divine View | Paltan Bazar, Guwahati | Official Direct Booking",
  description: "Official website of Hotel Divine View, Paltan Bazar, Guwahati. Located 5 min walk from Guwahati Railway Station. 79 fully AC rooms, dining & instant confirmed booking.",
  keywords: "Hotel Divine View, Hotel in Guwahati, Paltan Bazar Hotel, Hotel near Guwahati Railway Station, Guwahati Hotel Booking, Assam Hotel",
  metadataBase: new URL("https://hoteldivineview.com"),
  openGraph: {
    title: "Hotel Divine View | Central Guwahati Accommodation",
    description: "79 Fully Air-Conditioned Rooms, In-House Restaurant, 5 min walk from Guwahati Railway Station. Book direct for best rates.",
    url: "https://hoteldivineview.com",
    siteName: "Hotel Divine View",
    images: [
      {
        url: "/images/hotel/Outdoor1-polished.png",
        width: 1200,
        height: 800,
        alt: "Hotel Divine View Guwahati",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org Hotel Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_INFO.name,
    description: HOTEL_INFO.tagline,
    image: "https://hoteldivineview.com/images/hotel/Outdoor1-polished.png",
    telephone: HOTEL_INFO.phonePrimary,
    email: HOTEL_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Md. Shah Road, Paltan Bazar",
      addressLocality: "Guwahati",
      addressRegion: "Assam",
      postalCode: "781008",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: HOTEL_INFO.coordinates.lat,
      longitude: HOTEL_INFO.coordinates.lng,
    },
    priceRange: "₹2000 - ₹3000",
    checkinTime: "12:00",
    checkoutTime: "12:00",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Room Service", value: true },
      { "@type": "LocationFeatureSpecification", name: "24/7 Front Desk", value: true },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-ivory text-ink selection:bg-oxblood selection:text-white">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
          <MobileActionBar />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
