"use client";

import { useState } from "react";
import DemoModal from "./components/DemoModal";

export default function Demo() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <DemoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      
      {/* This component doesn't render anything visible, 
          it just provides the modal functionality */}
    </>
  );
}

export { Demo };
