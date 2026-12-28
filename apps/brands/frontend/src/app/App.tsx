import { RouterProvider } from '@adorzia/ui';

import { BRANDS_NAVIGATION } from '../config/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppProviders } from '../providers/AppProviders';
import { AppRoutes } from '../routes';
import { DOMAIN } from './domain';

export interface AppProps {
  initialPath?: string;
}

/** Root application component. */
export function App({ initialPath }: AppProps = {}) {
  useDocumentTitle(DOMAIN.title);
  return (
    <AppProviders>
      <RouterProvider
        initialPath={initialPath}
        defaultPath={BRANDS_NAVIGATION.defaultPath}
      >
        <AppRoutes />
      </RouterProvider>
    </AppProviders>
  );
}
