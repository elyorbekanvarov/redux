import { createSlice } from "@reduxjs/toolkit";
let initialState = {
  mode: localStorage.getItem("mode") || "light",
};
export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      localStorage.setItem("mode", state.mode);
    },
  },
});
export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
