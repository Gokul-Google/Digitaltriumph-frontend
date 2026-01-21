import React,{useState, useEffect} from 'react';
import Header from '../../Dashboard/shared/Header';
import Sidebar from '../../Dashboard/shared/Sidebar';
import Blogs from '../pages/Blogs'
import axios from 'axios';
import MetricCard from './GoogleAnalytics/OverView.jsx';

//import StatsGrid from '../shared/Statsgrid'
function Dashboard() {
 const [activeUsers, setActiveUsers] = useState(0);
     useEffect(() => {
         async function fetchData() {
             try{
                 const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/live-active-users`,
                      {withCredentials:true});
                      const data = await res.json();
                 setActiveUsers(res.data.activeUsers);
             }catch(error){
                 console.error("Error fetching active users:", error);
             }
         }
         fetchData();
            const interval = setInterval(fetchData, 30000); // update every 30s
 
     return () => clearInterval(interval);
     }, []);
     return (    
            <div>
      <h1>Dashboard Overview</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <MetricCard title="Active Users" value={activeUsers} />
        {/* Add more MetricCards here like sessions, pageviews */}
      </div>
    </div>
   );
 }

export default Dashboard
