import ChartsSection from "@/components/charts-section";
import DashboardPreview from "@/components/dashboard-preview";
import Footer from "@/components/footer";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import TestimonialsSection from "@/components/testimonials-section";
import TransactionsTable from "@/components/transactions-table";

const WelcomePage = () => {
  return (
    <>
      <HeroSection />
      <DashboardPreview />
      <ChartsSection />
      <TransactionsTable />
      <TestimonialsSection />
    </>
  );
}

export default WelcomePage;
