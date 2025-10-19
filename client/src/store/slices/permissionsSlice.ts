import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PermissionGroup {
  id: string;
  title: string;
  description: string;
  permissions: string[];
  enabled: boolean;
  beta?: boolean;
  token?: string;
  connectedAt?: string;
}

interface PermissionsState {
  groups: PermissionGroup[];
}

const initialState: PermissionsState = {
  groups: [
    {
      id: "ads-insights",
      title: "Ads Insights",
      description: "",
      permissions: ["ads_read", "ads_management", "basic_insights"],
      enabled: false,
    },
    {
      id: "ecommerce",
      title: "E-commerce",
      description: "",
      permissions: ["commerce_account_read_orders", "commerce_account_read_reports", "commerce_account_read_settings", "catalog_management"],
      enabled: false,
      beta: true,
    },
  ],
};

const permissionsSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    setPermissionGroups: (state, action: PayloadAction<PermissionGroup[]>) => {
      state.groups = action.payload;
    },
    togglePermissionGroup: (state, action: PayloadAction<string>) => {
      const group = state.groups.find(g => g.id === action.payload);
      if (group) {
        group.enabled = !group.enabled;
      }
    },
    updatePermissionGroup: (state, action: PayloadAction<{ id: string; updates: Partial<PermissionGroup> }>) => {
      const index = state.groups.findIndex(g => g.id === action.payload.id);
      if (index !== -1) {
        state.groups[index] = { ...state.groups[index], ...action.payload.updates };
      }
    },
    connectPermissionGroup: (state, action: PayloadAction<{ id: string; token: string }>) => {
      const group = state.groups.find(g => g.id === action.payload.id);
      if (group) {
        group.enabled = true;
        group.token = action.payload.token;
        group.connectedAt = new Date().toISOString();
      }
    },
    disconnectPermissionGroup: (state, action: PayloadAction<string>) => {
      const group = state.groups.find(g => g.id === action.payload);
      if (group) {
        group.enabled = false;
        delete group.token;
        delete group.connectedAt;
      }
    },
  },
});

export const {
  setPermissionGroups,
  togglePermissionGroup,
  updatePermissionGroup,
  connectPermissionGroup,
  disconnectPermissionGroup,
} = permissionsSlice.actions;

export default permissionsSlice.reducer;
