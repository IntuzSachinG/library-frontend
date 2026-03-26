import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastContainer } from "react-toastify";
import NextTopLoader from "nextjs-toploader";
import { ViewTransitions } from "next-view-transitions";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransitions>
      <html lang="en">
        <body>
          <NextTopLoader
            color="#2299DD"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={false}
            easing="easeinout"
            speed={200}
            shadow="0 0 10px #2299DD,0 0 5px #2299DD"
          />
          <AuthProvider>
            <Navbar />
            {children}
            <ToastContainer position="top-right" autoClose={3000} />
            <Footer />
          </AuthProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
