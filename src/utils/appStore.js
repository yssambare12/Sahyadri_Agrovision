import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import gptReducers from "./gptSlice";
import configReducer from "./configSlice";

const appStore = configureStore({
  reducer: {
    user: userReducer,
    gpt: gptReducers,
    config: configReducer,
  },
});

export default appStore;
