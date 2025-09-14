import { createAsyncThunk } from '@reduxjs/toolkit';

import { login as loginAPI } from '@/features/auth/services/authServices';

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string }, thunkAPI) => {
    try {
      const data = await loginAPI(credentials);
      return data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        return thunkAPI.rejectWithValue((err as Error).message);
      }
      // Handle other types of errors
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
  try {
    return null;
  } catch (err: unknown) {
    if (err instanceof Error) {
      return thunkAPI.rejectWithValue((err as Error).message);
    }
    // Handle other types of errors
  }
});

export const register = createAsyncThunk(
  'auth/register',
  async (credentials: { email: string; password: string }, thunkAPI) => {
    try {
      const data = await loginAPI(credentials);
      return data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        return thunkAPI.rejectWithValue((err as Error).message);
      }
      // Handle other types of errors
    }
  }
);

export const update = createAsyncThunk(
  'auth/update',
  async (credentials: { email: string; password: string }, thunkAPI) => {
    try {
      const data = await loginAPI(credentials);
      return data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        return thunkAPI.rejectWithValue((err as Error).message);
      }
      // Handle other types of errors
    }
  }
);

export const remove = createAsyncThunk('auth/remove', async (_, thunkAPI) => {
  try {
    return null;
  } catch (err: unknown) {
    if (err instanceof Error) {
      return thunkAPI.rejectWithValue((err as Error).message);
    }
    // Handle other types of errors
  }
});

export const reset = createAsyncThunk('auth/reset', async (_, thunkAPI) => {
  try {
    return null;
  } catch (err: unknown) {
    if (err instanceof Error) {
      return thunkAPI.rejectWithValue((err as Error).message);
    }
    // Handle other types of errors
  }
});

export const verify = createAsyncThunk('auth/verify', async (_, thunkAPI) => {
  try {
    return null;
  } catch (err: unknown) {
    if (err instanceof Error) {
      return thunkAPI.rejectWithValue((err as Error).message);
    }
    // Handle other types of errors
  }
});

export const refresh = createAsyncThunk('auth/refresh', async (_, thunkAPI) => {
  try {
    return null;
  } catch (err: unknown) {
    if (err instanceof Error) {
      return thunkAPI.rejectWithValue((err as Error).message);
    }
    // Handle other types of errors
  }
});
