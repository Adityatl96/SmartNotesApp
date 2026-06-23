import AsyncStorage from "@react-native-async-storage/async-storage";
import { v4 as uuidv4 } from "uuid";
import { create } from "zustand";

export type Mood = "urgent" | "normal" | "chill";

export interface Note {
  id: string;
  title: string;
  body: string;
  mood: Mood;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NotesStore {
  notes: Note[];
  searchQuery: string;
  moodFilter: Mood | "all";
  addNote: (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  archiveNote: (id: string) => void;
  restoreNote: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setMoodFilter: (mood: Mood | "all") => void;
  loadNotes: () => Promise<void>;
  clearAll: () => Promise<void>;
}

const STORAGE_KEY = "@smartnotes_app";

export const useNotesStore = create<NotesStore>((set) => ({
  notes: [],
  searchQuery: "",
  moodFilter: "all",

  addNote: (note) =>
    set((state) => {
      const newNote: Note = {
        ...note,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updated = [newNote, ...state.notes];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { notes: updated };
    }),

  updateNote: (id, updates) =>
    set((state) => {
      const updated = state.notes.map((note) =>
        note.id === id
          ? { ...note, ...updates, updatedAt: new Date().toISOString() }
          : note,
      );
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { notes: updated };
    }),

  deleteNote: (id) =>
    set((state) => {
      const updated = state.notes.filter((note) => note.id !== id);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { notes: updated };
    }),

  archiveNote: (id) =>
    set((state) => {
      const updated = state.notes.map((note) =>
        note.id === id ? { ...note, archived: true } : note,
      );
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { notes: updated };
    }),

  restoreNote: (id) =>
    set((state) => {
      const updated = state.notes.map((note) =>
        note.id === id ? { ...note, archived: false } : note,
      );
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { notes: updated };
    }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setMoodFilter: (mood) => set({ moodFilter: mood }),

  loadNotes: async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) {
      set({ notes: JSON.parse(stored) });
    }
  },

  clearAll: async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    set({ notes: [] });
  },
}));
