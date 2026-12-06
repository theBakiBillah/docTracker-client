"use client";

import {
    Activity,
    LayoutDashboard,
    LogOut,
    Menu,
    Stethoscope,
    Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";

/* ------------------ Nav Config ------------------ */
const navItems = [
    { label: "Analytics", href: "/dashboard", icon: LayoutDashboard },
    { label: "Doctors", href: "/doctors", icon: Stethoscope },
    { label: "Patients", href: "/patients", icon: Users },
];

/* ------------------ Logo ------------------ */
const Logo = ({ collapsed = false }: { collapsed?: boolean }) => (
    <Link
        href="/dashboard"
        className={cn(
            "flex items-center gap-2 px-2 py-1 transition-opacity hover:opacity-80",
            collapsed && "justify-center"
        )}
    >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 backdrop-blur-md border border-white/20 shadow-sm">
            <Activity className="h-5 w-5 text-white" />
        </div>
        {!collapsed && (
            <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold tracking-tight text-white">Doctor</span>
                <span className="text-xs text-blue-200">Tracker</span>
            </div>
        )}
    </Link>
);

/* ------------------ Nav Item ------------------ */
const NavItem = ({
    item,
    active,
    collapsed = false,
    onClick,
}: {
    item: (typeof navItems)[number];
    active: boolean;
    collapsed?: boolean;
    onClick?: () => void;
}) => {
    const Icon = item.icon;

    const content = (
        <Link
            href={item.href}
            onClick={onClick}
            className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                active
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-blue-100 hover:bg-white/10 hover:text-white",
                collapsed && "justify-center px-2"
            )}
        >
            <Icon className={cn("h-4 w-4 shrink-0 transition-colors", active ? "text-blue-700" : "text-blue-200 group-hover:text-white")} />
            {!collapsed && <span>{item.label}</span>}
        </Link>
    );

    if (collapsed) {
        return (
            <TooltipProvider delayDuration={100}>
                <Tooltip>
                    <TooltipTrigger asChild>{content}</TooltipTrigger>
                    <TooltipContent side="right" className="bg-blue-900 text-white border-blue-800">
                        {item.label}
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    }
    return content;
};

/* ------------------ Sidebar Inner ------------------ */
const SidebarContent = ({
    collapsed = false,
    onNavigate,
}: {
    collapsed?: boolean;
    onNavigate?: () => void;
}) => {
    const pathname = usePathname();
    const router = useRouter();

    // Logout Handler
    const handleLogout = async () => {
        const toastId = toast.loading("Logging out...");
        try {
            await authClient.signOut();
            toast.success("Logged out successfully!", { id: toastId });
            router.push("/auth/login");
            router.refresh();
        } catch (error) {
            toast.error("Failed to log out.", { id: toastId });
        }
    };

    return (
        <div className="flex h-full flex-col bg-gradient-to-br from-blue-700 to-blue-900 text-white">
            {/* Logo */}
            <div
                className={cn(
                    "flex h-16 items-center border-b border-white/10 px-4",
                    collapsed && "px-2 justify-center"
                )}
            >
                <Logo collapsed={collapsed} />
            </div>

            {/* Nav */}
            <nav className="flex-1 space-y-1.5 px-3 py-4">
                {navItems.map((item) => (
                    <NavItem
                        key={item.href}
                        item={item}
                        collapsed={collapsed}
                        active={
                            pathname === item.href || pathname.startsWith(item.href + "/")
                        }
                        onClick={onNavigate}
                    />
                ))}
            </nav>

            <Separator className="bg-white/10" />

            {/* Footer / Logout */}
            <div className="p-3">
                <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className={cn(
                        "w-full justify-start gap-3 rounded-xl text-blue-100 hover:bg-red-500/20 hover:text-red-200 transition-colors",
                        collapsed && "justify-center px-2"
                    )}
                >
                    <LogOut className="h-4 w-4 shrink-0" />
                    {!collapsed && <span>Logout</span>}
                </Button>
            </div>
        </div>
    );
};

/* ------------------ Main Export ------------------ */
const DashboardSidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* ===== Desktop Sidebar ===== */}
            <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 md:z-40 border-r border-white/10 shadow-xl">
                <SidebarContent />
            </aside>

            {/* ===== Mobile: Top bar with menu trigger ===== */}
            <div className="md:hidden fixed top-0 inset-x-0 z-40 flex h-14 items-center justify-between bg-gradient-to-r from-blue-700 to-blue-900 px-4 shadow-md">
                <Logo />
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger
                        className={buttonVariants({ variant: "ghost", size: "icon", className: "text-white hover:bg-white/10" })}
                        aria-label="Open menu"
                    >
                        <Menu className="h-5 w-5" />
                    </SheetTrigger>

                    <SheetContent side="left" className="w-72 p-0 border-r-0">
                        <SidebarContent onNavigate={() => setMobileOpen(false)} />
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
};

export default DashboardSidebar;