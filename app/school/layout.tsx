import type { ReactNode } from "react";

import { requirePageRole } from "../../lib/auth/guards";

import SchoolSidebar from "../../components/school/SchoolSidebar";

import ManagementShell from "../../components/platform/ManagementShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "School Portal | ZIRO AI PATASHALA",
};

export default async function SchoolLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requirePageRole(["school"]);

  return (
    <ManagementShell
      mainId="school-main"
      sidebar={<SchoolSidebar />}
    >
      {children}
    </ManagementShell>
  );
}