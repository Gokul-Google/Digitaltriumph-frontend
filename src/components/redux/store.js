import {configureStore} from "@reduxjs/toolkit";
import userSlice from '../redux/slice/userSlice';
import clientSlice from '../redux/slice/clientsSlice';
import projectsSlice from "../redux/slice/projectsSlice";


const store = configureStore({
    reducer:{
        user: userSlice,
        clients: clientSlice,
    projects: projectsSlice,
    },
    devTools: process.env.NODE_ENV !== 'production',
})
export default store;