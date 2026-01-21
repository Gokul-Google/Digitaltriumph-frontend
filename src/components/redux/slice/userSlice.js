import {createSlice} from '@reduxjs/toolkit';

const initialState = {
   currentUser: {        // logged-in user (admin or staff)
    _id: "",
    empId:"",
    clientId: "",
    name: "",
    email: "",
    phone: "",
    image: null,
    role: "",
    isAuthenticated: false,
  },
  staffUsers: [],  // list of staff users (for admin)
};


const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
   setCurrentUser: (state, action) => {
  const payload = action.payload;
  state.currentUser = {
    _id: payload._id || "",
    name: payload.name || "",
    email: payload.email || "",
    empId: payload.empId || "",
    clientId: payload.clientId || "",
    phone: payload.phone || "",
    role: payload.role || "",
    image:
  payload.image && payload.image !== "default.png"
    ? payload.image
    : null,
    isAuthenticated: true,
  };
},
    removeCurrentUser: state => {
      state.currentUser = { ...initialState.currentUser };
    },
    setStaffUsers: (state, action) => {
      state.staffUsers = Array.isArray(action.payload) ? action.payload : [];
    },
    // Update a single staff/admin by ID
    updateStaffUser: (state, action) => {
  const index = state.staffUsers.findIndex(
    (u) => u._id === action.payload._id
  );

  if (index !== -1) {
    state.staffUsers[index] = action.payload;
  } else {
    // if edited user not in list yet, add it
    state.staffUsers.push(action.payload);
  }
},
     // Remove a staff/admin by ID
    removeStaffUser: (state, action) => {
      state.staffUsers = state.staffUsers.filter(u => u._id !== action.payload);
    },
  },
});
export const {
  setCurrentUser,
  removeCurrentUser,
  setStaffUsers,
  updateStaffUser,
  removeStaffUser,
} = userSlice.actions;

export default userSlice.reducer;