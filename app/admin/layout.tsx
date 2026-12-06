
import type { ReactNode } from "react";

import {
  requirePageRole,
} from "../../lib/auth/guards";

import AdminSidebar from "../../components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Portal | ZIRO AI PATASHALA",
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {

  await requirePageRole(["admin"]);

  return (
    <div className="min-h-screen bg-[#F5F7F4] text-[#202923] lg:flex">

      <AdminSidebar />

      <main
        id="admin-main"
        className="min-w-0 flex-1
                   p-4 sm:p-6 lg:p-8"
      >
        {children}
      </main>

    </div>
  );
}
