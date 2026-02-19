// ============================================
// SAT SAHIB INC - FULL NEXT.JS TRUCKING WEBSITE
// ============================================

// 1️⃣ package.json (ROOT FOLDER)

{
  "name": "sat-sahib-inc",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.1.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "framer-motion": "^10.16.4",
    "lucide-react": "^0.303.0"
  }
}


// ============================================
// 2️⃣ app/layout.js
// ============================================

export const metadata = {
  title: "SAT SAHIB INC | Reefer & Dry Van Transportation",
  description:
    "SAT SAHIB INC provides professional reefer and dry van transportation services across North America."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}


// ============================================
// 3️⃣ app/page.js
// ============================================

"use client";

import { motion } from "framer-motion";
import { Truck, Snowflake, MapPin, Phone, Mail } from "lucide-react";

export default function Home() {
  return (
    <div style={{ background: "#0f172a", color: "white" }}>
      {/* HERO SECTION */}
      <section style={{ padding: "100px 20px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
            SAT SAHIB INC
          </h1>
          <p style={{ fontSize: "20px", color: "#cbd5e1" }}>
            Reliable Reefer & Dry Van Transportation Across North America
          </p>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "60px 20px", background: "#1e293b" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "center" }}>

          <div style={cardStyle}>
            <Snowflake size={40} />
            <h3>Reefer Transport</h3>
            <p>Temperature-controlled freight solutions for food and sensitive cargo.</p>
          </div>

          <div style={cardStyle}>
            <Truck size={40} />
            <h3>Dry Van Freight</h3>
            <p>Safe and efficient transportation for general freight across US & Canada.</p>
          </div>

          <div style={cardStyle}>
            <MapPin size={40} />
            <h3>North America Wide</h3>
            <p>Coast-to-coast coverage with professional drivers and modern fleet.</p>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2>Contact Us</h2>
        <p style={{ marginTop: "20px" }}>
          <Phone size={16} /> 403-975-8283
        </p>
        <p>
          <Mail size={16} /> satsahibinc@gmail.com
        </p>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "20px", background: "#020617", textAlign: "center" }}>
        © {new Date().getFullYear()} SAT SAHIB INC. All rights reserved.
      </footer>
    </div>
  );
}


const cardStyle = {
  background: "#334155",
  padding: "30px",
  borderRadius: "12px",
  width: "280px",
  textAlign: "center"
};


// ============================================
// 🚀 HOW TO RUN THIS WEBSITE
// ============================================

// 1. Create a new folder
// 2. Add package.json
// 3. Create folder named "app"
// 4. Inside app add layout.js and page.js
// 5. Run:
//      npm install
//      npm run dev
// 6. Open http://localhost:3000
// 7. Deploy to Vercel

// Your trucking website is now a full Next.js application.
