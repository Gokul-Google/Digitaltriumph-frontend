import React,{useState} from 'react'
import {useMutation} from '@tanstack/react-query';
import axios from 'axios';
import {useDispatch} from 'react-redux';
import { setCurrentUser } from '../redux/slice/userSlice.js';
import {useNavigate} from 'react-router-dom'; 
import {FaEye, FaEyeSlash} from 'react-icons/fa';
import defaultAvatar from '../../assets/images/avatar.png';


const Login = () => {
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () =>{
 setShowPassword(prev => !prev);
  }
  const [formData, setFormData] = useState({
    identifier :'',
    password:''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    });
  }

const loginMutation =useMutation({
  mutationFn: async(reqData)=>{
    const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/user/login`,
        reqData,{
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
    );
    return res.data;
  },
  onSuccess:({user})=>{
    console.log("Login Success:");
     // const user = data.user;

       if (!user) {
        console.error("User data missing");
        return;
      }
     const userImage = user.image || user.avatar || null;

  dispatch(
    setCurrentUser({
      ...user,
      image: userImage,
      isAuthenticated: true,
    })
  );

  console.log("Redux currentUser:", {
    _id: user._id,
    name: user.name,
    role: user.role,
    image: userImage,
  });

  navigate("/dashboard");
},
  onError:(error)=>{
      console.error("Login failed:", error.response?.data || error.message);
  },

});
const handleSubmit = (e) =>{
  e.preventDefault();
  loginMutation.mutate(formData)
}

  // const handleLogin = async () => {
  // const payload = {
  //   identifier,
  //   password,
  // };

  //console.log(payload);
//};
  
  return (
    <div className='mx-5 gap-3 justify-center text-center relative items-center mt-6 py-4'>
     
     <div className="mx-5 text-center relative py-4"> 
      <form onSubmit={handleSubmit} className="flex flex-col items-center">
        {/* <label className='block text-[#ababab] mb-2 text-sm font-medium '>
            Email / Name / Phone
          </label> */}
          <div className='relative w-[350px] mb-3'>
            <input
              type="text"
              name="identifier"
              value={formData.identifier}
              onChange={handleChange}
              placeholder='Email / Name / Phone'
              required
              className='peer w-full text-black bg-white px-4 py-5 rounded-lg outline-none 
              shadow-lg focus:border-transparent' />
              <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
          </div>
        
        <div>
          {/* <label className='block text-[#ababab] mb-2 text-sm font-medium '>
            Password
          </label> */}
          <div className='relative w-[350px] mb-3'>
            <input
               type= {showPassword ? "text": "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder='Password'
              required
            className='peer w-full text-black bg-white px-4 py-5 rounded-lg outline-none
              shadow-lg focus:border-transparent pr-12' />
              <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
 onClick={toggleShowPassword}>
  {!showPassword ? <FaEyeSlash/> : <FaEye/>}
</span>
          </div>
        </div>

        <button type="submit" className='w-[350px] mt-6 py-3 text-lg 
        active:bg-lime-400 active:scale-95 transition bg-yellow-400 rounded-lg text-gray-50'>
          Sign in
        </button>
        <p className='text-sm text-right text-black mt-2'>
      forgot password?</p>
      </form>
      
      </div>
    </div>
  )
}

export default Login
