import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Note } from '@shared/schema';

interface NotesState {
  notes: Note[];
}

const initialState: NotesState = {
  notes: [
    {
      id: 'note-1',
      projectId: 'test-project-1',
      type: 'ai',
      title: 'Low CTR on Campaign Alpha',
      description: 'Campaign Alpha shows declining CTR over the last 7 days. Consider refreshing ad creative or adjusting targeting.',
      priority: 'high',
      status: 'pending',
      relatedTo: [
        { type: 'campaign', id: 'camp1', name: 'Campaign Alpha' },
        { type: 'ad', id: 'ad1', name: 'Ad Creative A1' },
      ],
      tags: ['performance', 'ctr', 'optimization'],
      createdBy: 'AI System',
      createdAt: new Date('2025-10-10').toISOString(),
      updatedAt: new Date('2025-10-10').toISOString(),
      pinned: true,
      aiInsights: {
        confidence: 85,
        dataPeriod: 'Last 7 days',
        keyMetrics: [
          { name: 'CTR', value: '2.3%', change: '-15%' },
          { name: 'Impressions', value: '45.2K', change: '+5%' },
        ],
        suggestedAction: 'Test new ad creative variations',
      },
    },
    {
      id: 'note-2',
      projectId: 'test-project-1',
      type: 'user',
      title: 'Q4 Budget Increase Approved',
      description: 'Budget for Campaign Beta increased by 20% for Q4. Focus on high-performing ad sets.',
      priority: 'medium',
      status: 'in_progress',
      relatedTo: [
        { type: 'campaign', id: 'camp2', name: 'Campaign Beta' },
      ],
      tags: ['budget', 'q4', 'planning'],
      createdBy: 'Marketing Team',
      createdAt: new Date('2025-10-09').toISOString(),
      updatedAt: new Date('2025-10-09').toISOString(),
      pinned: false,
    },
    {
      id: 'note-3',
      projectId: 'test-project-1',
      type: 'ai',
      title: 'High CPC Alert on Ad Set 3',
      description: 'Cost per click is 35% above account average. Review audience targeting and bid strategy.',
      priority: 'high',
      status: 'pending',
      relatedTo: [
        { type: 'adset', id: 'adset3', name: 'Ad Set 3' },
        { type: 'campaign', id: 'camp3', name: 'Campaign Gamma' },
      ],
      tags: ['cost', 'cpc', 'targeting'],
      createdBy: 'AI System',
      createdAt: new Date('2025-10-08').toISOString(),
      updatedAt: new Date('2025-10-08').toISOString(),
      pinned: false,
      aiInsights: {
        confidence: 78,
        dataPeriod: 'Last 3 days',
        keyMetrics: [
          { name: 'CPC', value: '$1.85', change: '+35%' },
          { name: 'CTR', value: '1.8%', change: '-8%' },
        ],
        suggestedAction: 'Narrow audience targeting or adjust bids',
      },
    },
    {
      id: 'note-4',
      projectId: 'test-project-1',
      type: 'user',
      title: 'Creative Refresh Scheduled',
      description: 'New creative assets ready for Campaign Alpha. Schedule A/B test for next week.',
      priority: 'low',
      status: 'completed',
      relatedTo: [
        { type: 'campaign', id: 'camp1', name: 'Campaign Alpha' },
        { type: 'creative', id: 'cr1', name: 'Creative Set A' },
        { type: 'creative', id: 'cr2', name: 'Creative Set B' },
      ],
      tags: ['creative', 'ab-test', 'design'],
      createdBy: 'Creative Team',
      createdAt: new Date('2025-10-07').toISOString(),
      updatedAt: new Date('2025-10-11').toISOString(),
      pinned: false,
    },
    {
      id: 'note-5',
      projectId: 'test-project-1',
      type: 'ai',
      title: 'Strong Conversion Performance Detected',
      description: 'Ad Set 2 shows exceptional conversion rates. Consider scaling budget allocation.',
      priority: 'medium',
      status: 'in_progress',
      relatedTo: [
        { type: 'adset', id: 'adset2', name: 'Ad Set 2' },
        { type: 'campaign', id: 'camp2', name: 'Campaign Beta' },
      ],
      tags: ['performance', 'conversions', 'scaling'],
      createdBy: 'AI System',
      createdAt: new Date('2025-10-06').toISOString(),
      updatedAt: new Date('2025-10-10').toISOString(),
      pinned: false,
      aiInsights: {
        confidence: 92,
        dataPeriod: 'Last 14 days',
        keyMetrics: [
          { name: 'Conversion Rate', value: '8.5%', change: '+42%' },
          { name: 'ROAS', value: '4.2x', change: '+28%' },
        ],
        suggestedAction: 'Increase budget by 30-50%',
      },
    },
  ],
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: (state, action: PayloadAction<Note>) => {
      state.notes.push(action.payload);
    },
    updateNote: (
      state,
      action: PayloadAction<{
        projectId: string;
        noteId: string;
        updates: Partial<Omit<Note, 'id' | 'projectId' | 'createdAt'>>;
      }>
    ) => {
      const { projectId, noteId, updates } = action.payload;
      const note = state.notes.find(
        (n) => n.id === noteId && n.projectId === projectId
      );
      if (note) {
        Object.assign(note, updates, { updatedAt: new Date().toISOString() });
      }
    },
    deleteNote: (
      state,
      action: PayloadAction<{ projectId: string; noteId: string }>
    ) => {
      const { projectId, noteId } = action.payload;
      state.notes = state.notes.filter(
        (n) => !(n.id === noteId && n.projectId === projectId)
      );
    },
    toggleNotePin: (
      state,
      action: PayloadAction<{ projectId: string; noteId: string }>
    ) => {
      const { projectId, noteId } = action.payload;
      const note = state.notes.find(
        (n) => n.id === noteId && n.projectId === projectId
      );
      if (note) {
        note.pinned = !note.pinned;
        note.updatedAt = new Date().toISOString();
      }
    },
    duplicateNote: (
      state,
      action: PayloadAction<{ projectId: string; noteId: string }>
    ) => {
      const { projectId, noteId } = action.payload;
      const originalNote = state.notes.find(
        (n) => n.id === noteId && n.projectId === projectId
      );
      if (originalNote) {
        const duplicatedNote: Note = {
          ...originalNote,
          id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          title: `${originalNote.title} (Copy)`,
          pinned: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        state.notes.push(duplicatedNote);
      }
    },
  },
});

export const {
  addNote,
  updateNote,
  deleteNote,
  toggleNotePin,
  duplicateNote,
} = notesSlice.actions;

export default notesSlice.reducer;
