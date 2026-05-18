import { configureStore } from '@reduxjs/toolkit'

import userSlice from './user/userSlice'
import authorsSlice from './authors/authorsSlice'
import coursesSlice from './courses/coursesSlice'

export const store = configureStore({
  reducer: {
    user: userSlice,
    authors: authorsSlice,
    courses: coursesSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;