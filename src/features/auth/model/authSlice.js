import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { session } from './session';

// ---------- Async actions (thunks) ----------
// Each thunk automatically dispatches three actions:
//   auth/login/pending -> auth/login/fulfilled  or  auth/login/rejected

export const login = createAsyncThunk('auth/login', async ({ email, password }) => {
  const user = await authApi.login(email, password);
  session.save(user);
  return user;
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async ({ userId, changes }) => {
  const user = await authApi.updateProfile(userId, changes);
  session.save(user);
  return user;
});

// ---------- Slice: state + reducers ----------

const initialState = {
  user: session.load(), // null when nobody is logged in
  status: 'idle', // status of the login request: idle | loading | succeeded | failed
  error: null,
  profileStatus: 'idle', // status of the profile update request
  profileError: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loggedOut(state) {
      state.user = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // login
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // update profile
      .addCase(updateProfile.pending, (state) => {
        state.profileStatus = 'loading';
        state.profileError = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profileStatus = 'succeeded';
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.profileStatus = 'failed';
        state.profileError = action.error.message;
      });
  },
});

export const { loggedOut } = authSlice.actions;
export const authReducer = authSlice.reducer;

// Logout = side effect (clear storage) + plain action.
// Side effects stay out of the reducer, so the reducer remains pure.
export const logout = () => (dispatch) => {
  session.clear();
  dispatch(loggedOut());
};
