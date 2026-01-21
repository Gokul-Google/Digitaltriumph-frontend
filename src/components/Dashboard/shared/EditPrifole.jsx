import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateStaffUser } from "../../redux/slice/userSlice";
import { useParams } from "react-router-dom";
import defaultAvatar from '../../../assets/images/avatar.png';

const EditProfile = () => {
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reduxUser = useSelector((state) => state.user || {});

  const [post, setPost] = useState({
    empId: "",
    clientId:"",
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    staffRole:"",
    projectName:"",
    image: null,
    role: '',
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
  if (post.role !== "Staff") {
    setPost(prev => ({ ...prev, staffRole: "" }));
  }
}, [post.role]);
const { id } = useParams();

  // Fetch current user
  useEffect(() => {
    const fetchUser = async () => {
        try {
      let res;
      if (id) {
        // Fetch user by ID (Admin editing another user)
        res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/admin/users/${id}`, {
          withCredentials: true,
        });
      } else {
        // Fetch logged-in user (normal edit profile)
        res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/me`, {
          withCredentials: true,
        });
      }
        const user = res.data;
        setPost({
          empId:user.empId || "",
          clientId:user.clientId || "",
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          password: "",
          confirmPassword: "",
          image: null,
          staffRole: user.staffRole || "",
          projectName: user.projectName || "",
          role: user.role || "",
        });
        setImagePreview(user.image ? `${import.meta.env.VITE_BASE_URL}${user.image}` : null);
        dispatch(updateStaffUser(user));
      } catch (err) {
        console.error(err);
        setError("Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, dispatch]);

  // Handlers
 const handleChange = (e) => {
  const { name, value, files } = e.target;

  if (name === "image") {
    const file = files[0];
    if (!file) return;
    setPost((prev) => ({ ...prev, image: file }));
    setImagePreview(URL.createObjectURL(file));
  } else {
    setPost((prev) => ({ ...prev, [name]: value }));
  }
};


  const handleCancel = () => {
    navigate(-1); // Go back
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (post.password && post.password !== post.confirmPassword) {
    return alert("Passwords do not match");
  }

  try {
    const formData = new FormData();
    
    
    formData.append("name", post.name);
    formData.append("phone", post.phone || "");
   
   if (post.role === "Staff") {
  formData.append("staffRole", post.staffRole);
  formData.append("empId", post.empId);
}
if (post.role === "Client") {
  formData.append("clientId", post.clientId);
  formData.append("projectName", post.projectName);
}
    if (post.password) formData.append("password", post.password);
    if (post.image) formData.append("image", post.image); // ✅
// //console.log("FORM DATA TO SUBMIT:", {
//   name: post.name,
//   phone: post.phone,
//   password: post.password,
//   image: post.image,
// });
    const res = await axios.put(
      `${import.meta.env.VITE_BASE_URL}/api/user/admin/users/${id}`,
      formData,
      { withCredentials: true }
    );

    const updatedUser = res.data; // ✅
    dispatch(updateStaffUser(updatedUser));

    setImagePreview(
      updatedUser.image
        ? `${import.meta.env.VITE_BASE_URL}${updatedUser.image}`
        : `${defaultAvatar}`
    );

    alert("Profile updated successfully");
   // console.log("UPDATED USER:", updatedUser);
    navigate(-1); // Go back
  } catch (err) {
    console.error("PROFILE UPDATE ERROR:", err.response?.data || err);
    alert(err.response?.data?.message || "Profile update failed");
  }
};


  if (loading) return <p>Loading user data...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl h-[90vh] rounded-xl overflow-y-auto shadow-lg p-6">
        <div className="p-4 mx-20">
          <h1 className="text-2xl font-bold mb-4 text-black dark:text-white">Edit Profile &nbsp;
            {post.role && (
    <span className={`px-2 py-1 text-sm font-semibold rounded-full
      ${post.role === "Staff" ? "bg-blue-500 text-white" : ""}
      ${post.role === "Manager/Hr" ? "bg-green-500 text-white" : ""}
      ${post.role === "Client" ? "bg-yellow-500 text-white" : ""}
      ${post.role === "Admin" ? "bg-red-500 text-white" : ""}`}>
      {post.role}
    </span>
  )}
  </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex justify-center mb-6">
              <div
                onClick={() => fileInputRef.current.click()}
                className="relative w-36 h-36 rounded-full cursor-pointer group"
              >
                <img
                  src={imagePreview || `${defaultAvatar}`}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover border-2 border-indigo-600"
                />
                <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-medium transition">
                  <span className="text-center">Change<br />profile photo</span>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  name="image"
                  hidden
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {post.role === "Staff" && (
               <input
                type="text"
                name="empId"
                placeholder="Employee Id"
                value={post.empId}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />

              )}
              {post.role === "Client" && (
               <input
                type="text"
                name="clientId"
                placeholder="Client Id"
                value={post.clientId}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              
              )}
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={post.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={post.email}
                disabled
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={post.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="password"
                name="password"
                placeholder="New Password"
                value={post.password}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={post.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
                   {post.role === "Client" && (
                             <input
                type="text"
                name="projectName"
                placeholder="Project Name"
                onChange={handleChange}
                value={post.projectName}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              )}
              {post.role === "Staff" && (
               <select
                onChange={handleChange}
                name="staffRole"
                value={post.staffRole}
                className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              ><option value="">Select Role</option>
                <option className="bg-slate-900 text-white" value="FrontendDeveloper">Frontend Developer</option>
    <option className="bg-slate-900 text-white" value="BackendDeveloper">Backend Developer</option>
    <option className="bg-slate-900 text-white" value="MobileDeveloper">Mobile Developer</option>
    <option className="bg-slate-900 text-white" value="UI-BlueprintDesign">UI / Blueprint Designer</option>
<option className="bg-slate-900 text-white" value="DigitalMarketing">Digital Marketing</option>
                </select>
                )}
            </div>

            <div className="flex gap-4 justify-center mt-4">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Update Profile
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
