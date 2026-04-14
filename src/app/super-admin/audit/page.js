'use client';
 
import React, { useState, useEffect } from 'react';
import { FaTimesCircle } from 'react-icons/fa';
import { IoEyeOutline } from "react-icons/io5";
import { FiSearch, FiChevronDown, FiInfo, FiAlertTriangle, FiXCircle } from "react-icons/fi";
import { HiOutlineCheckCircle } from "react-icons/hi";
import { IoWarningOutline, IoMdClose, IoMdCheckmarkCircleOutline } from 'react-icons/io';
import { FiDownload } from "react-icons/fi";
import { CiFilter } from "react-icons/ci";
import AuditLogs from './AuditLogs';
 
const AuditLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All Events');
  const [showDropdown, setShowDropdown] = useState(false);
 
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
 
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [showModal]);
 
  const filterOptions = ['All Events', 'Success', 'Info', 'Warning', 'Error'];
 
  const handleFilterSelect = (filter) => {
    setFilterType(filter);
    setShowDropdown(false);
  };
  const [summary, setSummary] = useState({
    totalEvents: 0,
    successfulLogins: 0,
    warnings: 0,
    securityAlerts: 0
  });
 
  // Mock API response
  useEffect(() => {
    const mockLogs = [
      {
        id: 1,
        status: 'success',
        timestamp: '2026-02-17 14:32:15',
        action: 'Login Successful',
        user: 'admin@robngrab.com',
        ipAddress: '192.168.1.105',
        device: 'Chrome on MacOS',
        details: 'Super Admin login from verified location',
        eventType: 'Success',
        sessionDuration: '2 hours 15 minutes',
        location: 'New York, USA',
        browser: 'Chrome',
        operatingSystem: 'MacOS'
      },
      {
        id: 2,
        status: 'info',
        timestamp: '2026-02-17 14:15:42',
        action: 'Role Modified',
        user: 'admin@robngrab.com',
        ipAddress: '192.168.1.105',
        device: 'Chrome on MacOS',
        details: 'Updated permissions for "Vendor Manager" role',
        eventType: 'Info',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Chrome',
        operatingSystem: 'MacOS'
      },
      {
        id: 3,
        status: 'warning',
        timestamp: '2026-02-17 13:58:23',
        action: 'Failed Login Attempt',
        user: 'unknown@email.com',
        ipAddress: '45.123.67.89',
        device: 'Firefox on Windows',
        details: 'Multiple failed login attempts detected',
        eventType: 'Warning',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Firefox',
        operatingSystem: 'Windows'
      },
      {
        id: 4,
        status: 'success',
        timestamp: '2026-02-17 13:45:11',
        action: 'Vendor Created',
        user: 'creator@robngrab.com',
        ipAddress: '192.168.1.108',
        device: 'Safari on iOS',
        details: 'New vendor account: TechCorp Inc.',
        eventType: 'Success',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Safari',
        operatingSystem: 'iOS'
      },
      {
        id: 5,
        status: 'info',
        timestamp: '2026-02-17 13:22:05',
        action: 'Subscription Updated',
        user: 'accountant@robngrab.com',
        ipAddress: '192.168.1.112',
        device: 'Edge on Windows',
        details: 'Global Staffing Ltd. upgraded to Premium plan',
        eventType: 'Info',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Edge',
        operatingSystem: 'Windows'
      },
      {
        id: 6,
        status: 'error',
        timestamp: '2026-02-17 12:58:47',
        action: 'Suspicious Activity Detected',
        user: 'system',
        ipAddress: '103.45.89.123',
        device: 'Unknown',
        details: 'Unusual access pattern from foreign IP address',
        eventType: 'Error',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Unknown',
        operatingSystem: 'Unknown'
      },
      {
        id: 7,
        status: 'success',
        timestamp: '2026-02-17 12:30:19',
        action: 'Prime Admin Created',
        user: 'admin@robngrab.com',
        ipAddress: '192.168.1.105',
        device: 'Chrome on MacOS',
        details: 'New Prime IT Services admin account created',
        eventType: 'Success',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Chrome',
        operatingSystem: 'MacOS'
      },
      {
        id: 8,
        status: 'info',
        timestamp: '2026-02-17 11:45:33',
        action: 'System Settings Changed',
        user: 'it@robngrab.com',
        ipAddress: '192.168.1.115',
        device: 'Chrome on Linux',
        details: 'Updated session timeout to 45 minutes',
        eventType: 'Info',
        sessionDuration: '45 minutes',
        location: 'New York, USA',
        browser: 'Chrome',
        operatingSystem: 'Linux'
      }
    ];
 
    setLogs(mockLogs);
    console.log('Setting logs:', mockLogs.length, 'logs');
    console.log('Logs data:', mockLogs);
    setSummary({
      totalEvents: 1247,
      successfulLogins: 842,
      warnings: 23,
      securityAlerts: 5
    });
  }, []);
 
  const handlePreview = (log) => {
    setSelectedLog(log);
    setShowModal(true);
  };
 
  const handleExport = () => {
    console.log('Exporting audit logs...');
  };
 
  const handleSaveChanges = () => {
    console.log('Saving changes to log:', selectedLog);
    setShowModal(false);
    setSelectedLog(null);
  };
 
  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <HiOutlineCheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <FiAlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'error':
        return <FiXCircle className="w-5 h-5 text-red-500" />;
      default:
        return <FiInfo className="w-5 h-5 text-blue-500" />;
    }
  };
 
  const getActionBadgeColor = (action) => {
    const colors = {
      'Login Successful': 'bg-[#F0FDF4] text-[#008236]',
      'Role Modified': 'bg-[#EFF6FF] text-[#1447E6]',
      'Failed Login Attempt': 'bg-[#FFF7ED] text-[#FF6B35]',
      'Vendor Created': 'bg-[#F0FDF4] text-[#008236]',
      'Subscription Updated': 'bg-[#EFF6FF] text-[#1447E6]',
      'Suspicious Activity Detected': 'bg-[#FEF2F2] text-[#C10007]',
      'Prime Admin Created': 'bg-[#F0FDF4] text-[#008236]',
      'System Settings Changed': 'bg-[#EFF6FF] text-[#1447E6]'
    };
    return colors[action] || 'bg-gray-100 text-gray-800';
  };
 
  const getEventTypeColor = (eventType) => {
    const colors = {
      'Success': 'bg-green-100 text-green-800',
      'Info': 'bg-blue-100 text-blue-800',
      'Warning': 'bg-yellow-100 text-yellow-800',
      'Error': 'bg-red-100 text-red-800'
    };
    return colors[eventType] || 'bg-gray-100 text-gray-800';
  };
 
  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-inter text-gray-900 mb-2">Security & Audit Logs</h1>
        <p className="text-gray-600">Monitor all system activities and security events</p>
      </div>
 
      {/* Summary Cards */}
      <AuditLogs summary={summary} />
 
      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
                  type="text"
                  placeholder="Search by action, user, or IP address..."
                  className="w-full pl-10 pr-4 py-3 border border-[#D1D5DC] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-3 relative">
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-black rounded-lg hover:bg-gray-50 font-inter transition-all duration-200 shadow-sm"
                  >
                    <CiFilter className="w-5 h-5" />
                    {filterType}
                    <FiChevronDown className={`w-3 h-3 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showDropdown && (
                    <div className="absolute top-full left-0 mt-2 w-52 bg-white border-2 border-gray-300 rounded-lg shadow-lg z-10 overflow-hidden">
                      {filterOptions.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleFilterSelect(option)}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 text-[#0A0A0A] transition-colors duration-150 border-b border-gray-200 last:border-b-0"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#D1D5DC] text-[#0A0A0A] rounded-lg hover:bg-gray-50 font-inter transition-all duration-200 shadow-sm"
                >
                  <FiDownload className="w-5 h-5" />
                  Export
                </button>
              </div>
            </div>
          </div>
 
          {/* Audit Log Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider">Timestamp</th>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider pl-6">Action</th>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider">User</th>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider">IP Address</th>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider">Device</th>
                    <th className="px-6 py-4 text-left text-sm font-md text-[#4A5565]  tracking-wider">Preview</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusIcon(log.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {log.timestamp}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-2 inline-flex leading-5 rounded ${getActionBadgeColor(log.action)} w-[70%]`} style={{ borderRadius: '10.79px', fontWeight: '400', fontStyle: 'normal', fontSize: '14px', lineHeight: '20px', letterSpacing: '0px', border: '1px solid rgba(0,0,0,0.1)' }}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {log.user}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {log.ipAddress}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700" style={{ maxWidth: '150px', lineHeight: '1.4', wordWrap: 'break-word' }}>
                        {log.device}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handlePreview(log)}
                          className="flex items-center gap-2 px-3 py-2 text-white hover:bg-blue-700 transition-colors duration-200"
                          style={{ backgroundColor: '#0163D7', borderRadius: '13.49px' }}
                        >
                          <IoEyeOutline className="w-4 h-4" />
                          Preview
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
           
            {/* Pagination */}
            <div className="px-4 py-4 flex items-center justify-between border-t border-gray-200" style={{ backgroundColor: '#FFFFFF' }}>
              <div className="text-sm text-gray-700">
                Showing {logs.length} of {logs.length} logs
              </div>
              <div className="flex gap-5">
                <button
                  className="border border-[#D1D5DC] text-sm hover:bg-gray-100 flex items-center justify-center"
                  style={{
                    width: '100px',
                    height: '40.27px',
                    borderRadius: '13.49px',
                    borderWidth: '1.35px'
                  }}
                >
                  Previous
                </button>
                <button
                  className="border border-gray-100 text-sm text-[#0163D7] bg-[#EFF6FF] flex items-center justify-center"
                  style={{
                    width: '85.44px',
                    height: '40.27px',
                    borderRadius: '13.49px'
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
 
          {/* Audit Log Details Modal */}
          {showModal && selectedLog && (
            <div className="fixed inset-0 bg-black/20 backdrop-blur- flex items-start justify-center z-50 p-2 sm:p-4 pt-16">
              <div className="bg-white rounded-xl shadow-2xl mx-auto overflow-hidden border border-blue-200 flex flex-col" style={{ width: '600px', height: '715px' }}>
                {/* Modal Header */}
                <div className="px-3 sm:px-6 py-2 sm:py-4 flex justify-between items-center flex-shrink-0">
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div className="p-3 rounded-2xl" style={{ backgroundColor: '#F3F4F6' }}>
                      {getStatusIcon(selectedLog.status)}
                    </div>
                    <div className="flex items-center space-x-2">
                      <div>
                        <h2 className="text-xl lg:text-2xl font-base text-gray-900 truncate">Audit Log Details</h2>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <span className="font-inter mr-2">Event ID:</span>
                          <span className="truncate">{selectedLog.id}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-500 hover:text-gray-700 transition-colors duration-200 p-1 flex-shrink-0"
                  >
                    <IoMdClose className="w-4 h-4 sm:w-6 sm:h-6" />
                  </button>
                </div>
 
                <div className="p-3 sm:p-6 space-y-3 sm:space-y-5 overflow-y-auto flex-1" style={{ maxHeight: 'calc(900px - 180px)' }}>
                  {/* Action Badge */}
                  <div className={`inline-block px-2 sm:px-4 py-1 sm:py-2 rounded-lg ${getActionBadgeColor(selectedLog.action)} shadow-sm`} style={{ border: '0.5px solid rgba(0,0,0,0.1)',fontWeight: '400', fontStyle: 'normal', fontSize: '14px', lineHeight: '20px', letterSpacing: '0px' }}>
                    {selectedLog.action}
                  </div>
 
                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                    <div className="bg-gray-50 rounded-lg p-2 sm:p-4 border-gray">
                      <p className="text-sm font-inter text-gray-500  tracking-wide mb-1">Timestamp</p>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 break-words">{selectedLog.timestamp}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 sm:p-4 border-gray">
                      <p className="text-sm font-inter text-gray-500  tracking-wide mb-1">User</p>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 break-words">{selectedLog.user}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 sm:p-4 border-gray">
                      <p className="text-sm font-inter text-gray-500  tracking-wide mb-1">IP Address</p>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 break-words">{selectedLog.ipAddress}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2 sm:p-4 border-gray">
                      <p className="text-sm font-inter text-gray-500  tracking-wide mb-1">Device</p>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 break-words">{selectedLog.device}</p>
                    </div>
                  </div>
 
                  {/* Event Type */}
                  <div className="bg-gray-50 rounded-lg p-2 sm:p-4 border-gray">
                    <p className="text-sm font-inter text-gray-500  tracking-wide mb-1 sm:mb-2">Event Type</p>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(selectedLog.status)}
                      <span className="text-medium font-semibold text-gray-900">
                        {selectedLog.eventType}
                      </span>
                    </div>
                  </div>
 
                  {/* Details */}
                  <div className="bg-gray-50 rounded-lg p-2 sm:p-4 border-gray">
                    <p className="text-sm font-inter text-gray-500  tracking-wide mb-1 sm:mb-2">Details</p>
                    <p className="text-xs sm:text-sm font-medium text-gray-900 break-words">{selectedLog.details}</p>
                  </div>
 
                  {/* Additional Information */}
                  <div className="p-2 sm:p-4 border-t-2" style={{ borderTopColor: '#E5E7EB' }}>
                    <p className="text-xs sm:text-sm  text-gray-900 mb-2 sm:mb-4">Additional Information</p>
                    <div className="space-y-1 sm:space-y-3">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-1 ">
                        <span className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-0">Session Duration:</span>
                        <span className="text-xs sm:text-sm font-inter text-gray-900">{selectedLog.sessionDuration}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-1 ">
                        <span className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-0">Location:</span>
                        <span className="text-xs sm:text-sm font-inter text-gray-900">{selectedLog.location}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-1 ">
                        <span className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-0">Browser:</span>
                        <span className="text-xs sm:text-sm font-inter text-gray-900">{selectedLog.browser}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-1 ">
                        <span className="text-xs sm:text-sm font-base text-gray-600 mb-1 sm:mb-0">Operating System:</span>
                        <span className="text-xs sm:text-sm font-inter text-gray-900">{selectedLog.operatingSystem}</span>
                      </div>
                    </div>
                  </div>
 
                  {/* Action Buttons */}
                  <div className="flex gap-7 sm:gap-3 pt-2 sm:pt-7 flex-shrink-0 border-t-2" style={{ borderTopColor: '#E5E7EB' }}>
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 px-3 sm:px-6 py-2 sm:py-3 bg-[#F8F6F6] text-gray-700 border-gray- font-bold transform transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95 text-xs sm:text-base"
                      style={{ borderRadius: '14px' }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveChanges}
                      className="flex-1 px-3 sm:px-6 py-2 sm:py-3 bg-[#0163D7] text-white rounded-lg font-bold hover:bg-blue-700 transform transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95 text-xs sm:text-base"
                      style={{ borderRadius: '14px' }}
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
 
  );
};
 
export default AuditLogsPage;
 
 