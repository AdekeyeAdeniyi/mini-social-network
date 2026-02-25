import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API, { setToken } from "../api";

const token = localStorage.getItem("token");
if (token) setToken(token);

export const register = createAsyncThunk("auth/register", async (data) => {
  const res = await API.post("/auth/local/register", data);
  return res.data;
});

export const login = createAsyncThunk("auth/login", async (data) => {
  const res = await API.post("/auth/local", data);
  return res.data;
});

export const fetchMe = createAsyncThunk("auth/me", async () => {
  const res = await API.get("/users/me");
  return res.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: token || null },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      setToken(null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.fulfilled, (state, action) => {
        state.token = action.payload.jwt;
        localStorage.setItem("token", action.payload.jwt);
        setToken(action.payload.jwt);
      })
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.jwt;
        localStorage.setItem("token", action.payload.jwt);
        setToken(action.payload.jwt);
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
