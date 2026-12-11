
import type { ReactNode } from "react";

import { requirePageRole } from "../../lib/auth/guards";

import ParentSidebar from "../../components/parent/ParentSidebar";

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
    <div className="min-h-screen bg-[#F5F7F4] text-[#202923] lg:flex">
      <ParentSidebar />

      <main
        id="parent-main"
        className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"
      >
        {children}
      </main>
    </div>
  );
}
