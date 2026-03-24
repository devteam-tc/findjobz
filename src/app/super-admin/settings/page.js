'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiUser } from "react-icons/fi";
import { LuShield } from "react-icons/lu";
import { LuSettings } from "react-icons/lu";


const inputStyles =
  'w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500';

const user = {
  initials: 'SA',
  name: 'Super Admin',
  email: 'admin@robngrab.com',
  firstName: 'Kishore',
  lastName: 'Jack',
  phone: '+1 (555) 123-4567',
};

function TextField({ id, label, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <input id={id} className={inputStyles} {...props} />
    </div>
  );
}

export default function SettingsPage() {
  const pathname = usePathname();
  
  const tabClass = (href) =>
    pathname === href
      ? 'px-4 py-2 text-sm font-medium border-b-2 -mb-px text-blue-600 border-blue-600 font-semibold'
      : 'px-4 py-2 text-sm font-medium border-b-2 -mb-px text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-300 transition-colors';
  
  return (
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
                Settings & Profile
              </h1>
              <p className="text-sm text-slate-500 ">
                Manage your account information, security, and preferences.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-0 border-b border-slate-200 mb-6">
            <Link href="/super-admin/settings" className={tabClass('/super-admin/settings')}>
              <div className="flex items-center">
                <FiUser className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>Profile</span>
              </div>
            </Link>
            <Link href="/super-admin/settings/security" className={tabClass('/super-admin/settings/security')}>
              <div className="flex items-center">
                <LuShield className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>Security</span>
              </div>
            </Link>
            <Link href="/super-admin/settings/preferences" className={tabClass('/super-admin/settings/preferences')}>
              <div className="flex items-center">
                <LuSettings className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>Preferences</span>
              </div>
            </Link>
          </div>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 max-w-1xl mx-auto">
            <header className="px-6 pt-6 pb-6 border-b border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900 mb-4">Personal Details</h2>
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl  shrink-0">
                  {user.initials}
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                  <button
                    type="button"
                    className="mt-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    Change Photo
                  </button>
                </div>
              </div>
            </header>

            <form className="px-6 py-6 space-y-5">
              {/* First & last name on the same row */}
              <div className="flex gap-2">
                <div className="w-1/4">
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">First Name</label>
                  <input type="text" className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>

                <div className="w-1/4">
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Last Name</label>
                  <input type="text" className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>

              {/* Remaining fields one below another */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">Email Address</label>
                <input type="email" className="w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" defaultValue={user.email} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">Phone Number</label>
                <input type="tel" className="w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" defaultValue={user.phone} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Address</label>
                <input type="text" className="w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" style={{height: '70px'}} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">Date of Birth</label>
                <input type="text" className="w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="MM/DD/YYYY" />
              </div>

              <div className="flex flex-wrap items-center justify-start gap-3 border-t border-slate-50 mt-4 pt-4">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#0d5cd6] text-sm font-semibold text-white shadow-sm hover:bg-[#0a4ab8]"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  className="px-4 py-2.5 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium border border-blue-400 hover:bg-blue-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
  );
}
