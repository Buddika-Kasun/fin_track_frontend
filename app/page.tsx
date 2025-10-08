"use client";

import { useEffect, useState } from "react";

import ChartsSection from "@/components/charts-section";
import DashboardPreview from "@/components/dashboard-preview";
import HeroSection from "@/components/hero-section";
import TestimonialsSection from "@/components/testimonials-section";
import TransactionsTable from "@/components/transactions-table";
import Footer from "@/components/footer";
import Header from "@/components/initial-header";
import { useNavigate } from "@/hooks/useNavigate";
import Loader from "@/components/loader";

const WelcomePage = () => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true); // <-- gate to block initial render
  const { navigate } = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      navigate("/dashboard"); // redirect immediately
    } else {
      setIsCheckingAuth(false); // no token → show welcome page
    }
  }, [navigate]);

  if (isCheckingAuth) {
    // Prevent Welcome page flash
    return (
      // <div className="flex h-screen items-center justify-center">
        <Loader />
      //  {/* <p className="text-gray-500 text-lg animate-pulse">Loading...</p> */}
      // </div>
    );
  }

  // Only render welcome if user not logged in
  return (
    <div className="min-h-screen flex flex-col">
        <Header />
            <main className="flex-grow">
              <HeroSection />
              <DashboardPreview />
              <ChartsSection />
              <TransactionsTable />
              <TestimonialsSection />
            </main>
        <Footer />
    </div>
  );
};

export default WelcomePage;
