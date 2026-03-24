'use client';

import { FaShieldAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { IoWarningOutline } from "react-icons/io5";

export default function AuditLogs({ summary }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-lg">
            <FaShieldAlt className="w-6 h-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Events</p>
            <p className="text-2xl font-bold text-gray-900">{summary?.totalEvents || 0}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-lg">
            <FaCheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Successful Logins</p>
            <p className="text-2xl font-bold text-gray-900">{summary?.successfulLogins || 0}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-lg">
            <IoWarningOutline className="w-6 h-6 text-orange-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Warnings</p>
            <p className="text-2xl font-bold text-gray-900">{summary?.failedAttempts || 0}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-lg">
            <FaTimesCircle className="w-6 h-6 text-red-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Security Alerts</p>
            <p className="text-2xl font-bold text-gray-900">{summary?.securityAlerts || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}