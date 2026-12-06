
import { redirect } from "next/navigation";

import {
  requirePageRole,
  AuthorizationError,
} from "../../lib/auth/guards";

import {
  getAdminDashboard,
} from "../../lib/admin/queries";

import AdminStatCard from "../../components/admin/AdminStatCard";

import SchoolDirectory from "../../components/admin/SchoolDirectory";

import AuditLogTable from "../../components/admin/AuditLogTable";

import ManagementPanel from "../../components/admin/ManagementPanel";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {

  await requirePageRole(["admin"]);

  const dashboard =
    await getAdminDashboard()
      .catch((error: unknown) => {

        if (
          error instanceof AuthorizationError
        ) {
          redirect(
            error.status === 401
              ? "/login"
              : "/access-denied"
          );
        }

        throw error;
      });

  const {
    summary,
    schools,
    auditEvents,
    schoolDirectoryTruncated,
  } = dashboard;

  const activePercentage =
    summary.totalSchools > 0
      ? Math.min(
          100,
          Math.round(
            (
              summary.activeSchools /
              summary.totalSchools
            ) * 100
          )
        )
      : null;

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Administration overview */}

      <header
        id="overview"
        className="scroll-mt-6 rounded-2xl
                   bg-[#153D32] p-6
                   text-white sm:p-8"
      >
        <p className="text-sm text-green-200">
          ZIRO AI PATASHALA
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Platform Administration
        </h1>

        <p className="mt-3 text-sm text-green-100">
          Manage platform visibility,
          school information and
          security oversight.
        </p>

        <span className="mt-5 inline-block rounded-lg bg-white/10 px-3 py-2 text-xs">
          Restricted read-only access
        </span>
      </header>

      {/* Platform statistics */}

      <section
        aria-label="Platform statistics"
        className="grid grid-cols-1 gap-4
                   sm:grid-cols-2 xl:grid-cols-4"
      >
        <AdminStatCard
          title="Total Schools"
          value={summary.totalSchools}
          description="Registered school records"
        />

        <AdminStatCard
          title="Active Schools"
          value={summary.activeSchools}
          description="Currently activated schools"
        />

        <AdminStatCard
          title="Inactive Schools"
          value={summary.inactiveSchools}
          description="Schools not currently active"
        />

        <AdminStatCard
          title="Audit Events"
          value={
            summary.auditEventsLast30Days
          }
          description="Recorded events in the last 30 days"
        />
      </section>

      {/* School activation overview */}

      <section
        className="rounded-2xl border
                   border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          School Activation Overview
        </h2>

        {activePercentage !== null ? (
          <div className="mt-5">
            <div className="flex justify-between text-sm">
              <span>
                Active school percentage
              </span>

              <strong className="text-[#153D32]">
                {activePercentage}%
              </strong>
            </div>

            <progress
              aria-label="Active school percentage"
              value={activePercentage}
              max={100}
              className="mt-3 h-3 w-full accent-[#239B70]"
            />

            <div className="mt-4 grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-[#E5EEE8] p-4">
                <p className="text-sm text-[#50665A]">
                  Active
                </p>

                <p className="mt-2 text-2xl font-bold text-[#153D32]">
                  {summary.activeSchools}
                </p>
              </div>

              <div className="rounded-xl bg-[#F5F7F4] p-4">
                <p className="text-sm text-[#50665A]">
                  Inactive
                </p>

                <p className="mt-2 text-2xl font-bold text-[#153D32]">
                  {summary.inactiveSchools}
                </p>
              </div>

            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#50665A]">
            No registered school records
            are available.
          </p>
        )}

        <p className="mt-4 text-xs text-[#50665A]">
          Inactive schools are not necessarily
          awaiting approval. Approval status
          requires a separate trusted workflow.
        </p>
      </section>

      {/* School management */}

      <SchoolDirectory
        schools={schools}
        truncated={
          schoolDirectoryTruncated
        }
      />

      {/* User management */}

      <ManagementPanel
        id="users"
        title="User Management"
        description="Manage account lifecycle through future authorized provisioning workflows."
        actions={[
          "View All Users",
          "Create User",
          "Suspend Account",
          "Reactivate Account",
        ]}
        note="Unrestricted access to student profiles, email addresses and authentication records is not enabled."
      />

      {/* Role management */}

      <ManagementPanel
        id="roles"
        title="Role Management"
        description="Manage Student, Parent, School and Admin authorization."
        actions={[
          "Assign Role",
          "Revoke Role",
          "Provision School Administrator",
          "Provision Platform Administrator",
        ]}
        note="Role modification requires trusted server-side provisioning, authorization checks and audit logging."
      />

      {/* Curriculum management */}

      <ManagementPanel
        id="curriculum"
        title="Curriculum Management"
        description="Manage learning content after approved integration with Module 1."
        actions={[
          "Manage Courses",
          "Manage Quizzes",
          "Manage Missions",
          "Review Learning Content",
        ]}
        note="Module 1 owns the learning content schema. No duplicate learning tables are introduced here."
      />

      {/* Restricted audit viewer */}

      <AuditLogTable
        events={auditEvents}
      />

      {/* Security overview */}

      <section
        id="security"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Platform Security
        </h2>

        <div className="mt-5 space-y-3">
          {[
            {
              title: "Admin Authorization",
              description:
                "Server-side admin role required.",
            },
            {
              title: "Database Access",
              description:
                "Authenticated user-scoped queries.",
            },
            {
              title: "Student Privacy",
              description:
                "No unrestricted student directory.",
            },
            {
              title: "Privileged Operations",
              description:
                "Management writes remain disabled.",
            },
            {
              title: "Audit Privacy",
              description:
                "Restricted event fields only.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-xl
                         border border-[#DCE4DF]
                         bg-[#F5F7F4] p-4"
            >
              <h3 className="text-sm font-semibold text-[#153D32]">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-[#50665A]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          Production security validation,
          database policy testing and
          trusted privileged workflows
          remain pending.
        </p>
      </section>

      <footer className="pb-4 text-center text-xs text-[#50665A]">
        ZIRO AI PATASHALA · Admin Portal
      </footer>

    </div>
  );
}
