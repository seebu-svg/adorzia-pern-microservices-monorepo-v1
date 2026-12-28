import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppProviders } from '../providers/AppProviders';
import { AppRoutes } from '../routes';
import { DOMAIN } from './domain';

/** Root application component. */
export function App() {
  useDocumentTitle(DOMAIN.title);
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
}
