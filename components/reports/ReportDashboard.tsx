
import type {
  ReportData,
} from "../../lib/reports/types";

import ReportFilters from "./ReportFilters";
import AttendanceChart from "./AttendanceChart";

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <article
      className="rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-5"
    >
      <p className="text-sm text-[#50665A]">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-[#153D32]">
        {value}
      </p>
    </article>
  );
}

export default function ReportDashboard({
  report,
}: {
  report: ReportData;
}) {
  const exportParams =
    new URLSearchParams({
      from: report.range.from,
      to: report.range.to,
    });

  if (report.selectedSchool) {
    exportParams.set(
      "school",
      report.selectedSchool.id
    );
  }

  const exportUrl =
    `/api/reports/export?${exportParams.toString()}`;

  const attendance = report.attendance;
  const platform = report.platform;

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      <header
        className="rounded-2xl
                   bg-[#153D32]
                   p-6 text-white
                   sm:p-8"
      >
        <p className="text-sm capitalize text-green-200">
          {report.role} Portal
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Reports & Analytics
        </h1>

        <p className="mt-3 text-sm text-green-100">
          {report.selectedSchool
            ? report.selectedSchool.name
            : "Authorized reporting overview"}
        </p>

        <p className="mt-2 text-sm text-green-100">
          {report.range.from}
          {" to "}
          {report.range.to}
        </p>

        <a
          href={`/${report.role}`}
          className="mt-5 inline-block
                     rounded-lg
                     border border-white/30
                     px-4 py-2 text-sm"
        >
          Back to Dashboard
        </a>
      </header>

      <ReportFilters report={report} />

      {!report.scopeAvailable && (
        <section
          className="rounded-2xl
                     border border-[#DCE4DF]
                     bg-white p-8 text-center"
        >
          <h2 className="text-xl font-bold text-[#153D32]">
            Reporting Access Unavailable
          </h2>

          <p className="mt-3 text-sm text-[#50665A]">
            No authorized reporting scope
            is currently available.
            Contact an authorized
            administrator if necessary.
          </p>
        </section>
      )}

      {attendance && (
        <>
          <section
            aria-label="Attendance statistics"
            className="grid grid-cols-2
                       gap-4 xl:grid-cols-3"
          >
            <StatCard
              title="Attendance Rate"
              value={
                attendance.percentage === null
                  ? "No data"
                  : `${attendance.percentage}%`
              }
            />

            <StatCard
              title="Total Records"
              value={attendance.total}
            />

            <StatCard
              title="Present"
              value={attendance.present}
            />

            <StatCard
              title="Absent"
              value={attendance.absent}
            />

            <StatCard
              title="Late"
              value={attendance.late}
            />

            <StatCard
              title="Excused"
              value={attendance.excused}
            />
          </section>

          <AttendanceChart
            daily={report.daily}
          />

          <p className="text-xs text-[#50665A]">
            Late arrivals count as attended.
            Excused records are excluded
            from the percentage. Statistics
            represent recorded batch events,
            not unique student school days.
          </p>
        </>
      )}

      {report.role === "school" &&
        report.scopeAvailable && (
          <section
            className="rounded-2xl
                       border border-[#DCE4DF]
                       bg-white p-6"
          >
            <h2 className="text-xl font-bold text-[#153D32]">
              Batch-wise Attendance
            </h2>

            {report.batches.length === 0 ? (
              <p className="mt-5 text-sm text-[#50665A]">
                No batches available.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">

                <table className="w-full min-w-[480px] text-left text-sm">

                  <thead className="bg-[#E5EEE8] text-[#153D32]">
                    <tr>
                      <th scope="col" className="p-3">
                        Batch
                      </th>

                      <th scope="col" className="p-3">
                        Records
                      </th>

                      <th scope="col" className="p-3">
                        Present
                      </th>

                      <th scope="col" className="p-3">
                        Absent
                      </th>

                      <th scope="col" className="p-3">
                        Attendance
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {report.batches.map(
                      (batch, index) => (
                        <tr
                          key={index}
                          className="border-b border-[#DCE4DF]"
                        >
                          <td className="p-3 font-medium">
                            {batch.name}
                          </td>

                          <td className="p-3">
                            {batch.summary.total}
                          </td>

                          <td className="p-3">
                            {batch.summary.present}
                          </td>

                          <td className="p-3">
                            {batch.summary.absent}
                          </td>

                          <td className="p-3">
                            {batch.summary.percentage === null
                              ? "No data"
                              : `${batch.summary.percentage}%`}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>

                </table>

              </div>
            )}

          </section>
        )}

      {platform && (
        <>
          <section
            aria-label="Platform statistics"
            className="grid grid-cols-2 gap-4"
          >
            <StatCard
              title="Current Total Schools"
              value={platform.totalSchools}
            />

            <StatCard
              title="Current Active Schools"
              value={platform.activeSchools}
            />

            <StatCard
              title="Current Inactive Schools"
              value={platform.inactiveSchools}
            />

            <StatCard
              title="Audit Events in Date Range"
              value={platform.auditEvents}
            />
          </section>

          <p className="text-xs text-[#50665A]">
            School counts represent the
            current platform state. Only
            audit event counts use the
            selected reporting date range.
          </p>
        </>
      )}

      {report.scopeAvailable && (
        <section
          className="rounded-2xl
                     border border-[#DCE4DF]
                     bg-white p-6"
        >
          <h2 className="text-xl font-bold text-[#153D32]">
            Export Report
          </h2>

          <p className="mt-3 text-sm text-[#50665A]">
            Download authorized aggregate
            statistics as a CSV file.
            Individual student records
            and personal identifiers
            are excluded.
          </p>

          <a
            href={exportUrl}
            className="mt-5 inline-block
                       rounded-lg
                       bg-[#153D32]
                       px-5 py-3 text-sm
                       text-white
                       hover:bg-[#239B70]"
          >
            Download CSV Report
          </a>

          <p className="mt-3 text-xs text-[#50665A]">
            Downloaded reports may contain
            sensitive aggregate information.
            Store and share them securely.
          </p>
        </section>
      )}

      <section
        className="rounded-2xl border
                   border-[#DCE4DF]
                   bg-white p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Learning Performance Analytics
        </h2>

        <p className="mt-3 text-sm text-[#50665A]">
          Course completion, quiz scores,
          mission progress and academic
          performance analytics require
          approved Module 1 integration.
          No estimated or fabricated
          learning statistics are displayed.
        </p>
      </section>

      <footer className="pb-4 text-center text-xs text-[#50665A]">
        ZIRO AI PATASHALA · Reports & Analytics
      </footer>

    </div>
  );
}
