import type { ReportData } from "../../lib/reports/types";

const inputClass =
  "mt-2 block min-h-11 w-full min-w-0 max-w-full " +
  "rounded-lg border border-[#DCE4DF] bg-white " +
  "px-3 py-3 text-base sm:text-sm " +
  "focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 " +
  "focus-visible:outline-[#153D32]";

export default function ReportFilters({
  report,
}: {
  report: ReportData;
}) {
  const today = new Date()
    .toISOString()
    .slice(0, 10);

  return (
    <form
      method="GET"
      action={`/${report.role}/reports`}
      aria-labelledby="report-filters-heading"
      aria-describedby="report-filters-help"
      className="min-w-0 rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-4 sm:p-6"
    >
      <h2
        id="report-filters-heading"
        className="text-lg font-bold text-[#153D32]"
      >
        Report Filters
      </h2>

      <p
        id="report-filters-help"
        className="mt-2 text-sm text-[#50665A]"
      >
        Select a reporting period of up to 90 days.
        Dates use UTC calendar days.
      </p>

      <div className="mt-5 grid grid-cols-1
                      gap-4 sm:grid-cols-2">

        <div className="min-w-0">
          <label
            htmlFor="report-from"
            className="block text-sm font-medium"
          >
            Start Date
          </label>

          <input
            id="report-from"
            name="from"
            type="date"
            required
            max={today}
            defaultValue={report.range.from}
            className={inputClass}
          />
        </div>

        <div className="min-w-0">
          <label
            htmlFor="report-to"
            className="block text-sm font-medium"
          >
            End Date
          </label>

          <input
            id="report-to"
            name="to"
            type="date"
            required
            max={today}
            defaultValue={report.range.to}
            className={inputClass}
          />
        </div>

        {report.role === "school" &&
          report.schools.length > 0 && (
            <div className="min-w-0 sm:col-span-2">
              <label
                htmlFor="report-school"
                className="block text-sm font-medium"
              >
                Authorized School
              </label>

              <select
                id="report-school"
                name="school"
                defaultValue={report.selectedSchool?.id}
                className={inputClass}
              >
                {report.schools.map((school) => (
                  <option
                    key={school.id}
                    value={school.id}
                  >
                    {school.name}
                  </option>
                ))}
              </select>
            </div>
          )}
      </div>

      <div className="mt-5 flex flex-col
                      gap-3 sm:flex-row">

        <button
          type="submit"
          className="min-h-11 w-full rounded-lg
                     bg-[#153D32] px-5 py-3
                     text-sm font-semibold text-white
                     hover:bg-[#205442]
                     focus-visible:outline-2
                     focus-visible:outline-offset-2
                     focus-visible:outline-[#153D32]
                     sm:w-auto"
        >
          Generate Report
        </button>

        <a
          href={`/${report.role}/reports`}
          className="flex min-h-11 w-full
                     items-center justify-center
                     rounded-lg border border-[#DCE4DF]
                     px-5 py-3 text-sm font-medium
                     text-[#153D32]
                     hover:bg-[#E5EEE8]
                     focus-visible:outline-2
                     focus-visible:outline-offset-2
                     focus-visible:outline-[#153D32]
                     sm:w-auto"
        >
          Reset Filters
        </a>

      </div>
    </form>
  );
}