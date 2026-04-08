'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiUser } from "react-icons/fi";
import { LuShield } from "react-icons/lu";
import { LuSettings } from "react-icons/lu";
import { FiSmartphone } from "react-icons/fi";


// Security page for superadmin settings

const TRUSTED_DEVICES = [
  {
    id: 'current',
    name: 'Chrome on MacOS',
    location: 'New York, US',
    lastActive: 'Last active 5 min ago',
    isCurrent: true,
    removable: false,
  },
  {
    id: 'iphone',
    name: 'Safari on iOS',
    location: 'New York, US',
    lastActive: 'Last active 2 hours ago',
    isCurrent: false,
    removable: true,
  },
  {
    id: 'windows',
    name: 'Chrome on Windows',
    location: 'Boston, US',
    lastActive: 'Last active 1 day ago',
    isCurrent: false,
    removable: true,
  },
];

function SectionCard({ children }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
      {children}
    </section>
  );
}

function SectionHeader({ title, description, rightSlot }) {
  return (
    <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
      <div>
        <h2 className="text-sm font-bold text-slate-700">{title}</h2>
        {description && (
          <p className="mt-1 text-xs text-slate-500 max-w-md">{description}</p>
        )}
      </div>
      {rightSlot}
    </div>
  );
}

function SettingRow({ icon, iconLabel, title, description, actionLabel, actionIcon }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            {icon}
          </span>
        )}
        {iconLabel && !icon && (
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-medium text-slate-600">
            {iconLabel}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-900">{title}</p>
          {description && (
            <p className="text-xs text-slate-500 mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <button
        type="button"
        className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium border border-slate-300 bg-white text-black rounded-md hover:bg-slate-50"
      >
        {actionIcon && <span className="w-3 h-3">{actionIcon}</span>}
        {actionLabel}
      </button>
    </div>
  );
}

function TrustedDeviceRow({ device }) {
  return (
    <div className="rounded-xl border border-[#E5E7EB] px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-base font- text-slate-900">
                {device.name}
              </p>
              {device.id === 'current' && (
                <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium rounded" style={{ backgroundColor: '#DCFCE7', color: '#166534' }}>
                  Current
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-xs text-slate-500">{device.location}</p>
              <span className="text-xs text-slate-300">•</span>
              <p className="text-xs text-slate-500">{device.lastActive}</p>
            </div>
          </div>
        </div>
        {device.removable && (
          <button className="text-xs font-medium text-[#E7000B] hover:text-red-800">
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default function SecurityPage() {
  const pathname = usePathname();
  
  const tabClass = (href) =>
    pathname === href
      ? 'px-4 py-2 text-sm font-medium border-b-2 -mb-px text-blue-600 border-blue-600 font-semibold'
      : 'px-4 py-2 text-sm font-medium border-b-2 -mb-px text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-300 transition-colors';
  
  return (
      <div className="py-8" style={{ backgroundColor: '#F8F9FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
                Settings & Profile
              </h1>
              <p className="text-sm text-slate-500 mt-1">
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

          <div className="max-w-3x1 mx-auto space-y-6">
            <SectionCard>
              <SectionHeader
                title="Multi-Factor Authentication"
                description="Add an extra layer of security to your account."
                rightSlot={
                  <span className="inline-flex items-center px-3 py-1 text-[11px] font-medium bg-emerald-50 text-emerald-700">
                    Enabled
                  </span>
                }
              />
              <div className="px-6 pb-6 pt-4 space-y-3">
                <div className="rounded-xl border border-slate-200 px-4 py-1 " style={{ backgroundColor: '#F9FAFB' }}>
                  <SettingRow
                    icon={<FiSmartphone className="w-10 h-10 "   style={{ backgroundColor: '#DBEAFE' }} />}
                    title="Authenticator App"
                    description="Google Authenticator configured"
                    actionLabel="Reconfigure"
                  />
                </div>
              </div>
            </SectionCard>

            <SectionCard>
              <SectionHeader
                title="Backup Codes"
                description="Use these codes to access your account if you lose your authentication device."
              />
              <div className="px-6 pb-6 pt-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium border border-slate-300 bg-white text-black rounded-md hover:bg-slate-50">
                  <LuShield className="w-3 h-3" />
                  View Backup Codes
                </button>
              </div>
            </SectionCard>

            <SectionCard>
              <SectionHeader
                title="Trusted Devices"
                description="Manage the devices that have been marked as trusted for your account."
              />
              <div className="px-6 pb-6 pt-4 space-y-3">
                {TRUSTED_DEVICES.map((device) => (
                  <TrustedDeviceRow key={device.id} device={device} />
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        
      </div>
  );
}
