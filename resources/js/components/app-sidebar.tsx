import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { modules } from '@/lib/modules';
import { Link, usePage } from '@inertiajs/react';
import { LayoutGrid, Palette } from 'lucide-react';

export function AppSidebar() {
    const preview = usePage().props.preview === true;
    const home = preview ? '/demonstracao' : '/dashboard';
    const navigation = preview ? modules.map((item) => ({ ...item, url: `/demonstracao${item.url}` })) : modules;
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={home}>
                                <span className="flex size-8 items-center justify-center rounded-lg bg-teal-700 text-white"><Palette size={19} /></span>
                                <span className="font-semibold">Ateliê Financeiro</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={[{ title: 'Visão geral', url: home, icon: LayoutGrid }, ...navigation]} />
            </SidebarContent>
            <SidebarFooter>
                {preview ? <Link href="/login" className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-accent">Entrar na conta</Link> : <NavUser />}
            </SidebarFooter>
        </Sidebar>
    );
}
