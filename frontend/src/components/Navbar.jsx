import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <span className="text-lg font-bold text-white">R</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ResumeBuilder</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="#templates" className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Templates
            </a>
            <a href="#examples" className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Examples
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Pricing
            </a>
            <a href="#help" className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Help
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <button className="rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600">
              Sign In
            </button>
            <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="space-y-1 border-t border-gray-200 px-2 pt-2 pb-3">
            <a href="#templates" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
              Templates
            </a>
            <a href="#examples" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
              Examples
            </a>
            <a href="#pricing" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
              Pricing
            </a>
            <a href="#help" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
              Help
            </a>
            <div className="mt-4 space-y-2 border-t border-gray-200 pt-4">
              <button className="block w-full rounded-md bg-gray-100 px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-200">
                Sign In
              </button>
              <button className="block w-full rounded-md bg-blue-600 px-3 py-2 text-base font-medium text-white hover:bg-blue-700">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

