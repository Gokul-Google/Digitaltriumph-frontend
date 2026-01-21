import React,{useState, useEffect} from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const Insite = () => {
  const [data, setData] = useState([]);
   useEffect(() => {
    async function fetchMetrics() {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/metrics`, {
        method: 'GET',
        credentials: 'include',
      } );

      const json = await res.json();
      setData(json);
    }
    fetchMetrics();
  }, []);

  <div>
      <h1>Insights</h1>
      <LineChart width={700} height={400} data={data}>
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="sessions" stroke="#8884d8" />
        <Line type="monotone" dataKey="pageviews" stroke="#82ca9d" />
      </LineChart>
    </div>
  return (
    <div>
      
    </div>
  )
}

export default Insite
