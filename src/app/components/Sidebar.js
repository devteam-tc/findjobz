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
import {
  LuBuilding2,
} from 'react-icons/lu';
import {
  RiUserSettingsLine,
} from 'react-icons/ri';

const menuItems = [
  { name: 'Dashboard', icon: FiGrid, href: '/super-admin/dashboard' },
  { name: 'Roles & Permissions', icon: FiShield, href: '/super-admin/roles' },
  { name: 'Audit Logs', icon: FiFile, href: '/super-admin/audit' },
  { name: 'Settings', icon: FiSettings, href: '/super-admin/settings' },
];

const coreModules = [
  { name: 'Subscription Plans', icon: FiPackage, href: '/super-admin/subscription' },
  { name: 'Vendors / Tenants', icon: LuBuilding2, href: '/super-admin/vendor' },
  { name: 'Franchise Management', icon: FiTrendingUp, href: '/super-admin/franchise-management' },
  { name: 'Prime Admins', icon: RiUserSettingsLine, href: '/super-admin/prime-admins' },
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
          fixed top-0 left-0 z-50 w-72 h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 border-r border-slate-200/60 shadow-1xl
          transform transition-transform duration-300 ease-in-out backdrop-blur-xl
          lg:translate-x-0 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:overflow-y-auto lg:shadow-xl
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-half">
          {/* Logo/Brand area */}
          <div className="h-16 flex items-center px-2 border-b border-slate-200/20 bg-white/80 backdrop-blur-sm shadow-sm">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
              Super Admin
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-scroll py-6">
            {/* Main Menu Items */}
            <div className="px-2 mb-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      flex items-center gap-2 px-2 py-2 rounded-xl mb-1.5 transition-all duration-300 ease-out
                      ${active 
                        ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02] border border-blue-400/20' 
                        : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-50 hover:to-slate-100 hover:shadow-md hover:scale-[1.01] hover:text-slate-900 border border-transparent'
                      }
                    `}
                    onClick={() => onClose()}
                  >
                    <Icon size={18} className={active ? 'text-white' : 'text-slate-500'} />
                    <span className={`font-medium ${active ? 'text-white' : 'text-slate-700'}`}>
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Core Modules Section */}
            <div className="px-2">
              <div className="px-2 py-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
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
                      flex items-center gap-3 px-2 py-2 rounded-xl mb-1.5 transition-all duration-300 ease-out
                      ${active 
                        ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02] border border-blue-400/20' 
                        : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-50 hover:to-slate-100 hover:shadow-md hover:scale-[1.01] hover:text-slate-900 border border-transparent'
                      }
                    `}
                    onClick={() => onClose()}
                  >
                    <Icon size={18} className={active ? 'text-white' : 'text-slate-500'} />
                    <span className={`font-medium ${active ? 'text-white' : 'text-slate-700'}`}>
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Logout Button */}
          <div className="px-2 pb-4">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-xl bg-gradient-to-r from-red-50 via-rose-50 to-pink-50 text-red-600 hover:from-red-100 hover:via-rose-100 hover:to-pink-100 hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out border border-red-200/60"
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
