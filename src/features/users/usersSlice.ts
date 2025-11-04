import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as api from './usersAPI';
import { User } from './types';
import axios from 'axios';
import { toast } from 'react-toastify'

export const loadUsers = createAsyncThunk('users/load', async () => {
  const res = await api.fetchUsers();
  return res.data as User[];
});

 export const loadUser = createAsyncThunk('users/loadOne', async (id: string) => {
  const res = await api.fetchUser(id);
  return res.data as User;
});

// Base API URL
const API_URL = "http://localhost:4000/users";

// CREATE USER
export const createUser = createAsyncThunk(
  "users/createUser",
  async (user: Omit<User, "id">, { rejectWithValue }) => {
    try {
      const response = await axios.post<User>(API_URL, user);
      toast.success("User created successfully!");
      return response.data;
    } catch (err: any) {
      toast.error("Failed to create user!");
      return rejectWithValue(err.response.data);
    }
  }
);


export const addUser = createAsyncThunk('users/add', async (payload: Omit<User,'id'>) => {
  const res = await api.createUser(payload);
  return res.data as User;
});

export const editUser = createAsyncThunk('users/edit', async ({id, patch}:{id:string;patch:Partial<User>}) => {
  const res = await api.updateUser(id, patch);
  return res.data as User;
});

export const removeUser = createAsyncThunk('users/remove', async (id: string) => {
  await api.deleteUser(id);
  return id;
});

export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (id: string, { rejectWithValue }) => {
    try {
      await axios.delete(`http://localhost:4000/users/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);



type State = { items: User[]; loading: boolean; selected?: User | null };
const initialState: State = { items: [], loading: false, selected: null };
const State = {items: [] as User[],loading: false,selectedUser: null as User | null,};

const slice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSelected(state, action: PayloadAction<User | null>){ state.selected = action.payload }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (s)=> { s.loading = true })
      .addCase(loadUsers.fulfilled, (s, a)=> { s.loading = false; s.items = a.payload })
      .addCase(loadUsers.rejected, (s)=> { s.loading = false })

      .addCase(addUser.fulfilled, (s, a)=> { s.items.push(a.payload) })
      .addCase(editUser.fulfilled, (s, a)=> {
        const idx = s.items.findIndex(u=>u.id === a.payload.id)
        if (idx !== -1) s.items[idx] = a.payload
      })
      .addCase(removeUser.fulfilled, (s, a)=> { s.items = s.items.filter(u=>u.id !== a.payload) })

      .addCase(loadUser.fulfilled,(s,a)=>{ s.selected = a.payload })
  }
});

interface UsersState {
  items: User[];
  loading: boolean;
  selectedUser: User | null;
}

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(createUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createUser.fulfilled, (state, action) => {
      state.loading = false;
      state.items.push(action.payload);
    });
    builder.addCase(createUser.rejected, (state) => {
      state.loading = false;
    });
  },
});





const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // DELETE
    builder.addCase(deleteUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(deleteUser.fulfilled, (state, action) => {
      state.loading = false;
      state.items = state.items.filter((user) => user.id !== action.payload);
      toast.success('User deleted successfully!');
    });
    builder.addCase(deleteUser.rejected, (state) => {
      state.loading = false;
      toast.error('Failed to delete user!');
    });
  },
});

export const { setSelected } = slice.actions;
export default slice.reducer;


