
import type {
  ReportData,
} from "../../lib/reports/types";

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
      className="rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-5"
    >
      <h2 className="text-lg font-bold text-[#153D32]">
        Report Filters
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">

        <div>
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
            defaultValue={
              report.range.from
            }
            className="mt-2 w-full rounded-lg
                       border border-[#DCE4DF]
                       p-3 text-sm"
          />
        </div>

        <div>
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
            defaultValue={
              report.range.to
            }
            className="mt-2 w-full rounded-lg
                       border border-[#DCE4DF]
                       p-3 text-sm"
          />
        </div>

        {report.role === "school" &&
          report.schools.length > 0 && (
            <div className="sm:col-span-2">

              <label
                htmlFor="report-school"
                className="block text-sm font-medium"
              >
                Authorized School
              </label>

              <select
                id="report-school"
                name="school"
                defaultValue={
                  report.selectedSchool?.id
                }
                className="mt-2 w-full rounded-lg
                           border border-[#DCE4DF]
                           p-3 text-sm"
              >
                {report.schools.map(
                  (school) => (
                    <option
                      key={school.id}
                      value={school.id}
                    >
                      {school.name}
                    </option>
                  )
                )}
              </select>
            </div>
          )}

      </div>

      <button
        type="submit"
        className="mt-5 rounded-lg
                   bg-[#153D32]
                   px-5 py-3 text-sm
                   text-white
                   hover:bg-[#239B70]"
      >
        Generate Report
      </button>

      <p className="mt-3 text-xs text-[#50665A]">
        Maximum reporting range: 90 days.
        Dates use UTC calendar days.
      </p>
    </form>
  );
}
