"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { FiBell, FiGrid, FiSearch, FiBriefcase, FiFile, FiUsers, FiChevronDown } from 'react-icons/fi';
import { MdDashboard } from "react-icons/md";
import { IoSettingsSharp } from "react-icons/io5";
import { useRouter } from 'next/navigation';
import ProfileDropdown from './ProfileDropdown';

const Header = () => {
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const handleNavigation = (path) => {
    router.push(path);
  };

  const handleProfileClick = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const closeProfileDropdown = () => {
    setIsProfileOpen(false);
  };
  
  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left - Logo */}
            <div className="flex items-center">
              <Image 
                src="/assets/home/logo.png" 
                alt="RobNGrab Logo" 
                width={240} 
                height={64}
                className="h-16 w-auto"
              />
            </div>
            
            {/* Center - Navigation */}
            <nav className="hidden lg:flex items-center gap-7">
              <button 
                onClick={() => handleNavigation('/candidate/dashboard')}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors flex items-center gap-2"
              >
                <MdDashboard className="w-5 h-5" />
                Dashboard
              </button>
              <button 
                onClick={() => handleNavigation('/candidate/jobs')}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors flex items-center gap-2"
              >
                <FiSearch className="w-5 h-5" />
                Jobs
              </button>
              <button 
                onClick={() => handleNavigation('/candidate/applied-jobs')}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors flex items-center gap-2"
              >
                <FiBriefcase className="w-5 h-5" />
                Applied Jobs
              </button>
              <button 
                onClick={() => handleNavigation('/candidate/resume-builder')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 shadow-sm"
              >
                <FiFile className="w-4 h-4" />
                Resume Builder
              </button>
              <button 
                onClick={() => handleNavigation('/candidate/interview-management')}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors flex items-center gap-2"
              >
                <FiUsers className="w-5 h-5" />
                Interview Management
              </button>
              <button 
                onClick={() => handleNavigation('/candidate/settings')}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors flex items-center gap-2"
              >
                <IoSettingsSharp className="w-5 h-5" />
                Settings
              </button>
            </nav>
            
            {/* Right - Notifications and Profile */}
            <div className="flex items-center space-x-4 relative">
              {/* Notification Bell */}
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <FiBell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {/* Profile Logo */}
              <button 
                onClick={handleProfileClick}
                className="flex items-center space-x-2 hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors"
              >
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <img 
                    src="https://via.placeholder.com/32x32/4F46E5/FFFFFF?text=JD" 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full"
                  />
                </div>
                <FiChevronDown className="w-4 h-4 text-gray-600" />
              </button>
              
              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="absolute top-10 right-0 z-50">
                  <ProfileDropdown 
                    isOpen={isProfileOpen} 
                    onClose={closeProfileDropdown} 
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
