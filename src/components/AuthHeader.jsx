import Link from "next/link";

/**
 * Shared minimal header for auth/registration pages.
 * Shows the brand name and a Login + Support action pair.
 */
export default function AuthHeader() {
  return (
    <header className="sticky top-0 z-50 w-full flex justify-between items-center px-5 md:px-10 h-12 bg-surface shadow-sm">
      <Link href="/">
        <span className="text-headline-md font-bold text-primary cursor-pointer">
          ElderCare Connect
        </span>
      </Link>

      <nav className="hidden md:flex gap-6 items-center">
        <a
          href="#"
          className="text-body-md text-primary border-b-2 border-primary py-1 font-bold"
        >
          Registration
        </a>
        <a
          href="#"
          className="text-body-md text-on-surface-variant hover:text-primary-container transition-colors"
        >
          Support
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <Link href="/login">
          <button className="text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            Login
          </button>
        </Link>
        <button className="bg-primary text-on-primary px-6 py-2 rounded-full text-label-md font-semibold hover:bg-primary-container transition-all active:scale-95 cursor-pointer">
          Support
        </button>
      </div>
    </header>
  );
}
