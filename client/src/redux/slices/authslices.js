import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'




const initialState = {
  user: null,
  token:localStorage.getItem('token') || null,
  isAuthenticated: false,
  loading: true, // Vital for preventing "flicker" on refresh
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const {user,token}=action.payload
      state.user = user;
      state.token=token || state.token
      state.isAuthenticated = true;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    
  },
});


export const { setCredentials, logout, setLoading } = authSlice.actions;
export const authreducer= authSlice.reducer;