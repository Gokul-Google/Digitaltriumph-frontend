import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { setStaffUsers } from '../redux/slice/userSlice';
import { useSnackbar } from 'notistack';
import { useDispatch } from 'react-redux';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
const allowedRoles = ["Staff", "Manager/Hr", "Client"];


const Register = () => {
  const [showPassword, setShowPassword] = useState(false);


  const toggleShowPassword = () => {
    setShowPassword(prev => !prev);
  }
  const [formData, setFormData] = useState({
   
    name: "",
    email: "",
    phone: "",
    role: "",
    password: "",
    staffRole:"",
    projectName: "",
  })
  const safeRole = allowedRoles.includes(formData.role)
    ? formData.role
    : "Staff";
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  const registerMutation = useMutation({
    mutationFn: async (reqData) => {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/user/admin/add-user`,
        reqData, {
        withCredentials: true,
      }
      );
      return res.data;
    },
    onSuccess: (data) => {
      console.log("Register Success");

      const user = data.user;
      if (!user) {
        console.error("User data missing in response:", data);
        return;
      }
      const normalizedUser = {
        _id: user._id || user.id,   // ensure _id exists
        empId:user.empId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        staffRole: user.staffRole,
        projectName: user.projectName,
        avatar: user.avatar || null  // ensure avatar exists
      };
      dispatch(setStaffUsers(normalizedUser));

  enqueueSnackbar("User created successfully", { variant: "success" });
  navigate('/dashboard/userlist');


    },
    onError: (error) => {
      console.error("Register failed:", error.response?.data || error.message);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
const payload = {

name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role: safeRole,
};
if(safeRole === "Staff" ){
 
  payload.staffRole = formData.staffRole;
}
if(safeRole === "Client" ){
  payload.projectName = formData.projectName;
}
    registerMutation.mutate(payload);
  }

  const handleRoleSection = (selectedRole) => {
    setFormData({ ...formData, 
      role: selectedRole,
    staffRole:"",
  projectName:'', });
  }

  return (
    <div className='mx-5 gap-3 justify-center text-center relative items-center py-1'>

      <div className="mx-5 text-center relative py-3">
        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          {/* <label className='block text-[#ababab] mb-2 text-sm font-medium '>
            Email / Name / Phone
          </label> */}

          <div className='relative w-[350px] mb-3'>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder='Name'
              required
              className='peer w-full text-black  px-4 py-3 rounded-lg outline-none 
              shadow-md focus:border-transparent' />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
          </div>
          <div className='relative w-[350px] mb-3'>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder='Email'
              required
              className='peer w-full text-black  px-4 py-3 rounded-lg outline-none 
              shadow-md focus:border-transparent' />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
          </div>
          <div className='relative w-[350px] mb-3'>
            <input
              type="number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder='Phone'
              required
              className='peer w-full text-black px-4 py-3 rounded-lg outline-none 
              shadow-md focus:border-transparent' />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
          </div>

          <div>
            {/* <label className='block text-[#ababab] mb-2 text-sm font-medium '>
            Password
          </label> */}
            <div className='relative w-[350px] mb-3'>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder='Password'
                required
                className='peer w-full text-black px-4 py-3 rounded-lg outline-none 
              shadow-md focus:border-transparent' />
              <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={toggleShowPassword}>
                {!showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

{formData.role === "Staff" && (
  <>
<div className='relative w-[350px] mb-3'>
  <select
  name="staffRole"
    value={formData.staffRole}
    onChange={handleChange}
    required
    className="peer w-full text-black px-4 py-3 rounded-lg outline-none shadow-md
               focus:border-transparent"
  >
   <option className="bg-slate-900 text-white" value=""  >
      Select Role
    </option>
    <option className="bg-slate-900 text-white" value="FrontendDeveloper">Frontend Developer</option>
    <option className="bg-slate-900 text-white" value="BackendDeveloper">Backend Developer</option>
    <option className="bg-slate-900 text-white" value="MobileDeveloper">Mobile Developer</option>
    <option className="bg-slate-900 text-white" value="UI-blueprintDesign">UI / Blueprint Designer</option>
<option className="bg-slate-900 text-white" value="DigitalMarketing">Digital Marketing</option>
  </select>

<span className="absolute left-0 bottom-0 h-[2px] w-0 bg-yellow-400 transition-all 
duration-300 peer-focus:w-full"></span>

  {/* dropdown arrow */}
  <span className="pointer-events-none right-4 top-1/2 absolute -translate-y-1/2 text-gray-400">
    ▼
  </span>
  </div>
  </>
  )}
  {/* {(formData.role === "Staff" || formData.role === "Manager/Hr") && (
    <>
  <div className='relative w-[350px] mb-3'>
    <input
    type="text"
    name="empId"
    value={formData.empId}
    onChange={handleChange}
    placeholder="Employee ID"
    required
    className="peer w-full bg-black/40 px-4 py-3 rounded-lg outline-none shadow-lg"
  />
  </div>
  </>
)} */}

          {formData.role === "Client" && (
            <>
              <div className='relative w-[350px] mb-3'>
                <input
                  type='text'
                  name='projectName'
                  value={formData.projectName}
                  onChange={handleChange}
                  placeholder='Project Name'
                  required
                  className="peer w-full text-black px-4 py-3 rounded-lg outline-none shadow-md"
                />
                <span className="absolute left-0 bottom-0 h-[2px] w-0 
      bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
              </div>
            </>
          )}
          <div className='flex item-center gap-3 mt-2'>
            {["Staff", "Manager/Hr", "Client"].map((role) => {
              return (
                <button
                  className={`px-4 py-1 w-full rounded-lg shadow-lg transition-all duration-200
    ${formData.role === role
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100/40 text-gray-900 font-semibold hover:bg-indigo-100"
                    }`}
                  key={role}
                  onClick={() => handleRoleSection(role)}
                  type="button"
                >
                  {role}
                </button>

              )
            })}
          </div>

          <button type="submit" className='w-[350px] mt-4 py-2 text-lg 
        active:bg-lime-400 active:scale-95 transition bg-yellow-400 rounded-lg text-black font-semibold'>
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register
