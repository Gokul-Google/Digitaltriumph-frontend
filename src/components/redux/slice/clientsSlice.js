import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  list: [],
};

const clientsSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    setClients: (state, action) => {
      state.list = action.payload || [];
    },
  },
});

export const { setClients } = clientsSlice.actions;
export default clientsSlice.reducer;
