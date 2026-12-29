import type { RouteConfig } from '@/navigation/types';
import { WebRoutes } from '@/navigation/routes';
import { SectionScreen } from './screens/SectionScreen';

export const SECTIONS_ROUTES: RouteConfig[] = [
  {
    path: WebRoutes.SECTION,
    element: <SectionScreen />,
  },
];
