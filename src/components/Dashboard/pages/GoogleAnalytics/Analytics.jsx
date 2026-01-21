import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import axios from 'axios';

const Analytics = () => {

  const [data, setData] = useState([]);

  
  useEffect(() => {
    async function fetchMetrics() {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/metrics`, {
        method: 'GET',
        credentials: 'include',
      }   );

      const json = await res.json();
      setData(json);
    }
    fetchMetrics();
  }, []);

  return (
   <div>
      <h1>Site Analysis</h1>
      <BarChart width={700} height={400} data={data}>
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="users" fill="#8884d8" />
        <Bar dataKey="pageviews" fill="#82ca9d" />
      </BarChart>
    </div>
  )
}

export default Analytics
