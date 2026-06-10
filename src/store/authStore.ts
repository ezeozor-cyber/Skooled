import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, School, Student } from '@/types';
import { mockSchool, mockUsers, mockStudents, mockLinks } from '@/lib/mockData';

interface AuthStore {
  user: User | null;
  school: School | null;
  student: Student | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  consentGiven: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginAsDemo: (role: 'parent' | 'teacher' | 'student' | 'management') => void;
  logout: () => void;
  giveConsent: () => void;
  setSchool: (school: School) => void;
}

const DEMO_CREDENTIALS: Record<string, { userId: string }> = {
  parent: { userId: 'user-parent-nomsa' },
  teacher: { userId: 'user-teacher-dlamini' },
  student: { userId: 'user-student-thabo' },
  management: { userId: 'user-principal' },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      school: null,
      student: null,
      isAuthenticated: false,
      isLoading: false,
      consentGiven: false,

      login: async (email: string, _password: string) => {
        set({ isLoading: true });
        await new Promise(r => setTimeout(r, 800));
        const user = mockUsers.find(u => u.email === email);
        if (!user) { set({ isLoading: false }); return false; }
        let student: Student | null = null;
        if (user.role === 'student') {
          student = mockStudents.find(s => s.full_name === user.full_name) || null;
        } else if (user.role === 'parent') {
          const link = mockLinks.find(l => l.parent_id === user.id);
          if (link) student = mockStudents.find(s => s.id === link.student_id) || null;
        }
        set({ user, school: mockSchool, student, isAuthenticated: true, isLoading: false });
        return true;
      },

      loginAsDemo: (role) => {
        const { userId } = DEMO_CREDENTIALS[role];
        const user = mockUsers.find(u => u.id === userId);
        if (!user) return;
        let student: Student | null = null;
        if (role === 'student') {
          student = mockStudents.find(s => s.full_name === user.full_name) || null;
        } else if (role === 'parent') {
          const link = mockLinks.find(l => l.parent_id === user.id);
          if (link) student = mockStudents.find(s => s.id === link.student_id) || null;
        }
        set({ user, school: mockSchool, student, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        set({ user: null, school: null, student: null, isAuthenticated: false });
        // SUPABASE_AUTH: await supabase.auth.signOut();
      },

      giveConsent: () => set({ consentGiven: true }),

      setSchool: (school) => set({ school }),
    }),
    {
      name: 'skooled-auth',
      partialize: (state) => ({
        user: state.user,
        school: state.school,
        student: state.student,
        isAuthenticated: state.isAuthenticated,
        consentGiven: state.consentGiven,
      }),
    }
  )
);
