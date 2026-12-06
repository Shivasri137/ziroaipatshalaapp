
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
      className="rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-5 sm:p-6"
    >
      <h2 className="text-xl font-bold text-[#153D32]">
        Daily Attendance Trend
      </h2>

      <p className="mt-2 text-sm text-[#50665A]">
        Attendance rates calculated from
        recorded batch attendance events.
      </p>

      {daily.length === 0 ? (
        <p className="py-8 text-center text-sm text-[#50665A]">
          No attendance records are
          available for this date range.
        </p>
      ) : (
        <div className="mt-6 max-h-[500px] space-y-4 overflow-y-auto">

          {daily.map((item) => (
            <div key={item.date}>

              <div className="mb-2 flex items-center justify-between gap-3 text-sm">

                <span>
                  {item.date}
                </span>

                <strong className="text-[#153D32]">
                  {item.summary.percentage === null
                    ? "No rate"
                    : `${item.summary.percentage}%`}
                </strong>

              </div>

              {item.summary.percentage !== null ? (
                <progress
                  aria-label={
                    `Attendance on ${item.date}`
                  }
                  value={
                    item.summary.percentage
                  }
                  max={100}
                  className="h-3 w-full accent-[#239B70]"
                />
              ) : (
                <p className="text-xs text-[#50665A]">
                  No countable attendance
                  records.
                </p>
              )}

              <p className="mt-1 text-xs text-[#50665A]">
                {item.summary.total}
                {" recorded events"}
              </p>

            </div>
          ))}

        </div>
      )}

      <p className="mt-5 text-xs text-[#50665A]">
        Dates without records are omitted.
        Missing records are not treated
        as absences.
      </p>
    </section>
  );
}
