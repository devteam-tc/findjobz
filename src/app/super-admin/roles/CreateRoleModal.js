'use client';

import { useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';

export default function CreateRoleModal({ isOpen, onClose, onSave }) {
  const [roleName, setRoleName] = useState('');
  const [description, setDescription] = useState('');
  const [permissions, setPermissions] = useState({
    userManagement: {
      create: false,
      edit: false,
      delete: false,
      view: false
    },
    vendorManagement: {
      create: false,
      edit: false,
      delete: false,
      fullAccess: false
    },
    financial: {
      viewData: false,
      manageSubscriptions: false,
      generateReports: false,
      approvePayments: false
    },
    system: {
      settings: false,
      securityLogs: false,
      technicalSupport: false
    }
  });

  const handlePermissionChange = (category, permission) => {
    setPermissions(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [permission]: !prev[category][permission]
      }
    }));
  };

  const handleSave = () => {
    if (roleName.trim()) {
      onSave({
        name: roleName.trim(),
        description: description.trim(),
        permissions
      });
    }
  };

  const getSelectedCount = () => {
    let count = 0;
    Object.values(permissions).forEach(category => {
      Object.values(category).forEach(permission => {
        if (permission) count++;
      });
    });
    return count;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0  bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="max-w-xl bg-white rounded-xl shadow-xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-inter text-gray-900">Create New Role</h2>
              
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <IoMdClose className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Main Content - Scrollable */}
        <div className="overflow-x-hidden flex-1">
          {/* Role Information */}
          <div className="p-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Role Name</label>
                <input
                  type="text"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  placeholder="e.g., Content Manager"
                  className="w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the role's responsibilities"
                  rows={3}
                  className="w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Permissions Content */}
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Assign Permissions</h3>
            
            </div>

            <div className="space-y-6">
              {/* Row 1: User Management */}
              <div className="space-y-4">
                <div className="border border-[#E5E7EB] rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 text-sm mb-3">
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
                      onChange={() => handlePermissionChange('userManagement', 'create')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Create Users</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.userManagement.edit}
                      onChange={() => handlePermissionChange('userManagement', 'edit')}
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
                      onChange={() => handlePermissionChange('userManagement', 'delete')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Delete Users</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.userManagement.view}
                      onChange={() => handlePermissionChange('userManagement', 'view')}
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
                  <h4 className="font-semibold text-gray-900 text-sm mb-3">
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
                      onChange={() => handlePermissionChange('vendorManagement', 'create')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Create Vendors</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.vendorManagement.edit}
                      onChange={() => handlePermissionChange('vendorManagement', 'edit')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Edit Vendors</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.vendorManagement.delete}
                      onChange={() => handlePermissionChange('vendorManagement', 'delete')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Delete Vendors</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.vendorManagement.fullAccess}
                      onChange={() => handlePermissionChange('vendorManagement', 'fullAccess')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Full Access</span>
                  </label>
                </div>
                </div>
              </div>

              {/* Row 3: Financial */}
              <div className="space-y-4">
                <div className="border border-[#E5E7EB] rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 text-sm mb-3">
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
                      onChange={() => handlePermissionChange('financial', 'viewData')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">View Data</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.financial.manageSubscriptions}
                      onChange={() => handlePermissionChange('financial', 'manageSubscriptions')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Manage Subs</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.financial.generateReports}
                      onChange={() => handlePermissionChange('financial', 'generateReports')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Generate Reports</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.financial.approvePayments}
                      onChange={() => handlePermissionChange('financial', 'approvePayments')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Approve Payments</span>
                  </label>
                </div>
                </div>
              </div>

              {/* Row 4: System */}
              <div className="space-y-4">
                <div className="border border-[#E5E7EB] rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 text-sm mb-3">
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
                      onChange={() => handlePermissionChange('system', 'settings')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Settings</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.system.securityLogs}
                      onChange={() => handlePermissionChange('system', 'securityLogs')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Security Logs</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.system.technicalSupport}
                      onChange={() => handlePermissionChange('system', 'technicalSupport')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm text-gray-700 ml-6">Tech Support</span>
                  </label>
                  <div></div> {/* Empty space for 2x2 grid */}
                </div>
                </div>
              </div>

              {/* Row 5: Require Approval for Success */}
              <div className="space-y-4">
                <div className="border border-[#E5E7EB] rounded-lg p-4">
                <div 
                  className="grid"
                  style={{ 
                    width: '550px', 
                    height: '20px', 
                    gridTemplateRows: 'repeat(1, 1fr)',
                    gridTemplateColumns: 'repeat(1, 1fr)',
                    rowGap: '12px',
                    columnGap: '12px'
                  }}
                >
                  <label className="flex items-center gap-2 cursor-pointer relative">
                    <input
                      type="checkbox"
                      checked={permissions.requireApproval?.requestApproval || false}
                      onChange={() => handlePermissionChange('requireApproval', 'requestApproval')}
                      className="appearance-none rounded border-2 border-gray-300 focus:ring-blue-500 peer checked:bg-blue-600 checked:border-blue-600 transition-colors"
                      style={{ width: '16.67px', height: '16.67px' }}
                    />
                    <FaCheck className="w-4 h-4 absolute pointer-events-none hidden peer-checked:block text-white" />
                    <span className="text-sm font-semibold text-gray-700 ml-6">Require Approval for Success</span>
                  </label>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex gap-3 w-full justify-center">
            <button
              onClick={onClose}
              className="flex-1 max-w-xs px-6 py-2.5 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-medium"
              style={{ backgroundColor: '#F8F6F6' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 max-w-xs px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
