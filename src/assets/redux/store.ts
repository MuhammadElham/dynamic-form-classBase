import { configureStore } from '@reduxjs/toolkit'
import webConfigReducer from "./webConfigSlice.ts";


export const store = configureStore({
  reducer: {
    webConfig: webConfigReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch