import {createSlice} from '@reduxjs/toolkit';

const messageSlice = createSlice({
    name: "messages",
    initialState: [],
    reducers:{
        setMessages: (state, action) => action.payload,
        addMessages: (state, action) =>{
            state.push(action.payload);
        },
        clearMessages: ()=> [],
    },
});

export const { setMessages, addMessage, clearMessages } = messageSlice.actions;
export default messageSlice.reducer;