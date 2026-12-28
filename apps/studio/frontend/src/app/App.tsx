import { RouterProvider } from '@adorzia/ui';

import { STUDIO_NAVIGATION } from '../components/navigation/sidebarNav';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppProviders } from '../providers/AppProviders';
import { AppRoutes } from '../routes';
import { DOMAIN } from './domain';

export interface AppProps {
  /** Explicit initial route, useful for tests and server rendering. */
  initialPath?: string;
}

/** Root application component. */
export function App({ initialPath }: AppProps = {}) {
  useDocumentTitle(DOMAIN.title);
  return (
    <AppProviders>
      <RouterProvider
        initialPath={initialPath}
        defaultPath={STUDIO_NAVIGATION.defaultPath}
      >
        <AppRoutes />
      </RouterProvider>
    </AppProviders>
  );
}
