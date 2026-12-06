import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
    children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    return (
        <div className="min-h-screen bg-muted/30">
            <DashboardSidebar />
            <main className="md:pl-64 pt-14 md:pt-0">
                <div className="p-4 sm:p-6 lg:p-8">{children}</div>
            </main>
        </div>
    );
};

export default DashboardLayout;