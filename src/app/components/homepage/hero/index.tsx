"use client";

import { useState } from "react";
import HeroContent from "./components/HeroContent";
import AppDemoCard from "./components/AppDemoCard";
import DemoModal from "../demo/components/DemoModal";

export default function HeroSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <section className="min-h-screen bg-gradient-to-br from-white to-blue-500 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
        
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <HeroContent onDemoOpen={() => setIsDemoOpen(true)} />
            </div>
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <AppDemoCard />
            </div>
          </div>
        </div>
      </section>
      
      <DemoModal 
        isOpen={isDemoOpen} 
        onClose={() => setIsDemoOpen(false)} 
      />
    </>
  );
}
