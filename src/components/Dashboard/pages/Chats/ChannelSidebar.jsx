import React from 'react'
import { NavLink } from "react-router-dom";

const ChannelSidebar = () => {
    const projectId = "dt";
  return (
     <div className="w-64 rounded-xl bg-gray-900 text-gray-200 p-4">
      <h2 className="text-sm uppercase text-gray-400 mb-3">
        Channels
      </h2>

      <ul className="space-y-2">
        <NavLink to={`/Dashboard/chat/project/${projectId}/channel/general`} 
        className={({ isActive }) =>
            `block px-2 py-1 rounded ${
              isActive ? "bg-indigo-600 text-white" : "hover:text-white"
            }`
          }
        >
          # general
        </NavLink>
        <NavLink
          to={`/Dashboard/chat/project/${projectId}/channel/project-alpha`}
          className={({ isActive }) =>
            `block px-2 py-1 rounded ${
              isActive ? "bg-indigo-600 text-white" : "hover:text-white"
            }`
          }
        >
          # project-alpha
        </NavLink>
      </ul>

      <h2 className="text-sm uppercase text-gray-400 mt-6 mb-3">
        Direct Messages
      </h2>

       <ul className="space-y-2">
        <NavLink
          to={`/Dashboard/chat/dm/1`}
          className="block hover:text-white"
        >
          Ravi
        </NavLink>

        <NavLink
          to={`/Dashboard/chat/dm/2`}
          className="block hover:text-white"
        >
          John
        </NavLink>
      </ul>
    </div>
  )
}

export default ChannelSidebar
