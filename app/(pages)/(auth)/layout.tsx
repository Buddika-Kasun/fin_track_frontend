import Footer from "@/components/footer"
import Header from "@/components/initial-header"

import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
        <Header />
            <main className="flex-grow">
            {children}
            </main>
        <Footer />
    </div>
  )
}

export default layout