import React, { useState, useEffect, useRef } from 'react'
import profile2 from '../../../assets/images/profile2.jpg'
import { Search, Filter, Plus, Sun, Moon, SunMoon, Bell, X, Settings, ChevronDown, AlertTriangle, Menu } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux';
// import { logout } from '../../https/index';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// import { removeCurrentUser } from '../../redux/slice/userSlice';



function Header({ theme, setTheme, sidebarCollapsed, onToggleSidebar }) {


  const [open, setOpen] = useState(false);
  //const [notifications, setNotifications] = useState([]);
  const [messageNotifications, setMessageNotifications] = useState([]);


  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUnreadMessages = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/contact-messages/unread`,
          { params: { read: false } }
        );
        //console.log("Unread messages:", res.data);
        setMessageNotifications(res.data);
      } catch (error) {
        console.error("Error fetching unread messages:", error);
      }
    };

    fetchUnreadMessages();
    window.addEventListener("messages-updated", fetchUnreadMessages);

    return () => {
      window.removeEventListener("messages-updated", fetchUnreadMessages);
    };
  }, []);
  const unreadCount = messageNotifications.length;


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // const toggleTheme = () => {
  //   setTheme(prev => (prev === "dark" ? "light" : "dark"));
  // };

  const { role } = useSelector((state) => state.user || {});
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  useEffect(() => {
    setMaintenanceMode(localStorage.getItem("maintenance") === "true");
  }, []);

  const toggleMaintenanceMode = () => {
    const value = !maintenanceMode;
    setMaintenanceMode(value);
    localStorage.setItem("maintenance", value);

    // 🔥 instantly notify public site (no reload)
    window.dispatchEvent(new Event("storage"));
  };

  //const currentUser = useSelector((state)=>state.user);
  // const navigate = useNavigate();
  // const dispatch = useDispatch();



  //   const logoutMutation = useMutation({
  //   mutationFn: async () => {
  //     await axios.post(
  //       `${import.meta.env.VITE_BASE_URL}/api/user/logout`,
  //       {},
  //       { withCredentials: true }
  //     );
  //   },
  //   onSuccess: () => {
  //     dispatch(removeCurrentUser());        // clear redux
  //     localStorage.removeItem("user");
  //     navigate("/admin");             // or /login
  //   },
  //   onError: (error) => {
  //     console.error("Logout failed", error);
  //   },
  // });


  //  const {name, role} = useSelector((state)=>state.user);
  //  const [darkMode, setDarkMode] = useState(() =>
  //   document.documentElement.classList.contains('dark')
  // );

  // useEffect(() => {
  //   document.documentElement.classList.toggle('dark', darkMode);
  // }, [darkMode]);

  const handleLogout = () => {
    logoutMutation.mutate();
  }


  return (
    <>
      <div className="
shadow-md px-4 py-4 w-full overflow-hidden">

        <div className="flex flex-wrap items-center gap-2 sm:gap-4 md:gap-6 lg:gap-10 w-full">

          {/* <button className='p-2 rounded-lg text-slate-600 dark:text-slate-300 
hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors' >
  <Menu className='w-5 h-5'/>
</button> */}
          <div className='hidden md:block'>
            <h1 className='text-2xl font-semibold '>Dashboard</h1>
            {/* <p className='dark:text-white'>Welcome back Aravinth here whats happening today</p> */}
          </div>

          <div className='flex-1 max-w-md mx-0 sm:mx-4 md:mx-6'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2
    ' />
              <input type="text" placeholder='Search' className=' w-full pl-10 pr-4 py-2.5 rounded-xl shadow-md
       border border-gray-400 text-gray-700 placeholder-gray-400

      dark:bg-gray-700
      dark:text-gray-200
      dark:placeholder-gray-500

      focus:outline-none focus:ring-2 focus:ring-blue-600'  />
              <button className='absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 
          hover:text-slate-600 dark:hover:text-gray-500'><Filter /></button>
            </div>
          </div>

          {/* right */}
          <div className='flex items-center gap-2 sm:gap-3 shrink-0 '>
            {/* <button className='hidden lg:flex items-center space-x-3 py-2 px-4 bg-gradient-to-r
          from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all'>
            <Plus className='w-4 h-4'/>
            <span className='text-sm font-medium'>New</span>
          </button> */}


            {/* user profile */}
            {/* <div className='flex items-center space-x-3 pl-3 border-l border-slate-200 
dark:border-slate-700 '>
  <img src={profile2} 
  alt="User"
  className='w-8 h-8 rounded-full ring-2 ring-blue-500 ' />
<div className='hidden md:block'>
  <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
{name}
  </p>
<p className='text-xs text-slate-500 dark:text-slate-400'>{role}</p>
</div>
<ChevronDown className='w-4 h-4 text-slate-400 ' />
</div> */}


            <div className="flex items-center pl-3 border-l border-slate-200 gap-10 dark:border-slate-700">
              {role !== 'Admin' && (
                <>
                  <div className="flex items-center gap-3 ml-4">
                    <span className="text-sm  ">
                      Site Maintenance Mode
                    </span>

                    <button
                      onClick={toggleMaintenanceMode}
                      className={`relative w-11 h-6 rounded-full transition-all duration-300
      ${maintenanceMode ? "bg-red-500" : "bg-green-500"}
    `}
                    >
                      <span
                        className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full
        transition-transform duration-300
        ${maintenanceMode ? "translate-x-5" : ""}
      `}
                      />
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      setTheme(prev =>
                        prev === "light" ? "dark" : prev === "dark" ? "system" : "light"
                      )
                    }
                    className='p-2.5 rounded-xl
  hover:border hover:text-white hover:border-yellow-400/20
  hover:bg-gray-500 dark:hover:bg-transparent 
  transition-colors'
                  >
                    {theme === "light" && <Sun className="w-5 h-5" />}
                    {theme === "dark" && <Moon className="w-5 h-5" />}
                    {theme === "system" && <SunMoon className="w-5 h-5" />}
                  </button>



                  {/* settings */}
                  {/* <button className='p-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 
dark:hover:bg-slate-800 transition-colors rounded-xl'  onClick={() => setOpen(!open)}>
  <Settings className='w-5 h-5'/>
</button>
{open && (
  <div className="mt-2 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-3 flex gap-2 flex-wrap w-40 justify-center"> 
  {Object.keys(themes).map((themeName)=>(
    <button 
    key={themeName}
    className='w-8 h-8 rounded-full border-2 border-gray-200 dark:border-gray-700 shadow-md hover:scale-110 transition-transform'
    style={{backgroundColor: themes[themeName]['--color-primary'] }}
    onClick={()=>{
      applyTheme(themeName);
      setOpen(false);
    }} title={themeName} />

  ))}
   </div> 
)} */}
                </>
              )}


              <button
                onClick={(e) => {
                  e.stopPropagation(); // prevent window click handler
                  setOpen((prev) => !prev);

                }}
                className="rounded-xl relative p-2.5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="-top-1 w-5 h-5 bg-red-500 rounded-full flex items-center
      justify-center text-white dark:text-gray-200 text-xs absolute">
                    {unreadCount}
                  </span>
                )}
              </button>

              {open && (
                <div
                  ref={dropdownRef}
                  className="absolute top-20 right-0 mt-2 w-64 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-2 overflow-hidden z-50"
                >
                  <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      New Messages
                    </h4>
                  </div>
                  <div className="max-h-[25vh] overflow-y-auto">
                    {messageNotifications.length === 0 ? (
                      <p className="text-xs text-center text-gray-500">No new messages</p>
                    ) : (
                      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        {messageNotifications.map(msg => (
                          <li
                            key={msg._id}
                            onClick={async () => {
                              try {
                                await axios.patch(
                                  `${import.meta.env.VITE_BASE_URL}/api/contact-messages/${msg._id}/read`
                                );

                                // remove from UI instantly
                                setMessageNotifications(prev =>
                                  prev.filter(m => m._id !== msg._id)
                                );

                                // refresh other listeners
                                window.dispatchEvent(new Event("messages-updated"));

                                navigate(`/Dashboard/Messages?highlight=${msg._id}`);

                                setOpen(false);
                              } catch (err) {
                                console.error("Failed to mark message as read", err);
                              }
                            }}
                            className="px-2 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-700 cursor-pointer"
                          >

                            <p className="text-sm font-medium">
                              {msg.name || "Unknown"}
                            </p>
                            <p className="text-xs text-gray-500">
                              {msg.service || "General"}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

            </div>


          </div>
        </div>
      </div>



    </>
  )
}

export default Header
