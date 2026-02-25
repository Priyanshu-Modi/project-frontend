// app/layout.js or app/page.js
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

import "./globals.css";

import { Toaster } from "react-hot-toast";

import Header from "@/components/Header";
import { fetchGlobal } from "@/lib/strapi";
import Footer from "@/components/Footer";

export default async function RootLayout({ children }) {
  const global = await fetchGlobal();
  return (
    <html lang="en">
      <body>
        <Header data={global} />

        {children}
        <Footer />

        {/* Toast container */}
        {/* <Toaster position="bottom-right" toastOptions={{ duration: 3000 }} /> */}
        <Toaster
          toastOptions={{
            success: {
              style: {
                background: "#072033",
                color: "#fff",
              },
            },
            error: {
              style: {
                background: "#b91c1c",
                color: "#fff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
