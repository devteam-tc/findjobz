"use client";

import React, { useState } from 'react';
import { FiSettings, FiHelpCircle, FiLogOut } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { candidateLogout } from '@/api/auth';

const ProfileDropdown = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  if (!isOpen) return null;

  const handleViewProfile = () => {
    router.push('/candidate/profile');
    onClose();
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;
    
    console.log('ProfileDropdown: Starting logout process');
    setIsLoggingOut(true);
    try {
      const accessToken = localStorage.getItem('access_token');
      console.log('ProfileDropdown: Access token found:', !!accessToken);
      
      if (accessToken) {
        console.log('ProfileDropdown: Calling logout API');
        const result = await candidateLogout(accessToken);
        console.log('ProfileDropdown: Logout API response:', result);
      }
      
      // Clear any remaining tokens
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      console.log('ProfileDropdown: Tokens cleared, redirecting to login');
      
      // Redirect to login page
      router.push('/login');
      onClose();
    } catch (error) {
      console.error('ProfileDropdown: Logout failed:', error);
      // Even if API call fails, clear local tokens and redirect
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      router.push('/login');
      onClose();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 w-48">
      {/* Navigation Items */}
      <div className="py-1">
        <button 
          onClick={handleViewProfile}
          className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors text-left"
        >
          <FiSettings className="w-4 h-4 text-gray-600" />
          <span className="text-gray-700 text-sm">View & Update Profile</span>
        </button>
         <button 
          onClick={() => { router.push('/candidate/settings'); onClose(); }}
          className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors text-left"
        >
          <FiSettings className="w-4 h-4 text-gray-600" />
          <span className="text-gray-700 text-sm">Settings</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors text-left">
          <FiHelpCircle className="w-4 h-4 text-gray-600" />
          <span className="text-gray-700 text-sm">FAQs</span>
        </button>
        
        <button 
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors text-left text-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FiLogOut className="w-4 h-4" />
          <span className="text-sm">{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileDropdown;
