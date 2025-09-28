import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
  users: [], // Lưu trữ danh sách user đã đăng ký
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: (state, action) => {
      const { email, password } = action.payload;
      const existingUser = state.users.find(user => user.email === email);
      
      if (existingUser) {
        throw new Error('Email đã được sử dụng');
      }
      
      const newUser = {
        id: Date.now().toString(),
        email,
        password, // Trong thực tế nên hash password
        createdAt: new Date().toISOString(),
      };
      
      state.users.push(newUser);
      state.user = newUser;
      state.isAuthenticated = true;
    },
    login: (state, action) => {
      const { email, password } = action.payload;
      const user = state.users.find(user => user.email === email && user.password === password);
      
      if (!user) {
        throw new Error('Email hoặc mật khẩu không đúng');
      }
      
      state.user = user;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;

