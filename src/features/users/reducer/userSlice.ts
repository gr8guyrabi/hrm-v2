// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { createUser, deleteUser, fetchUsers } from './userAction';

// interface User {
//   id: number;
//   email: string;
// }

// interface UsersState {
//   list: User[];
//   loading: boolean;
//   error: string | null;
// }

// const initialState: UsersState = {
//   list: [],
//   loading: false,
//   error: null,
// };

// export const usersSlice = createSlice({
//   name: 'users',
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     // fetchUsers
//     builder.addCase(fetchUsers.pending, (state) => {
//       state.loading = true;
//       state.error = null;
//     });
//     builder.addCase(
//       fetchUsers.fulfilled,
//       (state, action: PayloadAction<User[]>) => {
//         state.loading = false;
//         state.list = action.payload;
//       }
//     );
//     builder.addCase(fetchUsers.rejected, (state, action) => {
//       state.loading = false;
//       state.error = action.payload as string;
//     });

//     // createUser
//     builder.addCase(
//       createUser.fulfilled,
//       (state, action: PayloadAction<User>) => {
//         state.list.push(action.payload);
//       }
//     );

//     // deleteUser
//     builder.addCase(
//       deleteUser.fulfilled,
//       (state, action: PayloadAction<number>) => {
//         state.list = state.list.filter((u) => u.id !== action.payload);
//       }
//     );
//   },
// });

// export default usersSlice.reducer;
