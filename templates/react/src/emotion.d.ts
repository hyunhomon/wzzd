import '@emotion/react';
import type { AppTheme } from '@/themes/type';

declare module '@emotion/react' {
  export interface Theme extends AppTheme {}
}
