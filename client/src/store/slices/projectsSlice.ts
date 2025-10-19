import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ProjectStatus = 'not_started' | 'in_progress' | 'completed' | 'on_hold';

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  pinned?: boolean;
  tags?: string[];
  status?: ProjectStatus;
}

interface ProjectsState {
  projects: Project[];
  currentProjectId: string | null;
}

const initialState: ProjectsState = {
  projects: [
    {
      id: 'test-project-1',
      name: 'Facebook Ads Demo',
      description: 'Demo project with test data',
      createdAt: new Date().toISOString(),
      pinned: true,
      tags: ['demo', 'test'],
      status: 'in_progress',
    }
  ],
  currentProjectId: 'test-project-1',
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setProjects: (state, action: PayloadAction<Project[]>) => {
      state.projects = action.payload;
    },
    addProject: (state, action: PayloadAction<Project>) => {
      state.projects.push(action.payload);
    },
    updateProject: (state, action: PayloadAction<{ id: string; updates: Partial<Project> }>) => {
      const index = state.projects.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.projects[index] = { ...state.projects[index], ...action.payload.updates };
      }
    },
    deleteProject: (state, action: PayloadAction<string>) => {
      state.projects = state.projects.filter(p => p.id !== action.payload);
      if (state.currentProjectId === action.payload) {
        state.currentProjectId = null;
      }
    },
    setCurrentProject: (state, action: PayloadAction<string | null>) => {
      state.currentProjectId = action.payload;
    },
    toggleProjectPin: (state, action: PayloadAction<string>) => {
      const project = state.projects.find(p => p.id === action.payload);
      if (project) {
        project.pinned = !(project.pinned ?? false);
      }
    },
    cloneProject: (state, action: PayloadAction<string>) => {
      const projectToClone = state.projects.find(p => p.id === action.payload);
      if (projectToClone) {
        const newProject: Project = {
          ...projectToClone,
          id: `proj-${Date.now()}`,
          name: `${projectToClone.name} (Clone)`,
          createdAt: new Date().toISOString(),
          pinned: false,
        };
        state.projects.unshift(newProject);
      }
    },
    updateProjectTags: (state, action: PayloadAction<{ id: string; tags: string[] }>) => {
      const project = state.projects.find(p => p.id === action.payload.id);
      if (project) {
        project.tags = action.payload.tags;
      }
    },
    updateProjectStatus: (state, action: PayloadAction<{ id: string; status: ProjectStatus }>) => {
      const project = state.projects.find(p => p.id === action.payload.id);
      if (project) {
        project.status = action.payload.status;
      }
    },
  },
});

export const {
  setProjects,
  addProject,
  updateProject,
  deleteProject,
  setCurrentProject,
  toggleProjectPin,
  cloneProject,
  updateProjectTags,
  updateProjectStatus,
} = projectsSlice.actions;

export default projectsSlice.reducer;
