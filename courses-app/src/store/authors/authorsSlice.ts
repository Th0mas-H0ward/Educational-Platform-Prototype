import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Authors } from "@/models";

const authorsInitialState: Authors[] = [];

const authorsSlice = createSlice({
  name: 'authors',
  initialState: authorsInitialState,
  reducers: {
    setAuthors: (_, action: PayloadAction<Authors[]>) => {
      return action.payload; 
    },
    addAuthor: (state, action: PayloadAction<Authors>) => {
      state.push(action.payload); 
    },
  }
});

export const { setAuthors, addAuthor } = authorsSlice.actions;
export default authorsSlice.reducer;