import { createSlice } from "@reduxjs/toolkit";
import { images } from "../../../data/mockData";
const initialState = {
  images,
};
export const imageSlice = createSlice({
  name: "images",
  initialState,
  reducers: {
    deleteImage: (state, { payload }) => {},
  },
});
export const { deleteImage } = imageSlice.actions;
export default imageSlice.reducer;
