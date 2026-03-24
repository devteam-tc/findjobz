'use client';



import { FaUsers, FaArrowRight } from 'react-icons/fa';

import { MdOutlineShield } from "react-icons/md";

import { RiDeleteBin6Line } from "react-icons/ri";

import { LuPen } from "react-icons/lu";



export default function RoleCard({ role, onViewPermissions }) {

  return (

    <div className={`border rounded-xl p-5 bg-white ${role.iconColor.replace('text', 'border')} border-l-4 hover:shadow-lg transition-all duration-200 shadow-sm w-full max-w-full overflow-hidden`}>

      {/* Header with shield icon and action buttons */}

      <div className="flex items-start justify-between mb-3">

        <div className={`p-2 rounded-lg ${role.iconColor.replace('border', 'bg').replace('-500', '-100')} flex items-center justify-center flex-shrink-0`}>

          <MdOutlineShield className={`w-5 h-5 ${role.iconColor.replace('border', 'text')}`} />

        </div>

        <div className="flex flex-shrink-0">

          {!role.protected && (

            <>

              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors group">

                <LuPen className="w-4 h-4 text-gray-500 group-hover:text-gray-900" />

              </button>

              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors group">

                <RiDeleteBin6Line className="w-4 h-4 text-red-500 group-hover:text-red-700" />

              </button>

            </>

          )}

        </div>

      </div>

      

      {/* Title and description */}

      <div className="mb-3">

        <h3 className="font-semibold text-base mb-1 truncate">{role.title}</h3>

        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{role.description}</p>

      </div>

      

      {/* Users assigned section */}

      <div className="flex items-center gap-1 text-sm mb-3">

        <div className="w-4 h-4 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">

          <FaUsers className="w-2.5 h-2.5 text-gray-600" />

        </div>

        <span className="text-gray-600">

          {role.usersAssigned} {role.usersAssigned === 1 ? 'user' : 'users'} assigned

        </span>

      </div>

      

      {/* View permissions link */}

      <button 

        onClick={() => onViewPermissions(role)}

        className="text-sm font-medium mt-2 inline-block text-gray-700 hover:text-gray-900 transition-colors"

      >

        View Permissions →

      </button>

      

      {role.protected && (

        <div className="mt-3 px-3 py-1.5 text-xs rounded-lg bg-yellow-100 text-yellow-700">

          Protected role - Cannot be deleted

        </div>

      )}

    </div>

  );

}

