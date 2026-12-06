
import { redirect } from "next/navigation";

import {
  requirePageRole,
  AuthorizationError,
} from "../../lib/auth/guards";

import {
  getSchoolDashboard,
} from "../../lib/school/queries";

import SchoolStatCard from "../../components/school/SchoolStatCard";

import StudentDirectory from "../../components/school/StudentDirectory";

import BatchDirectory from "../../components/school/BatchDirectory";

export const dynamic = "force-dynamic";

interface SchoolPageProps {
  searchParams: Promise<{
    school?: string | string[];
  }>;
}

export default async function SchoolDashboard({
  searchParams,
}: SchoolPageProps) {
  await requirePageRole(["school"]);

  const params = await searchParams;

  if (Array.isArray(params.school)) {
    redirect("/access-denied");
  }

  const dashboard =
    await getSchoolDashboard(
      params.school
    ).catch((error: unknown) => {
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
    school,
    schools,
    summary,
    students,
    batches,
    attendance,
  } = dashboard;

  if (!school) {
    return (
      <section
        id="overview"
        className="rounded-2xl border
                   border-[#DCE4DF]
                   bg-white p-10 text-center"
      >
        <h1 className="text-2xl font-bold text-[#153D32]">
          School Access Unavailable
        </h1>

        <p className="mt-3 text-sm text-[#50665A]">
          Your account does not currently
          have an active school membership.
          Contact an authorized platform
          administrator.
        </p>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* School overview */}

      <header
        id="overview"
        className="scroll-mt-6 rounded-2xl
                   bg-[#153D32] p-6
                   text-white sm:p-8"
      >
        <p className="text-sm text-green-200">
          School Management Dashboard
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          {school.name}
        </h1>

        <p className="mt-3 text-sm text-green-100">
          School code: {school.schoolCode}
        </p>

        <p className="mt-1 text-sm text-green-100">
          {[school.city, school.state]
            .filter(Boolean)
            .join(", ") ||
            "Location not configured"}
        </p>
      </header>

      {/* Authorized school selector */}

      {schools.length > 1 && (
        <form
          action="/school"
          method="GET"
          className="flex flex-wrap items-end
                     gap-3 rounded-xl
                     border border-[#DCE4DF]
                     bg-white p-4"
        >
          <div className="min-w-0 flex-1">
            <label
              htmlFor="school-selector"
              className="block text-sm font-medium"
            >
              Select authorized school
            </label>

            <select
              id="school-selector"
              name="school"
              defaultValue={school.id}
              className="mt-2 w-full rounded-lg
                         border border-[#DCE4DF]
                         p-3 text-sm"
            >
              {schools.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-[#153D32]
                       px-5 py-3 text-sm
                       text-white"
          >
            Switch School
          </button>
        </form>
      )}

      {/* Statistics */}

      <section
        aria-label="School statistics"
        className="grid grid-cols-1 gap-4
                   sm:grid-cols-2 xl:grid-cols-4"
      >
        <SchoolStatCard
          title="Active Students"
          value={summary.totalStudents}
          description="Active school student memberships"
        />

        <SchoolStatCard
          title="Active Batches"
          value={summary.activeBatches}
          description="Currently active batches"
        />

        <SchoolStatCard
          title="Staff Members"
          value={summary.totalStaff}
          description="Active staff accounts"
        />

        <SchoolStatCard
          title="Attendance"
          value={
            attendance.percentage === null
              ? "No data"
              : `${attendance.percentage}%`
          }
          description="Recorded attendance, last 30 days"
        />
      </section>

      {/* Student directory */}

      <StudentDirectory
        key={school.id}
        students={students}
      />

      {/* Batch directory */}

      <BatchDirectory batches={batches} />

      {/* Attendance management */}

      <section
        id="attendance"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#153D32]">
              Attendance Management
            </h2>

            <p className="mt-1 text-sm text-[#50665A]">
              Available records for the last
              30 calendar days.
            </p>
          </div>

          <button
            type="button"
            disabled
            className="cursor-not-allowed
                       rounded-lg bg-[#DCE4DF]
                       px-4 py-3 text-sm
                       text-[#50665A]"
          >
            Mark Attendance — Disabled
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              label: "Present",
              value: attendance.present,
            },
            {
              label: "Absent",
              value: attendance.absent,
            },
            {
              label: "Late",
              value: attendance.late,
            },
            {
              label: "Excused",
              value: attendance.excused,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl
                         bg-[#F5F7F4] p-4"
            >
              <p className="text-sm text-[#50665A]">
                {item.label}
              </p>

              <p className="mt-2 text-2xl font-bold text-[#153D32]">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {attendance.percentage !== null ? (
          <div className="mt-6">
            <div className="flex justify-between text-sm">
              <span>
                Recorded attendance rate
              </span>

              <strong>
                {attendance.percentage}%
              </strong>
            </div>

            <progress
              aria-label="School attendance rate"
              value={attendance.percentage}
              max={100}
              className="mt-3 h-3 w-full accent-[#239B70]"
            />
          </div>
        ) : (
          <p className="mt-5 text-sm text-[#50665A]">
            No countable attendance records
            are available.
          </p>
        )}

        <p className="mt-4 text-xs text-[#50665A]">
          Attendance is based on recorded
          batch sessions, not unique school
          days. Late arrivals count as
          attended; excused records are
          excluded from the percentage.
        </p>
      </section>

      {/* Staff management */}

      <section
        id="staff"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Staff Overview
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SchoolStatCard
            title="Teachers"
            value={summary.teachers}
            description="Active teacher memberships"
          />

          <SchoolStatCard
            title="School Administrators"
            value={summary.schoolAdmins}
            description="Active administrator memberships"
          />
        </div>

        <p className="mt-4 text-sm text-[#50665A]">
          An account may hold both school
          membership roles. Staff names and
          role modification are not exposed
          by this initial implementation.
        </p>

        <button
          type="button"
          disabled
          className="mt-4 cursor-not-allowed
                     rounded-lg bg-[#DCE4DF]
                     px-4 py-3 text-sm
                     text-[#50665A]"
        >
          Manage Staff — Disabled
        </button>
      </section>

      {/* Learning performance */}

      <section
        id="reports"
        className="scroll-mt-6 rounded-2xl
                   border border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          School Performance Reports
        </h2>

        <p className="mt-3 text-sm text-[#50665A]">
          Course completion, quiz performance,
          assignments and learning activity
          reports will be available after
          approved Module 1 integration.
        </p>
      </section>

      <footer className="pb-4 text-center text-xs text-[#50665A]">
        ZIRO AI PATASHALA · School Portal
      </footer>
    </div>
  );
}
