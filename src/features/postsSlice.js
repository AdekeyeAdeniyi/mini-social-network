import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api";

export const fetchPosts = createAsyncThunk("posts/fetch", async () => {
  const res = await API.get("/posts?populate=user&sort=createdAt:desc");
  return res.data.data;
});

export const createPost = createAsyncThunk("posts/create", async (data) => {
  const res = await API.post("/posts", { data });
  return res.data.data;
});

export const likePost = createAsyncThunk("posts/like", async ({ post, userId }) => {
  const likes = post.attributes.like || 0;
  const users = post.attributes.users_likes || [];
  const liked = users.includes(userId);

  const res = await API.put(`/posts/${post.id}`, {
    data: {
      like: liked ? likes - 1 : likes + 1,
      users_likes: liked ? users.filter((id) => id !== userId) : [...users, userId],
    },
  });
  return res.data.data;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: { list: [] },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const index = state.list.findIndex((p) => p.id === action.payload.id);
        state.list[index] = action.payload;
      });
  },
});

export default postsSlice.reducer;
