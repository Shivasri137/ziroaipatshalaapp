import type {
  DailyAttendance,
} from "../../lib/reports/types";

export default function AttendanceChart({
  daily,
}: {
  daily: DailyAttendance[];
}) {
  return (
    <section
      aria-labelledby="attendance-chart-heading"
      className="min-w-0 rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-4 sm:p-6"
    >
      <h2
        id="attendance-chart-heading"
        className="text-xl font-bold text-[#153D32]"
      >
        Daily Attendance Trend
      </h2>

      <p className="mt-2 text-sm text-[#50665A]">
        Attendance rates calculated from
        recorded batch attendance events.
      </p>

      {daily.length === 0 ? (
        <div className="mt-5 rounded-xl
                        bg-[#F5F7F4] p-6 text-center">

          <p className="font-medium text-[#153D32]">
            No attendance records
          </p>

          <p className="mt-2 text-sm text-[#50665A]">
            No attendance records are available
            for this date range.
          </p>
        </div>
      ) : (
        <>
          <p
            id="attendance-scroll-help"
            className="mt-4 text-xs text-[#50665A]"
          >
            Scroll to view all recorded dates.
          </p>

          <div
            role="region"
            aria-label="Daily attendance records"
            aria-describedby="attendance-scroll-help"
            tabIndex={0}
            className="mt-3 max-h-[500px]
                       min-w-0 overflow-y-auto
                       rounded-xl pr-2
                       focus-visible:outline-2
                       focus-visible:outline-offset-2
                       focus-visible:outline-[#153D32]"
          >
            <ul className="space-y-3">
              {daily.map((item) => (
                <li
                  key={item.date}
                  className="min-w-0 rounded-xl
                             border border-[#DCE4DF]
                             bg-[#F5F7F4] p-3 sm:p-4"
                >
                  <div className="mb-3 flex flex-wrap
                                  items-center
                                  justify-between
                                  gap-2 text-sm">

                    <time
                      dateTime={item.date}
                      className="font-medium text-[#202923]"
                    >
                      {item.date}
                    </time>

                    <strong className="text-[#153D32]">
                      {item.summary.percentage === null
                        ? "No rate"
                        : `${item.summary.percentage}%`}
                    </strong>
                  </div>

                  {item.summary.percentage !== null ? (
                    <progress
                      aria-label={`Attendance on ${item.date}`}
                      value={item.summary.percentage}
                      max={100}
                      className="block h-3 w-full
                                 accent-[#239B70]"
                    />
                  ) : (
                    <p className="text-xs text-[#50665A]">
                      No countable attendance records.
                    </p>
                  )}

                  <p className="mt-3 text-xs text-[#50665A]">
                    {item.summary.total} recorded events
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <p className="mt-5 text-xs text-[#50665A]">
        Dates without records are omitted.
        Missing records are not treated as absences.
      </p>
    </section>
  );
}