import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PixelEvent {
  event: string;
  tz: string;
  status: 'active' | 'inactive' | 'paused';
  inUse: boolean;
  integration: string;
  quality: number;
  total: number;
}

export interface Pixel {
  pixel_id: string;
  name: string;
  datasets: number;
  created_time: string;
  updatedAt: string;
  events?: PixelEvent[];
}

export interface DatasetInfo {
  id: string;
  icon: string;
  label: string;
  value: string;
  isLink?: boolean;
  status?: 'active' | 'inactive' | null;
}

interface PixelsState {
  pixels: Pixel[];
  datasetInfo: DatasetInfo[];
  lastSync: string | null;
}

const initialState: PixelsState = {
  pixels: [
    { pixel_id: '123456789012345', name: 'Main Website Pixel', datasets: 2, created_time: 'Jan 15, 2024', updatedAt: '5 minutes ago' },
    { pixel_id: '987654321098765', name: 'Landing Page Pixel', datasets: 1, created_time: 'Feb 20, 2024', updatedAt: '1 hour ago' },
    { pixel_id: '456789123456789', name: 'Shop Pixel', datasets: 3, created_time: 'Mar 10, 2024', updatedAt: '2 days ago' },
  ],
  datasetInfo: [],
  lastSync: null,
};

const pixelsSlice = createSlice({
  name: 'pixels',
  initialState,
  reducers: {
    setPixels: (state, action: PayloadAction<Pixel[]>) => {
      state.pixels = action.payload;
      state.lastSync = new Date().toISOString();
    },
    addPixel: (state, action: PayloadAction<Pixel>) => {
      state.pixels.push(action.payload);
    },
    updatePixel: (state, action: PayloadAction<{ pixel_id: string; updates: Partial<Pixel> }>) => {
      const index = state.pixels.findIndex(p => p.pixel_id === action.payload.pixel_id);
      if (index !== -1) {
        state.pixels[index] = { ...state.pixels[index], ...action.payload.updates };
      }
    },
    deletePixel: (state, action: PayloadAction<string>) => {
      state.pixels = state.pixels.filter(p => p.pixel_id !== action.payload);
    },
    setDatasetInfo: (state, action: PayloadAction<DatasetInfo[]>) => {
      state.datasetInfo = action.payload;
    },
    updateDatasetInfo: (state, action: PayloadAction<{ id: string; updates: Partial<DatasetInfo> }>) => {
      const index = state.datasetInfo.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.datasetInfo[index] = { ...state.datasetInfo[index], ...action.payload.updates };
      }
    },
    syncPixels: (state) => {
      state.lastSync = new Date().toISOString();
    },
  },
});

export const {
  setPixels,
  addPixel,
  updatePixel,
  deletePixel,
  setDatasetInfo,
  updateDatasetInfo,
  syncPixels,
} = pixelsSlice.actions;

export default pixelsSlice.reducer;
