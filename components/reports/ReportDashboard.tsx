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
      className="min-w-0 rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-4 sm:p-5"
    >
      <p className="break-words text-sm text-[#50665A]">
        {title}
      </p>

      <p className="mt-3 break-words text-2xl
                    font-bold tabular-nums
                    text-[#153D32] sm:text-3xl">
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
  const exportParams = new URLSearchParams({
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
    <div className="mx-auto w-full min-w-0
                    max-w-7xl space-y-6 sm:space-y-8">

      <header
        className="min-w-0 rounded-2xl
                   bg-[#153D32]
                   p-4 text-white sm:p-8"
      >
        <p className="text-sm capitalize text-green-200">
          {report.role} Portal
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Reports & Analytics
        </h1>

        <p className="mt-3 break-words text-sm text-green-100">
          {report.selectedSchool
            ? report.selectedSchool.name
            : "Authorized reporting overview"}
        </p>

        <p className="mt-2 text-sm text-green-100">
          <time dateTime={report.range.from}>
            {report.range.from}
          </time>
          {" to "}
          <time dateTime={report.range.to}>
            {report.range.to}
          </time>
        </p>

        <a
          href={`/${report.role}`}
          className="mt-5 inline-flex min-h-11
                     items-center justify-center
                     rounded-lg border border-white/40
                     px-4 py-2 text-sm
                     hover:bg-white/10
                     focus-visible:outline-white"
        >
          Back to Dashboard
        </a>
      </header>

      <ReportFilters report={report} />

      {!report.scopeAvailable && (
        <section
          className="rounded-2xl border
                     border-[#DCE4DF]
                     bg-white p-5 text-center sm:p-8"
        >
          <h2 className="text-xl font-bold text-[#153D32]">
            Reporting Access Unavailable
          </h2>

          <p className="mt-3 text-sm text-[#50665A]">
            No authorized reporting scope is currently
            available. Contact an authorized administrator
            if necessary.
          </p>
        </section>
      )}

      {report.scopeAvailable && attendance && (
        <>
          <section
            aria-label="Attendance statistics"
            className="grid min-w-0 grid-cols-1
                       gap-3 sm:grid-cols-2
                       xl:grid-cols-3 sm:gap-4"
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

          <AttendanceChart daily={report.daily} />

          <p className="text-xs text-[#50665A]">
            Late arrivals count as attended.
            Excused records are excluded from the percentage.
            Statistics represent recorded batch events,
            not unique student school days.
          </p>
        </>
      )}

      {report.role === "school" &&
        report.scopeAvailable && (
          <section
            aria-labelledby="batch-attendance-heading"
            className="min-w-0 rounded-2xl border
                       border-[#DCE4DF]
                       bg-white p-4 sm:p-6"
          >
            <h2
              id="batch-attendance-heading"
              className="text-xl font-bold text-[#153D32]"
            >
              Batch-wise Attendance
            </h2>

            {report.batches.length === 0 ? (
              <p className="mt-5 text-sm text-[#50665A]">
                No batches available.
              </p>
            ) : (
              <>
                <p
                  id="batch-scroll-help"
                  className="mt-4 text-xs text-[#50665A]"
                >
                  Scroll horizontally to view all columns.
                </p>

                <div
                  role="region"
                  aria-label="Batch attendance table"
                  aria-describedby="batch-scroll-help"
                  tabIndex={0}
                  className="mt-3 max-w-full overflow-x-auto
                             rounded-lg
                             focus-visible:outline-2
                             focus-visible:outline-offset-2
                             focus-visible:outline-[#153D32]"
                >
                  <table className="w-full min-w-[560px]
                                    text-left text-sm">

                    <caption className="sr-only">
                      Attendance statistics by authorized batch
                    </caption>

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
                      {report.batches.map((batch, index) => (
                        <tr
                          key={index}
                          className="border-b border-[#DCE4DF]"
                        >
                          <th
                            scope="row"
                            className="max-w-[240px]
                                       break-words p-3 font-medium"
                          >
                            {batch.name}
                          </th>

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
                      ))}
                    </tbody>

                  </table>
                </div>
              </>
            )}
          </section>
        )}

      {report.scopeAvailable && platform && (
        <>
          <section
            aria-label="Platform statistics"
            className="grid min-w-0 grid-cols-1
                       gap-3 sm:grid-cols-2 sm:gap-4"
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
            School counts represent the current platform state.
            Only audit event counts use the selected
            reporting date range.
          </p>
        </>
      )}

      {report.scopeAvailable && (
        <section
          className="min-w-0 rounded-2xl border
                     border-[#DCE4DF]
                     bg-white p-4 sm:p-6"
        >
          <h2 className="text-xl font-bold text-[#153D32]">
            Export Report
          </h2>

          <p className="mt-3 text-sm text-[#50665A]">
            Download authorized aggregate statistics
            as a CSV file. Individual student records
            and personal identifiers are excluded.
          </p>

          <a
            href={exportUrl}
            className="mt-5 flex min-h-11 w-full
                       items-center justify-center
                       rounded-lg bg-[#153D32]
                       px-5 py-3 text-sm text-white
                       hover:bg-[#205442]
                       focus-visible:outline-2
                       focus-visible:outline-offset-2
                       focus-visible:outline-[#153D32]
                       sm:inline-flex sm:w-auto"
          >
            Download CSV Report
          </a>

          <p className="mt-3 text-xs text-[#50665A]">
            Downloaded reports may contain sensitive
            aggregate information. Store and share
            them securely.
          </p>
        </section>
      )}

      <section
        className="rounded-2xl border
                   border-[#DCE4DF]
                   bg-white p-4 sm:p-6"
      >
        <h2 className="text-xl font-bold text-[#153D32]">
          Learning Performance Analytics
        </h2>

        <p className="mt-3 text-sm text-[#50665A]">
          Course completion, quiz scores, mission progress
          and academic performance analytics require
          approved Module 1 integration. No estimated
          or fabricated learning statistics are displayed.
        </p>
      </section>

      <footer className="pb-4 text-center text-xs text-[#50665A]">
        ZIRO AI PATASHALA &middot; Reports & Analytics
      </footer>

    </div>
  );
}