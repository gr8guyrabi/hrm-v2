import { Separator } from '@/shared/components/ui/separator';
import { SidebarTrigger } from '@/shared/components/ui/sidebar';
import { ModeToggle } from '@/shared/components/theme-toggler';
import { NavUser } from './nav-user';
import { User } from '../types/auth';

interface SiteHeaderProps {
  user: User;
  logout: () => void;
}

export function SiteHeader({ user, logout }: SiteHeaderProps) {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">Documents</h1>
        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <NavUser user={user} logout={logout} />
        </div>
      </div>
    </header>
  );
}
