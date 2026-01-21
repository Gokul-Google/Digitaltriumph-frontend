import React, { useState, useEffect } from 'react'
import { Home, AboutUs, Business, ContactUs, Portfolio, Clients, Blogs, HrSolution, Team, Careers, Services } from './components/pages';
import {
  Dashboard, Userlist, BlogsAdmin, Messages, NewTimeSheet, ClientReviewStatus, ChatWindow, StaffGroupProject,
  ChatLayout, Analytics, OverView, Response, Insite, RoleRes
} from './components/Dashboard/pages';
import { useSelector } from 'react-redux';
import './index.css';
import Snow from './components/shared/Snow.jsx';
import TawkTo from './components/shared/TawkChat.jsx';
import ScrollToTop from './components/shared/scrollToTop';
import Register from './components/auth/Register.jsx';
import DashboardLayout from './components/Dashboard/layout/DashboardLayout.jsx';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/shared/NavbarHome';
import Maintenance from './Maintenance.jsx';
import NotFound from './components/Dashboard/shared/NotFound.jsx';
import Admin from './components/auth/auth.jsx';
import FloatingCircle from './components/shared/floatingIcon.jsx';
import EditPrifole from './components/Dashboard/shared/EditPrifole.jsx';
//import 'animate.css'
// import Analytics from './components/Dashboard/pages/GoogleAnalytics/Analytics.jsx';
// import OverView from './components/Dashboard/pages/GoogleAnalytics/OverView.jsx';
// import Response from './components/Dashboard/pages/GoogleAnalytics/Response.jsx';
// import Insite from './components/Dashboard/pages/GoogleAnalytics/Insite.jsx';
// import Message from './components/Dashboard/pages/Message.jsx';
// import StaffChat from './components/Dashboard/pages/Chats/StaffChat.jsx';
// import ProjectChat from './components/Dashboard/pages/Chats/ProjectChat.jsx';
//import Blogsinput from './components/Dashboard/pages/Blogs.jsx';
// import Dashboard from './components/Dashboard/pages/Dashboard.jsx';
// import Userlist from './components/Dashboard/pages/UserList.jsx';
//import ChatbaseWidget from './components/shared/ChatbaseWidget.jsx';



function Layout() {
  //const isMaintenance = process.env.REACT_APP_MAINTENANCE === 'true';
  //import { useSelector } from 'react-redux';
  //const [isAuthenticated, setIsAuthenticated] = useState(false);
const [isDark, setIsDark] = useState(false);


const  toggleTheme = () =>{
  setIsDark(!isDark)
}
  const ProtectRoute = ({ children }) => {
    const { currentUser } = useSelector((state) => state.user);
    if (!currentUser?.isAuthenticated) {
      return <Navigate to="/Dtadmin" replace />;
    }

    return children;
  };

  const PublicRoute = ({ children }) => {
    const [isMaintenance, setIsMaintenance] = useState(
      localStorage.getItem("maintenance") === "true"
    );

    useEffect(() => {
      const syncMaintenance = () => {
        setIsMaintenance(localStorage.getItem("maintenance") === "true");
      };

      window.addEventListener("storage", syncMaintenance);
      return () => window.removeEventListener("storage", syncMaintenance);
    }, []);

    if (isMaintenance) {
      return <Maintenance />;
    }

    return children;
  };
  return (
    <>


      <Routes>
        {/* Public Pages */}
        <Route path='/' element={<PublicRoute><Home /></PublicRoute>} />
        <Route path='/About' element={<PublicRoute><AboutUs /></PublicRoute>} />
        <Route path="/Careers" element={<PublicRoute><Careers /></PublicRoute>} />
        <Route path="/Clients" element={<PublicRoute><Clients /></PublicRoute>} />
        <Route path='/Portfolio' element={<PublicRoute><Portfolio /></PublicRoute>} />
        <Route path='/Business' element={<PublicRoute><Business /></PublicRoute>} />
        <Route path="/Blog" element={<PublicRoute><Blogs /></PublicRoute>} />
        <Route path="/Blog/:category/:slug" element={<PublicRoute><Blogs /></PublicRoute>} />
        <Route path="/Blog/:id" element={<PublicRoute><Blogs /></PublicRoute>} />

        <Route path='/Service' element={<PublicRoute><Services /></PublicRoute>} />
        <Route path='/Hrsolution' element={<PublicRoute><HrSolution /></PublicRoute>} />
        <Route path='/Team' element={<PublicRoute><Team /></PublicRoute>} />
        <Route path='/Contactus' element={<PublicRoute><ContactUs /></PublicRoute>} />
        <Route path="*" element={<NotFound />} />
        {/* Admin Login */}
        <Route path='/Dtadmin' element={<Admin />} />


        {/* Protected Admin Routes */}
        <Route path='/Dashboard' element={
          <ProtectRoute>
            <DashboardLayout />
          </ProtectRoute>
        }
        >
          <Route index element={<BlogsAdmin />} />
          <Route path='Register' element={<Register />} />
          <Route path="BlogAdmin" element={<BlogsAdmin />} />
          <Route path="Userlist" element={<Userlist />} />
          <Route path='RoleRes' element={<RoleRes />} />
          <Route path='EditProfile/:id' element={<EditPrifole />} />
          <Route path='Messages' element={<Messages />} />
          <Route path='Timesheet' element={<NewTimeSheet />} />
          <Route path='StaffMapProject' element={<StaffGroupProject />} />
          <Route path='Clientreviews' element={<ClientReviewStatus />} />
          <Route path="Chat" element={<ChatLayout />}>
            <Route index element={<ChatWindow />} />
            <Route path="Project/:projectId/channel/:channelId" element={<ChatWindow />} />
            <Route path="Dm/:userId" element={<ChatWindow />} />
          </Route>
          {/* <Route path='analytics' element={<Analytics/>} >
        <Route path='overview' element={<OverView/>}/>
        <Route path='reports' element={<Response/>} />
        <Route path='insights' element={<Insite/>} />
        </Route> */}


        </Route>
      </Routes>



    </>
  )
}


function AppLayout() {
  const location = useLocation();
  const hideOnAdmin =
    location.pathname.startsWith('/Dtadmin') ||
    location.pathname.startsWith('/Dashboard');
  return (
    <>
    {/* BACKGROUND EFFECTS */}
      {!hideOnAdmin && (
        <>
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <Snow />
        
        </div>
        </>
      )}
      {!hideOnAdmin && <ScrollToTop />}
     
      {!hideOnAdmin && <TawkTo />}
    <FloatingCircle />
      <Layout />
      {/* {!hideOnAdmin && <Footer/>} */}
    </>
  )
}

export default function App() {


  return (
    <Router>
        
      <AppLayout />
    </Router>
  )
}
