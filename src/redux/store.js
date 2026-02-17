import { configureStore } from "@reduxjs/toolkit";
import imagesReducer from "./features/images/imageSlice";
import themeReducer from "./features/theme/themeSlice";
export const store = configureStore({
  reducer: {
    images: imagesReducer,
    theme: themeReducer,
  },
});
