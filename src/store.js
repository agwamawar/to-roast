// Zustand store for global state management
// Import Zustand
import { create } from 'zustand'

// Plain JS objects to represent TypeScript-like interfaces (shape examples)
export const ProjectShape = {
  id: '',
  name: '',
  description: undefined, // optional
  status: 'active', // one of: 'active' | 'completed' | 'failed'
  deadline: undefined, // Date | undefined
}

export const CoachShape = {
  id: '',
  name: '',
  imageUrl: '',
  roastStyle: 'savage', // one of: 'savage' | 'humorous' | 'encouraging'
}

export const RoastEventShape = {
  id: '',
  coachId: '',
  projectId: undefined, // optional
  message: '',
  createdAt: new Date(),
}

export const VoiceShape = {
  id: '',
  name: '',
  type: 'preset', // one of: 'design' | 'clone' | 'preset'
  description: undefined, // string | undefined, used for design prompts
  settings: {
    pitch: undefined, // number | undefined
    tone: undefined, // string | undefined
    aggressiveness: undefined, // number | undefined
    mockery: undefined, // number | undefined
    vulgarity: undefined, // number | undefined
  },
  cloneSampleUrl: undefined, // string | undefined
}

// Store definition
// - projects: list + CRUD
// - coaches: list + CRUD
// - roasts: list + ability to add
// - user: basic object with name and onboardingComplete
export const useStore = create((set, get) => ({
  // Projects slice
  projects: [],
  addProject: (project) =>
    set((state) => ({ projects: [...state.projects, { ...project }] })),
  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    })),
  deleteProject: (id) =>
    set((state) => ({ projects: state.projects.filter((p) => p.id !== id) })),
  setProjects: (projects) => set({ projects: [...projects] }),

  // Coaches slice
  coaches: [],
  addCoach: (coach) =>
    set((state) => ({ coaches: [...state.coaches, { ...coach }] })),
  updateCoach: (id, updates) =>
    set((state) => ({
      coaches: state.coaches.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    })),
  deleteCoach: (id) =>
    set((state) => ({ coaches: state.coaches.filter((c) => c.id !== id) })),
  setCoaches: (coaches) => set({ coaches: [...coaches] }),

  // Voices slice
  voices: [],
  addVoice: (profile) =>
    set((state) => ({ voices: [...state.voices, { ...profile }] })),
  removeVoice: (id) =>
    set((state) => ({ voices: state.voices.filter((v) => v.id !== id) })),
  updateVoiceSettings: (id, newSettings) =>
    set((state) => ({
      voices: state.voices.map((v) =>
        v.id === id
          ? { ...v, settings: { ...(v.settings || {}), ...(newSettings || {}) } }
          : v
      ),
    })),

  // Roasts slice
  roasts: [],
  addRoast: (roastEvent) =>
    set((state) => ({ roasts: [...state.roasts, { ...roastEvent }] })),
  setRoasts: (roasts) => set({ roasts: [...roasts] }),

  // User slice
  user: {
    name: '',
    onboardingComplete: false,
  },
  setUser: (user) => set({ user: { ...user } }),
  updateUser: (updates) => set((state) => ({ user: { ...state.user, ...updates } })),
  completeOnboarding: () => set((state) => ({ user: { ...state.user, onboardingComplete: true } })),
}));

export default useStore
