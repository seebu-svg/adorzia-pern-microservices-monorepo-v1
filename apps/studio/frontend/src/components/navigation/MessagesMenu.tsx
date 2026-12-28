import { ArrowRight, MessageSquare } from 'lucide-react';
import { cn } from '@adorzia/ui';

import { DesignerAvatar } from './DesignerAvatar';
import { NavigationDropdown } from './NavigationDropdown';
import { MOCK_MESSAGES, UNREAD_MESSAGE_COUNT } from './data';
import { NAV_ICON_BUTTON } from './styles';

/** Messages quick-view dropdown in the Studio top navigation. */
export function MessagesMenu() {
  return (
    <NavigationDropdown
      label="Messages"
      align="right"
      panelClassName="w-[min(22rem,calc(100vw-2rem))]"
      trigger={({ open, toggle, triggerId, panelId }) => (
        <button
          id={triggerId}
          type="button"
          onClick={toggle}
          aria-label={`Messages (${UNREAD_MESSAGE_COUNT} unread)`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className={cn(
            NAV_ICON_BUTTON,
            open && 'bg-background text-foreground',
          )}
        >
          <MessageSquare aria-hidden="true" className="size-[18px]" />
          {UNREAD_MESSAGE_COUNT > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground ring-2 ring-topbar">
              {UNREAD_MESSAGE_COUNT}
            </span>
          ) : null}
        </button>
      )}
    >
      {({ close }) => (
        <div>
          <div className="flex items-center justify-between gap-2 px-2.5 pb-2 pt-1.5">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Messages
              </h2>
              <p className="text-[11px] text-muted-foreground">
                {UNREAD_MESSAGE_COUNT} unread conversations
              </p>
            </div>
            <span className="rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-text">
              Inbox
            </span>
          </div>

          <ul className="flex flex-col gap-0.5" aria-label="Recent messages">
            {MOCK_MESSAGES.map((message) => (
              <li key={message.id}>
                <a
                  href="#messages"
                  onClick={close}
                  className="flex gap-3 rounded-button p-2.5 transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <DesignerAvatar initials={message.initials} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'truncate text-sm text-foreground',
                          message.unread ? 'font-semibold' : 'font-medium',
                        )}
                      >
                        {message.sender}
                      </span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {message.time}
                      </span>
                    </span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      {message.role}
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 block truncate text-xs',
                        message.unread
                          ? 'text-foreground'
                          : 'text-muted-foreground',
                      )}
                    >
                      {message.preview}
                    </span>
                  </span>
                  {message.unread ? (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary">
                      <span className="sr-only">Unread</span>
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-1 border-t border-border pt-1">
            <a
              href="#messages"
              onClick={close}
              className="flex items-center justify-between rounded-button px-3 py-2 text-xs font-medium text-link transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Open inbox
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      )}
    </NavigationDropdown>
  );
}
