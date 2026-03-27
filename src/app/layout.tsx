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
        <body className="bg-gray-50 text-gray-800 scroll-smooth">
          <NextTopLoader color="#6366f1" height={3} showSpinner={false} />

          <AuthProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />

              <main className="grow px-4 md:px-8 py-6">{children}</main>

              <Footer />
            </div>

            <ToastContainer position="top-right" autoClose={3000} />
          </AuthProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
