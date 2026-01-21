import React from 'react'
import { LogOut, Settings } from "lucide-react";
import { useSelector } from "react-redux";
import axios from 'axios';

const WorkspaceSidebar = () => {
    const { currentUser } = useSelector((state) => state.user);
  return (
    <div className="w-16 rounded-xl bg-indigo-700 text-white flex flex-col items-center py-4 gap-6">
      <div className="text-xl font-bold">DT</div>

      <img
        src={
          currentUser?.image
            ? `${import.meta.env.VITE_BASE_URL}${currentUser.image}`
            : "/avatar.png"
        }
        className="w-10 h-10 rounded-full object-cover border"
      />

      <Settings className="cursor-pointer" />
      <LogOut className="cursor-pointer mt-auto" />
    </div>
  )
}

export default WorkspaceSidebar
