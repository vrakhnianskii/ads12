import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AdAccount {
  id: string;
  name: string;
  currency: string;
  status: 'active' | 'inactive' | 'paused';
  spendCap: string;
  balance: string;
  updatedAt: string;
  campaigns: number;
  activeCampaigns: number;
}

interface AccountsState {
  accounts: AdAccount[];
  isConnected: boolean;
  lastSync: string | null;
}

const initialState: AccountsState = {
  accounts: [
    {
      id: 'act_123456789',
      name: 'Main Ad Account',
      currency: 'USD',
      status: 'active',
      spendCap: '$10,000',
      balance: '$2,450.50',
      updatedAt: '2 minutes ago',
      campaigns: 12,
      activeCampaigns: 8
    },
    {
      id: 'act_987654321',
      name: 'Test Account',
      currency: 'EUR',
      status: 'inactive',
      spendCap: '€5,000',
      balance: '€850.00',
      updatedAt: '15 minutes ago',
      campaigns: 5,
      activeCampaigns: 2
    },
  ],
  isConnected: false,
  lastSync: null,
};

const accountsSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {
    setAccounts: (state, action: PayloadAction<AdAccount[]>) => {
      state.accounts = action.payload;
      state.lastSync = new Date().toISOString();
    },
    addAccount: (state, action: PayloadAction<AdAccount>) => {
      state.accounts.push(action.payload);
    },
    updateAccount: (state, action: PayloadAction<{ id: string; updates: Partial<AdAccount> }>) => {
      const index = state.accounts.findIndex(acc => acc.id === action.payload.id);
      if (index !== -1) {
        state.accounts[index] = { ...state.accounts[index], ...action.payload.updates };
      }
    },
    deleteAccount: (state, action: PayloadAction<string>) => {
      state.accounts = state.accounts.filter(acc => acc.id !== action.payload);
    },
    setConnectionStatus: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    syncAccounts: (state) => {
      state.lastSync = new Date().toISOString();
    },
  },
});

export const {
  setAccounts,
  addAccount,
  updateAccount,
  deleteAccount,
  setConnectionStatus,
  syncAccounts,
} = accountsSlice.actions;

export default accountsSlice.reducer;
