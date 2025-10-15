import Link from "next/link";

export const AuthActions = () => (
  <Link href="/auth/login" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 text-sm font-medium transition-colors">
    Login / Sign Up
  </Link>
);

export default AuthActions;

