import type { ReactNode } from "react";

import { requirePageRole } from "../../lib/auth/guards";

import AdminSidebar from "../../components/admin/AdminSidebar";

import ManagementShell from "../../components/platform/ManagementShell";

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
    <ManagementShell
      mainId="admin-main"
      sidebar={<AdminSidebar />}
    >
      {children}
    </ManagementShell>
  );
}