import React,{useEffect, useState} from 'react'
import axios from 'axios';


const RoleAndPermissions = () => {
  const [users, setUsers] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const recordPerPage = 5;


 const [activeFilter, setActiveFilter] = useState(null);
 const [filters, setFilters] = useState({
  role:"",
  name:"",
  staffRole:"",
  projectName:"",
  status: "",
 })
  const filterRecord = users
  .slice()
  .sort((a,b)=> new Date(b.createAt) - new Date(a.createAt))
  .filter((user)=>{
   return(
    user.role.toLowerCase().includes(filters.role.toLowerCase()) &&
    user.name.toLowerCase().includes(filters.name.toLowerCase()) &&
    user.staffRole.toLowerCase().includes(filters.staffRole.toLowerCase()) &&
    user.projectName.toLowerCase().includes(filters.projectName.toLowerCase()) &&
    user.status.toLowerCase().includes(filters.status.toLowerCase())
  );
  });

  const indexOfLastUser = currentPage * recordPerPage;
  const indexOfFirstUser = indexOfLastUser - recordPerPage;
  const currentUsers = filterRecord.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filterRecord.length / recordPerPage)
  return (
   <>
   <div className='p-6'>
<div className='flex items-center justify-between mb-4'>
  <h1 className='text-2xl font-bold text-text dark:text-white'>Roles and Status</h1>
  <button
type='button'
onClick={()=>setShowPreview(true)}//toggle mode
className="py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:shadow-lg transition"
        > New Task
  </button>
</div>
<div className='overflow-x-auto bg-white dark:bg-slate-900
text-slate-800 dark:text-slate-200 rounded-xl flex flex-col h-[calc(100vh-200px)]'>
  <table className="w-full shadow-lg bg-gray-100 flex-grow">
              <thead className="bg-gray-800 text-center">
      <tr>
        <th className='p-3 font-semibold text-left text-slate-200 dark:text-slate-200'>S.No</th>
        {["Role", "Name", "StaffRole", "Projectname", "Status"].map((field)=>(
          <th
          key={field}
          onClick={()=>setActiveFilter(activeFilter === field ? null : field)}
          className='p-3 text-left font-semibold text-slate-200 dark:text-slate-200 cursor-pointer 
        select-none'>
          <div className='flex flex-col'>
<span className='font-semibold captialize'>
  {field}
</span>
{activeFilter === field &&(
  <input 
type='text'
placeholder={`search ${field}`}
value={filters[field]}
onChange={(e)=>setFilters({...filters, [field]: e.target.value})}
 className="mt-2 px-2 py-1 border rounded-md text-sm w-[70%]"
              autoFocus/>
)}
          </div>
        </th>
        ))}
        <th className="p-3 text-left font-semibold text-slate-200 dark:text-slate-200">Edit</th>
      </tr>
    </thead>
    <tbody className="flex-grow">
      {currentUsers.map((user) => (
        <tr key={user._id} className="border-t border-slate-200 dark:border-slate-700">
          <td className="p-3 text-slate-800 dark:text-slate-200">
            <img
              src={user.image ? `${import.meta.env.VITE_BASE_URL}${user.image}` : defaultAvatar}
              alt="avatar"
              className="w-10 h-10 rounded-full"
            />
          </td>
          <td className="p-3 text-slate-800 dark:text-slate-200">{user.name}</td>
          <td className="p-3 text-slate-800 dark:text-slate-200">{user.email}</td>
          <td className="p-3 text-slate-800 dark:text-slate-200">{user.phone}</td>
          <td className="p-3 text-slate-800 dark:text-slate-200">
    
      <span
  className={`px-3 py-1 rounded-full text-xs ${
    user.role === "Admin"
      ? "bg-green-700 text-white-700 dark:bg-green-900 dark:text-green-200"
      : "bg-indigo-500 text-indigo-200 dark:bg-indigo-900 dark:text-indigo-200"
  }`}
>
              {user.role} 
            </span>{user.role === "Admin" && (
  <img
    src={admin}
    alt="Admin"
    className="w-5 h-5 inline ml-1"
  />
)}
          </td>
          <td className="p-3 text-slate-800 dark:text-slate-200">
            <div className="flex space-x-2">
              <NavLink to={`/dashboard/editProfile/${user._id}`}>
                <SquarePen className="w-5 h-5 text-blue-500 cursor-pointer" />
              </NavLink>
              {user.role !== "Admin" && (
                <Trash2
                  onClick={() => handleDelete(user._id)}
                  className="w-5 h-5 text-red-500 cursor-pointer"
                />
              )}
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  {/* Pagination always at bottom */}
    <tfoot>
      <tr>
        <td colSpan="7">
          <div className="flex justify-center gap-2 mt-4 border-t pt-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1 ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-slate-700 dark:text-white"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </td>
      </tr>
    </tfoot>
  </table>
</div>
   </div>
   </>
  );
}

export default RoleAndPermissions
