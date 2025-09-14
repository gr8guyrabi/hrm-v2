// import { createAsyncThunk } from '@reduxjs/toolkit';
// import {
//   fetchUsers as fetchUsersAPI,
//   createUser as createUserAPI,
//   deleteUser as deleteUserAPI,
// } from '@/features/users/services/userService';

// // Async thunks
// export const fetchUsers = createAsyncThunk(
//   'users/fetchUsers',
//   async (page = 1, thunkAPI) => {
//     try {
//       const data = await fetchUsersAPI(page);
//       return data;
//     } catch (err: unknown) {
//       if (err instanceof Error) {
//         return thunkAPI.rejectWithValue((err as Error).message);
//       }
//       // Handle other types of errors
//     }
//   }
// );

// export const createUser = createAsyncThunk(
//   'users/createUser',
//   async (user: { email: string }, thunkAPI) => {
//     try {
//       const data = await createUserAPI(user);
//       return data;
//     } catch (err: unknown) {
//       if (err instanceof Error) {
//         return thunkAPI.rejectWithValue((err as Error).message);
//       }
//       // Handle other types of errors
//     }
//   }
// );

// export const deleteUser = createAsyncThunk(
//   'users/deleteUser',
//   async (id: number, thunkAPI) => {
//     try {
//       await deleteUserAPI(id);
//       return id;
//     } catch (err: unknown) {
//       if (err instanceof Error) {
//         return thunkAPI.rejectWithValue((err as Error).message);
//       }
//       // Handle other types of errors
//     }
//   }
// );
