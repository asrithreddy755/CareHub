
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import Logo from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  PlusCircle,
  FileText,
  Bell,
  Share2,
  Download,
  LogOut,
  Bot,
} from 'lucide-react';

const menuItems = [
  { href: '/dashboard/user', label: 'Dashboard', icon: PlusCircle },
  { href: '/dashboard/user/records', label: 'View Records', icon: FileText },
  { href: '/dashboard/user/reminders', label: 'Reminders', icon: Bell },
  { href: '/dashboard/user/chatbot', label: 'AI Chat Bot', icon: Bot },
  { href: '/dashboard/user/access', label: 'Manage Access', icon: Share2 },
  { href: '/dashboard/user/export', label: 'Export/Download', icon: Download },
];

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between">
            <Logo />
            <SidebarTrigger />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://picsum.photos/seed/user1/100/100" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm">
              <span className="font-semibold">John Doe</span>
              <span className="text-muted-foreground text-xs">user</span>
            </div>
          </div>
          <Link href="/" legacyBehavior passHref>
             <SidebarMenuButton tooltip="Logout">
                <LogOut />
                <span>Logout</span>
            </SidebarMenuButton>
          </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
