import React,{useState} from 'react'
import Login from './Login';
import Register from './Register';
import logo from '../../assets/images/logodark.png';

const auth = () => {
// const [isRegister, setIsRegister] = useState(false);
  return (
    <>
      <div className='flex min-h-screen bg-[#101828] w-full flex-col md:flex-row'>
        {/* Lest Side */}
        <div className="relative hidden w-1/2 items-center justify-center md:flex bg-gray-900">
        <img src={logo} alt="Digital Triumph" className='max-w-xs md:max-w-sm' />
                </div>
                {/* Right Side */}
          <div className='w-full 
        md:w-1/2 
        bg-white 
        p-6 
        md:p-10 
        flex 
        flex-col 
        justify-center
        md:rounded-tl-[20rem] 
        md:rounded-bl-[20rem]'>
<h2 className="text-2xl md:text-4xl text-center text-yellow-500 font-semibold mb-4">
          {/* {isRegister ? 'Staff Register' : 'Admin Login'} */}
          Admin Login
        </h2>
  {/* Components */}
  {/* {isRegister ? <Register setIsRegister={setIsRegister}/>:<Login/>} */}
  <Login/>

  <div className='flex justify-center mt-4'>
  <p className='text-sm text-black '>
{/* {isRegister? "Already Have an account?": "Don't have an account?"}   */}
{/* <button type="button"
   onClick={()=>setIsRegister(!isRegister)} className='text-lime-400 text-center mx-1 font-semibold'
   >
    {isRegister? "Sign in": "Sign up"}
</button> */}
  </p>

</div>
          </div>
          
      </div>
    </>
  )
}

export default auth
