import React from 'react'
import {Outlet} from 'react-router-dom';
import WorkspaceSidebar from './WorkspaceSidebar';
import ChannelSidebar from './ChannelSidebar';

const ChatLayout = () => {
  return (
    <div className="p-4 h-full  flex bg-black/40">
      <WorkspaceSidebar />
      <ChannelSidebar />
      <div className="flex-1 rounded-xl bg-gray-200">
        <Outlet />
      </div>
    </div>
  )
}

export default ChatLayout
