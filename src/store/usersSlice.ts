import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { User } from "../types/User";
import { toast } from "react-toastify";

// API base
const API_URL = "http://localhost:4000/users";

// ------------------ THUNKS ------------------

// Fetch all users
export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await axios.get<User[]>(API_URL);
  return response.data;
});

// Fetch single user
export const fetchUserById = createAsyncThunk("users/fetchUserById", async (id: string) => {
  const response = await axios.get<User>(`${API_URL}/${id}`);
  return response.data;
});

// Create new user
export const createUser = createAsyncThunk("users/createUser", async (user: Omit<User, "id">) => {
  const response = await axios.post<User>(API_URL, user);
  toast.success("User created successfully!");
  return response.data;
});

// Update user
export const updateUser = createAsyncThunk("users/updateUser", async ({ id, data }: { id: string; data: Partial<User> }) => {
  const response = await axios.patch<User>(`${API_URL}/${id}`, data);
  toast.success("User updated successfully!");
  return response.data;
});

// Delete user
export const deleteUser = createAsyncThunk("users/deleteUser", async (id: string) => {
  await axios.delete(`${API_URL}/${id}`);
  toast.success("User deleted successfully!");
  return id;
});

// ------------------ SLICE ------------------

interface UsersState {
  items: User[];
  loading: boolean;
  selectedUser: User | null;
}

const initialState: UsersState = {
  items: [],
  loading: false,
  selectedUser: null,
};

export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // fetch all users
    builder.addCase(fetchUsers.pending, (state) => { state.loading = true; });
    builder.addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; });
    builder.addCase(fetchUsers.rejected, (state) => { state.loading = false; });

    // fetch single user
    builder.addCase(fetchUserById.pending, (state) => { state.loading = true; });
    builder.addCase(fetchUserById.fulfilled, (state, action) => { state.loading = false; state.selectedUser = action.payload; });
    builder.addCase(fetchUserById.rejected, (state) => { state.loading = false; });

    // create user
    builder.addCase(createUser.pending, (state) => { state.loading = true; });
    builder.addCase(createUser.fulfilled, (state, action) => { state.loading = false; state.items.push(action.payload); });
    builder.addCase(createUser.rejected, (state) => { state.loading = true; toast.error("Failed to create user!"); });

    // update user
    builder.addCase(updateUser.pending, (state) => { state.loading = true; });
    builder.addCase(updateUser.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.items.findIndex(u => u.id === action.payload.id);
      if (index >= 0) state.items[index] = action.payload;
      if (state.selectedUser?.id === action.payload.id) state.selectedUser = action.payload;
    });
    builder.addCase(updateUser.rejected, (state) => { state.loading = false; toast.error("Failed to update user!"); });

    // delete user
    builder.addCase(deleteUser.pending, (state) => { state.loading = true; });
    builder.addCase(deleteUser.fulfilled, (state, action) => {
      state.loading = false;
      state.items = state.items.filter(u => u.id !== action.payload);
      if (state.selectedUser?.id === action.payload) state.selectedUser = null;
    });
    builder.addCase(deleteUser.rejected, (state) => { state.loading = false; toast.error("Failed to delete user!"); });
  },
});

export default usersSlice.reducer;
