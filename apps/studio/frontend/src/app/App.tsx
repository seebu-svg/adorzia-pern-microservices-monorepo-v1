import { BrowserRouter } from '@adorzia/ui';

import { STUDIO_NAVIGATION } from '../components/navigation/sidebarNav';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppProviders } from '../providers/AppProviders';
import { LiveStudioSync } from '../providers/LiveStudioSync';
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
      <LiveStudioSync />
      <BrowserRouter
        initialPath={initialPath}
        defaultPath={STUDIO_NAVIGATION.defaultPath}
      >
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  );
}
