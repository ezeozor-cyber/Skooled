import { useAuthStore } from '@/store/authStore';
import { useSchoolStore } from '@/store/schoolStore';

export const useSchool = () => {
  const { school: authSchool } = useAuthStore();
  const { school: storeSchool, updateBranding } = useSchoolStore();
  const school = authSchool || storeSchool;
  return { school, updateBranding };
};
