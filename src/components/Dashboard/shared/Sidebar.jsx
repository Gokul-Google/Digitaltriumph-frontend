import { 
  BarChart3, LayoutDashboard, Logs, Users, MessageSquare, Link, MessageCircleMore, ClipboardClock, ChevronDown, UserRoundPen 
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import axios from 'axios';
import { LogOut } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { removeCurrentUser } from '../../redux/slice/userSlice';
import { useDispatch } from 'react-redux';  
import { useSelector } from 'react-redux';
import logodark from '../../../assets/images/logodark.png';
import logolight from '../../../assets/images/logolight.png';
import logo1 from '../../../assets/images/logosmall.png';

import avatar from '../../../assets/images/avatar.png';

const menuItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard", badge:"New", path:"/Dashboard" },
  { 
    id: "analytics", icon: BarChart3, label: "Google Analytics", path:"/Dashboard/Analytics",
    submenu: [
      {id: "overview", label:"Overview", path:"/Dashboard/Analytics/Overview"},
      {id: "reports", label:"Reports", path:"/Dashboard/Analytics/Reports"},
      {id: "insights", label:"Insights", path:"/Dashboard/Analytics/Insights"}
    ]
  },
  {
    id: "users", icon: Users, label: "Users", path:"/Dashboard/Userlist",
    submenu: [
      {id: "all-users", label:"All Users", path:"/Dashboard/Userlist"},
      {id: "roles", label:"Roles & permissions", path:"/Dashboard/RoleRes"},
      {id: "activity", label:"User Activity", path:"/Dashboard/Users/Activity"},
    ]
  },
  {
    id: "chat", icon: MessageCircleMore, label: "Chat", count: "1.2k", path:"/Dashboard/chat",
    submenu: [
      {id: "staffchat", label:"Staff Chat", path:"/Dashboard/chat/project/:projectId"},
      {id: "projectchat", label:"Project Chat", path:"/Dashboard/chat/dm/:userId"},
    ]
  },
  { id: "blogs", icon: Logs, label: "Blogs", path:"/Dashboard/BlogAdmin" },
  { id: "message", icon: MessageSquare, label: "Messages", path:"/Dashboard/Messages" },
  { id:"timesheet", icon: ClipboardClock, label: "Time Sheet", path:"/Dashboard/Timesheet", 
    submenu: [
      {id: "new-timesheet", label:"New Time Sheet", path:"/Dashboard/Timesheet"},
      {id: "staffmap", label:"Project Grouping ", path:"/Dashboard/StaffMapProject"},
      {id: "timesheet-status", label:"Client review reports", path:"/Dashboard/Clientreviews"},
    ]
  },
  { id:"projects", icon: Link, label: "Project Details", path:"/Dashboard/Projects" }
];

