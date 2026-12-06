
import { requirePageRole } from "../../lib/auth/guards";

import { getParentDashboard } from "../../lib/parent/queries";

import StatCard from "../../components/parent/StatCard";

import ChildCard from "../../components/parent/ChildCard";

export const dynamic = "force-dynamic";

export default async function ParentDashboard() {
  await requirePageRole(["parent"]);

  const dashboard = await getParentDashboard();

  const { summary, children } = dashboard;

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Welcome section */}

      <header
        className="rounded-2xl bg-[#153D32]
                   p-6 text-white sm:p-8"
      >
        <p className="text-sm text-green-200">
          Parent Dashboard
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Welcome, {dashboard.parentName}!
        </h1>

        <p className="mt-3 max-w-xl text-sm text-green-100">
          Stay informed about your child's
          educational journey and manage
          access to their learning information.
        </p>
      </header>

      {/* Summary cards */}

      <section
        aria-label="Dashboard statistics"
        className="grid grid-cols-1 gap-4
                   sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          title="Linked Children"
          value={summary.linkedChildren}
          description="Non-revoked relationships"
        />

        <StatCard
          title="Verified Children"
          value={summary.verifiedChildren}
          description="Verified relationships"
        />

        <StatCard
          title="Average Attendance"
          value={
            summary.averageAttendance === null
              ? "No data"
              : `${summary.averageAttendance}%`
          }
          description="Available 30-day records"
        />

        <StatCard
          title="Pending Links"
          value={summary.pendingLinks}
          description="Awaiting verification"
        />
      </section>

      {/* Linked children */}

      <section
        id="children"
        className="scroll-mt-6"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#153D32]">
              My Children
            </h2>

            <p className="mt-1 text-sm text-[#50665A]">
              View existing child relationships.
            </p>
          </div>

          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-lg
                       bg-[#DCE4DF] px-4 py-3
                       text-sm text-[#50665A]"
          >
            Link Child — Unavailable
          </button>
        </div>

        {children.length === 0 ? (
          <div
            className="rounded-2xl border
                       border-dashed border-[#DCE4DF]
                       bg-white p-10 text-center"
          >
            <h3 className="font-bold text-[#153D32]">
              No child relationships
            </h3>

            <p className="mt-2 text-sm text-[#50665A]">
              Existing relationships will appear
              here when assigned through an
              authorized verification process.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {children.map((child) => (
              <ChildCard
                key={child.studentId}
                child={child}
              />
            ))}
          </div>
        )}
      </section>

      {/* Attendance overview */}

      <section
        id="attendance"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Attendance Overview
        </h2>

        <p className="mt-2 text-sm text-[#50665A]">
          Attendance information is shown in
          authorized child profile cards.
          Reports use available records from
          the last 30 calendar days.
        </p>

        <p className="mt-4 text-sm">
          Children with authorized access:
          {" "}
          <strong>
            {summary.accessibleChildren}
          </strong>
        </p>
      </section>

      {/* Learning progress */}

      <section
        id="progress"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Learning Progress
        </h2>

        <p className="mt-2 text-sm text-[#50665A]">
          Course completion, quiz performance
          and learning activity reports will
          become available after integration
          with the student learning module.
        </p>
      </section>

      {/* Consent management */}

      <section
        id="consent"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Privacy and Parental Consent
        </h2>

        <p className="mt-2 text-sm text-[#50665A]">
          Student information is restricted
          to authorized relationships with
          valid dashboard access consent.
        </p>

        <div
          className="mt-5 rounded-xl
                     bg-[#E5EEE8] p-4"
        >
          <p className="text-sm font-medium text-[#153D32]">
            Read-only consent management
          </p>

          <p className="mt-2 text-sm text-[#50665A]">
            Existing consent status can be viewed
            in child profile cards. Online consent
            changes are not enabled yet.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="mt-4 cursor-not-allowed
                     rounded-lg bg-[#DCE4DF]
                     px-4 py-3 text-sm
                     text-[#50665A]"
        >
          Manage Consent — Unavailable
        </button>
      </section>

      <footer className="pb-4 text-center text-xs text-[#50665A]">
        ZIRO AI PATASHALA · Parent Portal
      </footer>

    </div>
  );
}
