import { Outlet } from "react-router-dom";
import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {setCurrentUser} from '../../redux/slice/userSlice';
import applyTheme from '../../../theme/applyTheme';
//import AdminThemeSwitcher from "../../../theme/AdminThemeSwitcher";
const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  
  const dispatch = useDispatch();
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'system'
  );
useEffect(() => {
 applyTheme(theme);
 }, [theme]);
useEffect(() => {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => theme === "system" && applyTheme("system");

  media.addEventListener("change", handler);
  return () => media.removeEventListener("change", handler);
}, [theme]);
 
// const resolveTheme = theme === "system"
// ? window.matchMedia("(perfers-color-scheme: dark)").matches
// ? "dark"
// : "light"
// :theme;

  useEffect(()=>{
    const storedUser = localStorage.getItem("user");
    if(storedUser){
        dispatch(setCurrentUser(JSON.parse(storedUser)));
    }
  },[dispatch]);

  return (
    <div className="flex min-h-screen overflow-hidden
">
      <Sidebar collapsed={collapsed} onToggleSidebar={() => setCollapsed(!collapsed)}
        theme={theme} />

      <div className="flex-1 flex flex-col">
        <Header theme={theme} setTheme={setTheme} />

        {/* 🔥 ALL ADMIN PAGES RENDER HERE */}
        <main className="flex-1  overflow-y-auto">
          {/* <AdminThemeSwitcher/> */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
