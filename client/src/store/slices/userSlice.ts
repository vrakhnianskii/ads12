import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  language: 'en' | 'ru';
  notifications: boolean;
  emailNotifications: boolean;
  timezone: string;
}

export interface User {
  id: string;
  username: string;
  email?: string;
  avatarUrl?: string;
  settings: UserSettings;
}

interface UserState {
  currentUser: User | null;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  currentUser: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
      state.isAuthenticated = true;
    },
    updateUserSettings: (state, action: PayloadAction<Partial<UserSettings>>) => {
      if (state.currentUser) {
        state.currentUser.settings = { ...state.currentUser.settings, ...action.payload };
      }
    },
    updateUserProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  setUser,
  updateUserSettings,
  updateUserProfile,
  logout,
} = userSlice.actions;

export default userSlice.reducer;
