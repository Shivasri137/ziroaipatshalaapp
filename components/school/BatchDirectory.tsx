
import type {
  SchoolBatch,
} from "../../lib/school/types";

export default function BatchDirectory({
  batches,
}: {
  batches: SchoolBatch[];
}) {
  return (
    <section
      id="batches"
      className="scroll-mt-6 rounded-2xl
                 border border-[#DCE4DF]
                 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#153D32]">
            Batch Management
          </h2>

          <p className="mt-1 text-sm text-[#50665A]">
            View existing school batches.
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
          Create Batch — Disabled
        </button>
      </div>

      {batches.length === 0 ? (
        <p className="py-8 text-center text-sm text-[#50665A]">
          No batches available.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {batches.map((batch) => (
            <article
              key={batch.id}
              className="rounded-xl border
                         border-[#DCE4DF]
                         bg-[#F5F7F4] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-[#153D32]">
                  {batch.name}
                </h3>

                <span
                  className={
                    batch.isActive
                      ? "text-xs font-medium text-[#16734F]"
                      : "text-xs text-[#50665A]"
                  }
                >
                  {batch.isActive
                    ? "Active"
                    : "Inactive"}
                </span>
              </div>

              <p className="mt-3 text-sm">
                Grade: {batch.gradeLevel}
              </p>

              <p className="mt-2 text-sm">
                Academic year:
                {" "}
                {batch.academicYear}
              </p>

              <div className="mt-4 border-t border-[#DCE4DF] pt-4">
                <p className="text-2xl font-bold text-[#153D32]">
                  {batch.studentCount}
                </p>

                <p className="text-xs text-[#50665A]">
                  Active student memberships
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
