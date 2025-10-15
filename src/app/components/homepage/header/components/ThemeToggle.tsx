"use client";

import { ToggleSvg } from "@/app/components/homepage/header/components/icons/toggleSvg";
import { useTheme } from "@/app/contexts/ThemeContext";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const handleToggle = () => {
    toggleTheme();
  };

  return (
    <button
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="h-9 w-9 rounded-full grid place-items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
    >
      <ToggleSvg />
    </button>
  );
};

export default ThemeToggle;

