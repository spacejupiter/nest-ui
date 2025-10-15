// Subcomponents
import Logo from "@/app/components/homepage/header/components/Logo";
import Nav from "@/app/components/homepage/header/components/Nav";
import AuthActions from "@/app/components/homepage/header/components/AuthActions";
import ThemeToggle from "@/app/components/homepage/header/components/ThemeToggle";

export const Header = () => {
  return (
    <header className="w-full sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logo />
        <Nav />
        <div className="flex items-center gap-6">
          <AuthActions />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};