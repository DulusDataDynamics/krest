'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/firebase';
import { Protected } from '@/components/auth/protected';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { MAIN_NAV, SALES_NAV, OPERATIONS_NAV, SUPPORT_LINKS } from '@/lib/constants';
import { UserNav } from '@/components/app/user-nav';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, isUserLoading } = useAuth();

  // Create a list of all protected app routes from the constants.
  const appRoutes = [
    ...MAIN_NAV.map((link) => link.href),
    ...SALES_NAV.map((link) => link.href),
    ...OPERATIONS_NAV.map((link) => link.href),
    ...SUPPORT_LINKS.map((link) => link.href),
  ];

  // Determine the page type based on the current path.
  const isAppPage = appRoutes.some((route) => pathname.startsWith(route)) || pathname.includes('/invoices/') || pathname.includes('/quotations/');
  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');
  const isPrintPage = pathname.endsWith('/print');
  const isPublicPage = !isAppPage && !isAuthPage;

  if (isUserLoading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Logo />
          <div className="text-center">
            <p className="text-lg font-medium text-foreground">
              Getting things ready...
            </p>
            <p className="text-sm text-muted-foreground">
              Please wait a moment while we load the app.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isPrintPage) {
    return <Protected>{children}</Protected>;
  }

  if (!user && isAppPage) {
    return <Protected>{children}</Protected>;
  }

  if (isPublicPage || isAuthPage) {
    return <>{children}</>;
  }

  return (
    <Protected>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>GENERAL</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {MAIN_NAV.map((link) => (
                    <SidebarMenuItem key={link.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === link.href}
                        tooltip={{ children: link.label }}
                      >
                        <Link href={link.href}>
                          <link.icon />
                          <span>{link.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>SALES</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {SALES_NAV.map((link) => (
                    <SidebarMenuItem key={link.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === link.href}
                        tooltip={{ children: link.label }}
                      >
                        <Link href={link.href}>
                          <link.icon />
                          <span>{link.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>OPERATIONS</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {OPERATIONS_NAV.map((link) => (
                    <SidebarMenuItem key={link.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === link.href}
                        tooltip={{ children: link.label }}
                      >
                        <Link href={link.href}>
                          <link.icon />
                          <span>{link.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="flex-col !items-stretch">
            <SidebarSeparator />
            <SidebarMenu>
              {SUPPORT_LINKS.map((link) => (
                <SidebarMenuItem key={link.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === link.href}
                    tooltip={{ children: link.label }}
                  >
                    <Link href={link.href}>
                      <link.icon />
                      <span>{link.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
            </div>
            <div className="flex items-center gap-4">
              <UserNav />
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </Protected>
  );
}
