import { create } from 'zustand';
import type { School } from '@/types';
import { mockSchool } from '@/lib/mockData';

interface SchoolStore {
  school: School;
  setSchool: (school: School) => void;
  updateBranding: (primary: string, secondary: string) => void;
}

export const useSchoolStore = create<SchoolStore>((set) => ({
  school: mockSchool,
  setSchool: (school) => set({ school }),
  updateBranding: (primary_color, secondary_color) =>
    set(state => ({ school: { ...state.school, primary_color, secondary_color } })),
}));
