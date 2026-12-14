import type { ReactNode } from "react";

import { requirePageRole } from "../../lib/auth/guards";

import ParentSidebar from "../../components/parent/ParentSidebar";

import ManagementShell from "../../components/platform/ManagementShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Parent Portal | ZIRO AI PATASHALA",
};

export default async function ParentLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requirePageRole(["parent"]);

  return (
    <ManagementShell
      mainId="parent-main"
      sidebar={<ParentSidebar />}
    >
      {children}
    </ManagementShell>
  );
}