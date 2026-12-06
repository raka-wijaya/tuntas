import type { ReactNode } from "react";

interface AppShellProps {
  sidebar: ReactNode;
  mobileNav: ReactNode;
  children: ReactNode;
}

export function AppShell({ sidebar, mobileNav, children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col lg:flex-row">
      <aside className="hidden lg:block w-[232px] shrink-0 border-r border-sidebar-border bg-sidebar">
        <div className="sticky top-0 h-dvh">{sidebar}</div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        {mobileNav}
        <main className="flex-1 px-4 py-5 pb-24 md:px-8 md:py-7 md:pb-10">
          <div className="mx-auto w-full max-w-[820px] space-y-5">{children}</div>
        </main>
      </div>
    </div>
  );
}
