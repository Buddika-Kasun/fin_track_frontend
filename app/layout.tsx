import type { Metadata } from "next";
import "./globals.css";
import { Inter } from 'next/font/google';
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "react-hot-toast";
import Header from "@/components/initial-header";
import Footer from "@/components/footer";
import { LoadingProvider } from "@/context/loadingContext";
import { PageTransitionWrapper } from "@/components/pageLoader";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FinTrack - Take Control of Your Finances',
  description: 'Effortlessly track your income and expenses, gain valuable financial insights, and achieve your financial goals with our intuitive platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LoadingProvider>
            <PageTransitionWrapper>{children}</PageTransitionWrapper>
          </LoadingProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: { background: "#333", color: "#fff" },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}