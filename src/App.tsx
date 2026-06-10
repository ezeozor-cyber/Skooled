import { useEffect } from 'react';
import { AppRouter } from '@/router';
import { useAuthStore } from '@/store/authStore';
import { useSchoolStore } from '@/store/schoolStore';

const SchoolThemeProvider = () => {
  const { school } = useAuthStore();
  const { school: storeSchool } = useSchoolStore();
  const activeSchool = school || storeSchool;

  useEffect(() => {
    if (activeSchool) {
      document.documentElement.style.setProperty('--school-primary', activeSchool.primary_color);
      document.documentElement.style.setProperty('--school-secondary', activeSchool.secondary_color);
      document.documentElement.style.setProperty('--school-name', `"${activeSchool.name}"`);
      document.title = `${activeSchool.name} · Skooled`;
    }
  }, [activeSchool]);

  return null;
};

export default function App() {
  return (
    <>
      <SchoolThemeProvider />
      <AppRouter />
    </>
  );
}
