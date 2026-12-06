
import type { ParentChild } from "../../lib/parent/types";

interface ChildCardProps {
  child: ParentChild;
}

export default function ChildCard({
  child,
}: ChildCardProps) {
  const attendance =
    child.attendance?.percentage ?? null;

  return (
    <article
      className="rounded-2xl border border-[#DCE4DF]
                 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0
                     items-center justify-center
                     rounded-full bg-[#E5EEE8]
                     text-xl font-bold text-[#153D32]"
        >
          {child.fullName?.charAt(0).toUpperCase()
            ?? "?"}
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#153D32]">
            {child.fullName ?? "Child relationship"}
          </h3>

          <p className="text-sm capitalize text-[#50665A]">
            {child.relationship}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span
          className="rounded-full bg-[#E5EEE8]
                     px-3 py-1 text-xs capitalize
                     text-[#153D32]"
        >
          Link: {child.linkStatus}
        </span>

        <span
          className="rounded-full bg-[#F5F7F4]
                     px-3 py-1 text-xs capitalize
                     text-[#153D32]"
        >
          Consent: {
            child.consentStatus.replaceAll("_", " ")
          }
        </span>
      </div>

      {!child.accessAvailable ? (
        <div
          className="mt-5 rounded-xl
                     bg-[#F5F7F4] p-4"
        >
          <p className="text-sm text-[#50665A]">
            Student information is unavailable.
            A verified relationship and valid
            consent are required.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F5F7F4] p-3">
              <p className="text-xs text-[#50665A]">
                Grade
              </p>

              <p className="mt-1 font-semibold text-[#153D32]">
                {child.gradeLevel ?? "Not assigned"}
              </p>
            </div>

            <div className="rounded-xl bg-[#F5F7F4] p-3">
              <p className="text-xs text-[#50665A]">
                Learning track
              </p>

              <p className="mt-1 font-semibold capitalize text-[#153D32]">
                {child.learningTrack ?? "Not assigned"}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between gap-2">
              <p className="text-sm font-medium text-[#153D32]">
                Attendance
              </p>

              <p className="text-sm font-bold text-[#239B70]">
                {attendance === null
                  ? "No data"
                  : `${attendance}%`}
              </p>
            </div>

            {attendance !== null && (
              <progress
                aria-label="Recorded attendance percentage"
                value={attendance}
                max={100}
                className="mt-3 h-3 w-full accent-[#239B70]"
              />
            )}

            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <p>
                Present: {child.attendance?.present ?? 0}
              </p>

              <p>
                Absent: {child.attendance?.absent ?? 0}
              </p>

              <p>
                Late: {child.attendance?.late ?? 0}
              </p>

              <p>
                Excused: {child.attendance?.excused ?? 0}
              </p>
            </div>

            <p className="mt-3 text-xs text-[#50665A]">
              Based on available attendance records
              for the last 30 calendar days.
            </p>
          </div>

          <div className="mt-5 border-t border-[#DCE4DF] pt-4">
            <p className="text-sm font-semibold text-[#153D32]">
              Learning progress
            </p>

            <p className="mt-1 text-xs text-[#50665A]">
              Available after student learning
              module integration.
            </p>
          </div>
        </>
      )}
    </article>
  );
}
