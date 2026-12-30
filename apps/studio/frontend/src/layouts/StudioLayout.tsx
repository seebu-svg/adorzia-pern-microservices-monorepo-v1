import { AppShell } from '@adorzia/ui';
import { useEffect, useState, type ReactNode } from 'react';

import { CommandPalette } from '../components/navigation/CommandPalette';
import { StudioTopBarActions } from '../components/navigation/StudioTopBarActions';
import { UniversalSearch } from '../components/navigation/UniversalSearch';
import {
  STUDIO_IDENTITY,
  STUDIO_SIDEBAR_STORAGE_KEY,
  useStudioNavigation,
} from '../components/navigation/sidebarNav';

/**
 * Studio workspace layout: creative-first AppShell with the universal command
 * palette, search trigger and Studio action menus in the fixed top navigation.
 */
export function StudioLayout({ children }: { children: ReactNode }) {
  const navigation = useStudioNavigation();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AppShell
      identity={STUDIO_IDENTITY}
      navigation={navigation}
      sidebarStorageKey={STUDIO_SIDEBAR_STORAGE_KEY}
      topbarCenter={<UniversalSearch onOpen={() => setCommandOpen(true)} />}
      topbarActions={
        <StudioTopBarActions onOpenSearch={() => setCommandOpen(true)} />
      }
    >
      {children}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </AppShell>
  );
}
