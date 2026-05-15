"use client";

import { useState } from "react";
import { FaCheck, FaShieldAlt, FaUsers, FaTimes } from "react-icons/fa";
import { FiUsers, FiShield } from "react-icons/fi";
import { HiLightBulb } from "react-icons/hi";

export default function PermissionModal({ role, isOpen, onClose, onSave }) {
  if (!isOpen) return null;

  // Define background colors for different role types
  const getShieldBgColor = (title) => {
    if (title.includes('Super Admin')) return 'bg-[#FEF2F2]';
    if (title.includes('Prime Creator')) return 'bg-[#EFF6FF]';
    if (title.includes('Prime Accountant')) return 'bg-[#F0FDF4]';
    if (title.includes('Prime IT Services')) return 'bg-[#FAF5FF]';
    if (title.includes('Vendor Manager')) return 'bg-[#FFF7ED]';
    return 'bg-[#FEF2F2]'; // default
  };

  const [permissions, setPermissions] = useState(role.permissions);

  const handlePermissionChange = (category, permission) => {
    setPermissions((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [permission]: !prev[category][permission],
      },
    }));
  };

  const getSelectedCount = () => {
    let count = 0;
    Object.values(permissions).forEach((category) => {
      Object.values(category).forEach((value) => {
        if (value) count++;
      });
    });
    return count;
  };

  const handleSave = () => {
    onSave(role.id, permissions);
    onClose();
  };

  return (
    <div className="fixed inset-0 backdrop-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="max-w-xl bg-white rounded-xl shadow-xl  w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${getShieldBgColor(role.title)}`}
              >
                <FiShield className="w-6 h-6 mt-"  style={{ color: role.title.includes('Super Admin') ? '#E7000B' : role.title.includes('Prime Creator') ? '#155DFC' : role.title.includes('Prime Accountant') ? '#00A63E' : role.title.includes('Prime IT Services') ? '#9810FA' : role.title.includes('Vendor Manager') ? '#F54900' : '#4B5563' }} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {role.title}
                </h2>
                <p className="text-gray-600 text-sm">{role.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <FiUsers className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {role.usersAssigned} users assigned
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="transition-colors"
            >
              <FaTimes size={20} className="text-gray-400 hover:text-gray-600" />
            </button>
          </div>
        </div>
        {/* Permissions Content */}
        <div className="px-6 pt-2 pb-6 overflow-y-auto max-h-[60vh] overflow-x-hidden">
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-lg font-base text-gray-900">
              Assigned Permissions
            </h3>
            <p className="text-sm text-gray-600">
              {getSelectedCount()} permissions selected
            </p>
          </div>

          <div className="space-y-6">
            {/* Row 1: User Management */}
            <div className="space-y-4">
              <div className="border border-[#E5E7EB] rounded-lg p-4">
                <h4 className="font-medium text-gray-900 text-sm mb-3">
                  User Management
                </h4>
              <div 
                className="grid"
                style={{ 
                  width: '550px', 
                  height: '84px', 
                  gridTemplateRows: 'repeat(2, 1fr)',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  rowGap: '12px',
                  columnGap: '12px'
                }}
              >
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.userManagement.create}
                    onChange={() =>
                      handlePermissionChange("userManagement", "create")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Create Users
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.userManagement.edit}
                    onChange={() =>
                      handlePermissionChange("userManagement", "edit")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">Edit Users</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.userManagement.delete}
                    onChange={() =>
                      handlePermissionChange("userManagement", "delete")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Delete Users
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.userManagement.view}
                    onChange={() =>
                      handlePermissionChange("userManagement", "view")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">View Users</span>
                </label>
              </div>
              </div>
            </div>

            {/* Row 2: Vendor Management */}
            <div className="space-y-4">
              <div className="border border-[#E5E7EB] rounded-lg p-4">
                <h4 className="font-medium text-gray-900 text-sm mb-3">
                  Vendor Management
                </h4>
              <div 
                className="grid"
                style={{ 
                  width: '550px', 
                  height: '84px', 
                  gridTemplateRows: 'repeat(2, 1fr)',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  rowGap: '12px',
                  columnGap: '12px'
                }}
              >
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.vendorManagement.create}
                    onChange={() =>
                      handlePermissionChange("vendorManagement", "create")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Create Vendors
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.vendorManagement.edit}
                    onChange={() =>
                      handlePermissionChange("vendorManagement", "edit")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Edit Vendors
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.vendorManagement.delete}
                    onChange={() =>
                      handlePermissionChange("vendorManagement", "delete")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Delete Vendors
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.vendorManagement.fullAccess}
                    onChange={() =>
                      handlePermissionChange("vendorManagement", "fullAccess")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Full Vendor Access
                  </span>
                </label>
              </div>
              </div>
            </div>

            {/* Row 3: Financial */}
            <div className="space-y-4">
              <div className="border border-[#E5E7EB] rounded-lg p-4">
                <h4 className="font-medium text-gray-900 text-sm mb-3">
                  Financial
                </h4>
              <div 
                className="grid"
                style={{ 
                  width: '550px', 
                  height: '84px', 
                  gridTemplateRows: 'repeat(2, 1fr)',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  rowGap: '12px',
                  columnGap: '12px'
                }}
              >
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.financial.viewData}
                    onChange={() =>
                      handlePermissionChange("financial", "viewData")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">View Financial Data</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.financial.manageSubscriptions}
                    onChange={() =>
                      handlePermissionChange("financial", "manageSubscriptions")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Manage Subscriptions
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.financial.generateReports}
                    onChange={() =>
                      handlePermissionChange("financial", "generateReports")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Generate Reports
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.financial.approvePayments}
                    onChange={() =>
                      handlePermissionChange("financial", "approvePayments")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Approve Payments
                  </span>
                </label>
              </div>
              </div>
            </div>

            {/* Row 4: System */}
            <div className="space-y-4">
              <div className="border border-[#E5E7EB] rounded-lg p-4">
                <h4 className="font-medium text-gray-900 text-sm mb-3">
                  System
                </h4>
              <div 
                className="grid"
                style={{ 
                  width: '550px', 
                  height: '84px', 
                  gridTemplateRows: 'repeat(2, 1fr)',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  rowGap: '12px',
                  columnGap: '12px'
                }}
              >
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.system.settings}
                    onChange={() =>
                      handlePermissionChange("system", "settings")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">System Settings</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.system.securityLogs}
                    onChange={() =>
                      handlePermissionChange("system", "securityLogs")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Security Logs
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.system.technicalSupport}
                    onChange={() =>
                      handlePermissionChange("system", "technicalSupport")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Technical Support
                  </span>
                </label>
                                <label className="flex items-center gap-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={permissions.system.technicalSupport}
                    onChange={() =>
                      handlePermissionChange("system", "technicalSupport")
                    }
                    className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                    style={{ width: '16.67px', height: '16.67px' }}
                  />
                  <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                  <span className="text-sm text-gray-700 ml-6">
                    Backup & Restore
                  </span>
                </label>
                <div></div> {/* Empty space for 2x2 grid */}
              </div>
              </div>
            </div>
            <div className="mb-4">
              <div className="p-3  rounded-lg flex items-center gap-2 border" style={{ backgroundColor: '#EFF6FF', borderColor: '#BEDBFF' }}>
                <span className="text-sm" style={{ color: '#1C398E' }}>
                  💡 Changes will affect all {role.usersAssigned} {role.usersAssigned === 1 ? 'user' : 'users'} currently assigned to this role.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-row gap-3 border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex gap-3 w-full justify-center">
            <button
              onClick={onClose}
              className=" hover:bg-gray-50 transition-colors text-[#0A0A0A] font-medium"
              style={{ backgroundColor: '#F8F6F6', width: '353px', height: '48px', borderRadius: '14px' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="text-white hover:bg-blue-700 transition-colors font-medium"
              style={{ backgroundColor: '#0163D7', width: '353px', height: '48px', borderRadius: '14px' }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
