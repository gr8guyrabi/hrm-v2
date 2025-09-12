import { configureStore } from '@reduxjs/toolkit';
import userReducer from '@/features/users/reducer/userSlice';
import authReducer from '@/features/auth/reducer/authSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    auth: authReducer,
  },
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