const Sidebar = ({ collapsed, theme, onToggleSidebar }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch(); 
 
  const location = useLocation();
  const [expandedItem, setExpandedItem] = useState(null);

  // Redux user
  const {currentUser} = useSelector((state) => state.user); // always logged-in user
  const { name, role, image } = currentUser;
// console.log("Redux currentUser:", currentUser);
const profileImage = image
  ? `${import.meta.env.VITE_BASE_URL}${image}`
  : avatar; // fallback image if null

  // Filter menu items based on role
  const filteredMenuItems = menuItems.filter(item => {
    if (item.id === "users" && role !== "Admin") return false;
    return true;
  });

  useEffect(() => {
    const parent = filteredMenuItems.find(item => 
      item.submenu?.some(sub => location.pathname.startsWith(sub.path))
    );
    if (parent) setExpandedItem(parent.id);
  }, [location.pathname]);

  const toggleExpandedId = (itemId) => {
    setExpandedItem(prev => (prev === itemId ? null : itemId));
  };
 const logoutMutation = useMutation({
  mutationFn: async () => {
    await axios.post(
      `${import.meta.env.VITE_BASE_URL}/api/user/logout`,
      {},
      { withCredentials: true }
    );
  },
  onSuccess: () => {
    dispatch(removeCurrentUser());        // clear redux
   // localStorage.removeItem("user");
    navigate("/admin");             // or /login
  },
  onError: (error) => {
    console.error("Logout failed", error);
  },
});
const handleLogout =()=>{
  logoutMutation.mutate();
}
  return (
    <div className={`${collapsed ? "w-20" : "w-64"} transition-all duration-300 ease-in-out 
    backdrop-blur-xl shadow-lg  h-screen flex flex-col`}>
      
      {/* Logo */}
      <div className='p-3 flex items-center justify-center' 
        onClick={(e) => {
    e.stopPropagation();
    onToggleSidebar();
  }}
  >

    {/* <img src={collapsed ? logo1 : logodark} alt="Digital Triumph" 
       className={`${collapsed ? 'w-40 h-14' : 'w-30 h-14'} `}/> */}
       
               {/* <img 
        src={collapsed ? logo1 : theme ? logodark : logolight} 
        alt="Digital Triumph" 
        className={`${collapsed ? 'w-40 h-16' : 'w-30 h-16'} `}/> */}
        <img
    src={collapsed ? logo1 : (theme === "dark" || theme === "system") ? logodark: logolight}
    alt="Digital Triumph"
    className={`${collapsed ? "w-45" : "w-30"} h-16 `}
  />
    {/* <img
    src={collapsed ? logo1 : logodark}
    alt="Digital Triumph"
   className={`${collapsed ? "w-40" : "w-30"} h-16 hidden dark:block`}
  /> */}
   
      </div>

      {/* Navigation */}
      <nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
        {filteredMenuItems.map(item => (
          <div key={item.id}>
            <NavLink
              to={item.path}
              end={item.path === "/Dashboard"}
              className={({ isActive }) => {
              const isSubActive = item.submenu?.some(sub => location.pathname.startsWith(sub.path));
             return `
      w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200
      ${isActive || isSubActive
        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
        : "text-text hover:bg-primary/10 dark:hover:bg-secondary/20"}
    `;
  }}
>
              <div className='flex items-center space-x-3'>
                <item.icon className="w-5 h-5" />
                {!collapsed && <span className='font-semibold font-sm ml-2'>{item.label}</span>}
                {!collapsed && item.badge && <span className='px-2 py-1 text-xs bg-secondary text-text rounded-full'>{item.badge}</span>}
                {/* {!collapsed && item.count && <span className='px-2 py-1 text-xs bg-bg-dark dark:bg-bg text-text rounded-full'>{item.count}</span>} */}
              </div>

              {!collapsed && item.submenu && (
                <button
                  type='button'
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleExpandedId(item.id); }}
                  className='ml-auto p-1 rounded hover:bg-primary/20 dark:hover:bg-secondary/20'
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedItem === item.id ? "rotate-180" : ""}`} />
                </button>
              )}
            </NavLink>

            {/* Submenu */}
            {!collapsed && item.submenu && expandedItem === item.id && (
              <div className='ml-8 mt-2 space-y-1 flex flex-col'>
                {item.submenu.map(sub => (
                  <NavLink
                    key={sub.id}
                    to={sub.path}
                    className={({ isActive }) => `
                      w-full text-left p-2 text-sm rounded-lg transition-all font-semibold
                      ${isActive ? "bg-blue-300/60 text-gray-900/90 dark:bg-secondary/20 dark:text-secondary" : "text-text hover:text-primary dark:hover:text-secondary hover:bg-primary/10 dark:hover:bg-secondary/20"}
                    `}
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User Profile */}
      {/* User Profile */}
{!collapsed && (
  <div className='p-2 border-t border-border dark:border-border-dark'>
    <div className='flex items-center space-x-3 p-3 rounded-xl bg-bg-light dark:bg-bg/50'>
      
      {/* Profile Image */}
      {currentUser.image && currentUser.image !== "default.png" ? (
        <img
          src={profileImage} // fallback if image broken
          alt="User Profile"
          className='w-10 h-10 rounded-full border-dotted border-lime-400 ring-lime-400'
        />
      ) : (
        <div className='w-10 h-10 rounded-full border-dotted border-lime-400 bg-bg flex 
        items-center justify-center text-text font-bold'>
          {currentUser.name ? currentUser.name[0].toUpperCase() : "U"}
        </div>
      )}

      {/* Name & Role */}
      <div className='flex-1 min-w-0'>
        <p className='text-sm font-medium text-text truncate'>
          {currentUser.name}
        </p>
        <p className='text-xs text-secondary truncate'>
          {currentUser.role}
        </p>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        disabled={logoutMutation.isLoading}
        className="
          px-2 py-3
          rounded-lg
          bg-primary text-text text-sm font-medium hover:bg-red-700/80 hover:text-white transition disabled:opacity-50
        "
      >
        {logoutMutation.isLoading ? "Logging out..." : <LogOut className='w-5 h-5' />}
      </button>
    </div>
  </div>
)}

    </div>
  );
};

export default Sidebar;
