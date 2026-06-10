import { useAuthStore } from '@/store/authStore';

export const useAuth = () => {
  const { user, school, student, isAuthenticated, isLoading, consentGiven, login, loginAsDemo, logout, giveConsent } = useAuthStore();
  return { user, school, student, isAuthenticated, isLoading, consentGiven, login, loginAsDemo, logout, giveConsent };
};
