'use client'
import { useState } from 'react';
import Link from 'next/link';
import Button from '../UI/Button';
import Modal from '../UI/Modal';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSignOutModalOpen, setIsSignOutModalOpen] = useState(false);
  const { user, logout, isLoading } = useAuth();

  const handleSignOut = (): void => {
    setIsSignOutModalOpen(false);
    logout();
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-3">

        {/* Logo/App Name */}
        <Link href="/" className="text-2xl font-extrabold text-[#4CAF50]">
          FastBuka
        </Link>

        {/* Loading state */}
        {isLoading ? (
          <div className="flex items-center space-x-2 p-2">
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
            <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
          </div>
        ) : user ? (
          // Authenticated user dropdown
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 p-2 rounded-full bg-[#f9f9f9] hover:bg-gray-100 transition"
            >
              <div className="w-8 h-8 rounded-full bg-[#4CAF50] flex items-center justify-center text-white text-sm font-bold">
                {user.email.charAt(0).toUpperCase()}
              </div>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 py-1 border border-gray-100">
                <div className="px-4 py-2 text-sm text-gray-500 border-b">
                  <span className="font-medium">{user.email}</span>
                  <div className="text-xs capitalize">{user.role.toLowerCase()}</div>
                </div>

                <button
                  onClick={() => { setIsSignOutModalOpen(true); setIsDropdownOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          // Not authenticated → show Sign Up button
          <Link href="/signup">
            <Button variant="primary">Sign Up</Button>
          </Link>
        )}
      </div>

      {/* Sign Out Confirmation Modal */}
      <Modal
        isOpen={isSignOutModalOpen}
        onClose={() => setIsSignOutModalOpen(false)}
        title="Confirm Sign Out"
      >
        <p className="text-gray-600">Are you sure you want to sign out from FastBuka?</p>
        <div className="mt-6 flex justify-end space-x-3">
          <Button variant="secondary" onClick={() => setIsSignOutModalOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleSignOut}>Sign Out</Button>
        </div>
      </Modal>
    </header>
  );
}
