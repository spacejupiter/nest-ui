"use client";

import { useState } from "react";
import DeploymentStatusBadge from "./ProductHuntBadge";
import SocialProof from "./SocialProof";

type HeroContentProps = {
  onDemoOpen: () => void;
};

export default function HeroContent({ onDemoOpen }: HeroContentProps) {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <DeploymentStatusBadge />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Deploy anywhere,
        </span>
        <br />
        <span className="text-grey-500 dark:text-white text-4xl md:text-4xl">deploy everywhere.</span>
      </h1>
      
      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
        Cloud-agnostic CI/CD platform that deploys your apps with one click. 
        AWS, GCP, Azure, DigitalOcean - your choice, our automation.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <button className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
          Get Started →
        </button>
        <button 
          onClick={onDemoOpen}
          className="px-8 py-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          See Demo
        </button>
      </div>
      
      <SocialProof />
      
    </div>
  );
}
