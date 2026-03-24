'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FiGrid,
  FiShield,
  FiFile,
  FiSettings,
  FiPackage,
  FiBuilding,
  FiTrendingUp,
  FiUsers,
  FiCreditCard,
  FiDatabase,
  FiLogOut,
} from 'react-icons/fi';

const menuItems = [
  { name: 'Dashboard', icon: FiGrid, href: '/super-admin/dashboard' },
  { name: 'Roles & Permissions', icon: FiShield, href: '/super-admin/roles' },
  { name: 'Audit Logs', icon: FiFile, href: '/super-admin/audit' },
  { name: 'Settings', icon: FiSettings, href: '/super-admin/settings' },
];

const coreModules = [
  { name: 'Subscription Plans', icon: FiPackage, href: '/super-admin/subscription' },
  { name: 'Vendors / Tenants', icon: FiBuilding, href: '/super-admin/vendor' },
  { name: 'Franchise Management', icon: FiTrendingUp, href: '/super-admin/franchise-management' },
  { name: 'Prime Admins', icon: FiUsers, href: '/super-admin/prime-admins' },
  { name: 'Recruiters', icon: FiUsers, href: '/super-admin/recruiters' },
  { name: 'Payments', icon: FiCreditCard, href: '/super-admin/payments' },
  { name: 'Cold Data', icon: FiDatabase, href: '/super-admin/cold-data' },
];

export default function Sidebar({ isOpen, onClose, activePage }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // Handle logout logic here
    router.push('/login');
  };

  const isActive = (href) => {
    return pathname === href;
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 z-50 w-72 h-screen bg-gradient-to-b from-white to-gray-50 border-r border-gray-200 shadow-xl
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-half">
          {/* Logo/Brand area */}
          <div className="h-16 flex items-center px-6 border-b border-gray-100 bg-white shadow-sm">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Super Admin
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-6">
            {/* Main Menu Items */}
            <div className="px-4 mb-6">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl mb-1.5 transition-all duration-200
                      ${active 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25' 
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:shadow-md'
                      }
                    `}
                    onClick={() => onClose()}
                  >
                    <Icon size={18} className={active ? 'text-white' : 'text-gray-500'} />
                    <span className={`font-medium ${active ? 'text-white' : 'text-gray-700'}`}>
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Core Modules Section */}
            <div className="px-4">
              <div className="px-4 py-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Core Modules
                </span>
              </div>
              {coreModules.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl mb-1.5 transition-all duration-200
                      ${active 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25' 
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:shadow-md'
                      }
                    `}
                    onClick={() => onClose()}
                  >
                    <Icon size={18} className={active ? 'text-white' : 'text-gray-500'} />
                    <span className={`font-medium ${active ? 'text-white' : 'text-gray-700'}`}>
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-xl bg-gradient-to-r from-red-50 to-red-100 text-red-600 hover:from-red-100 hover:to-red-200 hover:shadow-md transition-all duration-200 border border-red-200"
            >
              <FiLogOut size={18} />
              <span className="font-semibold">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
