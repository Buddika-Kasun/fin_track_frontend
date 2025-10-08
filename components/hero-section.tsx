"use client"

import { Button } from '@/components/ui/button';
import { useNavigate } from '@/hooks/useNavigate';

const HeroSection = () => {

  const { navigate } = useNavigate();

  return (
    <section className="py-30 px-4 text-center">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Take Control of Your Finances
        </h1>
        <p className="text-md md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto opacity-80">
          Effortlessly track your income and expenses, gain valuable financial
          insights, and achieve your financial goals with our intuitive platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="blue-btn"
            onClick={() => navigate("/signup")}
          >
            Get Started for Free
          </Button>
          <Button size="lg" variant="outline" className="px-8 border-0 cursor-pointer shadow-lg transition-all duration-500 ease-in-out bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;