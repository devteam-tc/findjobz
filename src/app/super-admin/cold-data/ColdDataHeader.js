import React from 'react';
import { FiDownload, FiPhone } from 'react-icons/fi';
import { MdOutlineMailOutline } from "react-icons/md";

export default function ColdDataHeader({ selectedUsers, onExportData, onShowBulkEmail, onShowBulkCall }) {
  return (
    <header className="">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:items-center sm:justify-between sm:flex-row h-auto sm:h-16">
          <div className="flex items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Cold Data</h1>
              <p className="text-sm text-gray-600">Manage and follow up with inactive users</p>
            </div>
          </div>
          <div className="flex flex-col items-center sm:flex-row gap-2 sm:gap-3">
            <button 
              onClick={onExportData}
              className="px-2 py-1 sm:px-3 sm:py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 text-sm"
            >
              <FiDownload />
              <span>Export Data</span>
            </button>
            <button 
              onClick={onShowBulkEmail}
              className="px-2 py-1 sm:px-3 sm:py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 text-sm"
            >
              <MdOutlineMailOutline className="w-4 h-4" />
              <span>Bulk Email ({selectedUsers.length})</span>
             
            </button>
            <button 
              onClick={onShowBulkCall}
              className="px-2 py-1 sm:px-3 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 text-sm"
            >
              <FiPhone className="w-4 h-4" />
              <span>Bulk Call Assignment ({selectedUsers.length})</span>
            
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
