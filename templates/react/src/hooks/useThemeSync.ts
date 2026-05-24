import { lightTheme, darkTheme } from '@/themes';
import { useThemeStore } from '@/stores/useThemeStore';
import useMediaQuery from '@/hooks/useMediaQuery';

const useThemeSync = () => {
  const mode = useThemeStore((s) => s.mode);
  const isDark = useMediaQuery('(prefers-color-scheme: dark)');

  return mode === 'dark' || (mode === 'system' && isDark)
    ? darkTheme
    : lightTheme;
};

export default useThemeSync;
