import { THEME } from '@/lib/theme';

export function getColors(colorScheme: string | undefined) {
  return colorScheme === 'dark' ? THEME.dark : THEME.light;
}
