import { configureStore } from '@reduxjs/toolkit'
import blogReducer from '../slices/blogSlice'
import themeReducer from '../slices/themeSlice'
export const store = configureStore({
  reducer: {
    blog: blogReducer,
    theme: themeReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch