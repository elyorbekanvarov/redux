import { createSlice } from "@reduxjs/toolkit";
import { images } from "../../../data/mockData";
const initialState = {
  images,
};
export const imageSlice = createSlice({
  name: "images",
  initialState,
  reducers: {
    addLike: (state, { payload }) => {
      state.images = state.images.map((item) => {
        if (item.id === payload) {
          return { ...item, liked: !item.liked };
        } else {
          return item;
        }
      });
    },
    addDown: (state, { payload }) => {
      state.images = state.images.map((item) => {
        if (item.id === payload) {
          return { ...item, downloaded: item.downloaded };
        } else {
          return item;
        }
      });
    },
  },
});
export const { addLike, addDown } = imageSlice.actions;
export default imageSlice.reducer;
