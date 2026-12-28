import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { modules } from '@/lib/modules';
import { Link } from '@inertiajs/react';
import { LayoutGrid, Palette } from 'lucide-react';

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard">
                                <span className="flex size-8 items-center justify-center rounded-lg bg-teal-700 text-white"><Palette size={19} /></span>
                                <span className="font-semibold">Ateliê Financeiro</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={[{ title: 'Visão geral', url: '/dashboard', icon: LayoutGrid }, ...modules]} />
            </SidebarContent>
            <SidebarFooter><NavUser /></SidebarFooter>
        </Sidebar>
    );
}
