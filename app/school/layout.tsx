
import type { ReactNode } from "react";

import {
  requirePageRole,
} from "../../lib/auth/guards";

import SchoolSidebar from "../../components/school/SchoolSidebar";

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
    <div className="min-h-screen bg-[#F5F7F4] text-[#202923] lg:flex">
      <SchoolSidebar />

      <main
        id="school-main"
        className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"
      >
        {children}
      </main>
    </div>
  );
}
