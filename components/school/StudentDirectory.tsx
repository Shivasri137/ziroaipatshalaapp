
"use client";

import { useState } from "react";

import type {
  SchoolStudent,
} from "../../lib/school/types";

const PAGE_SIZE = 10;

export default function StudentDirectory({
  students,
}: {
  students: SchoolStudent[];
}) {
  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const filtered = students.filter(
    (student) => {
      const query =
        search.trim().toLowerCase();

      return [
        student.fullName ?? "",
        String(student.gradeLevel ?? ""),
        student.learningTrack ?? "",
      ].some((value) =>
        value.toLowerCase().includes(query)
      );
    }
  );

  const totalPages = Math.max(
    1,
    Math.ceil(
      filtered.length / PAGE_SIZE
    )
  );

  const currentPage = Math.min(
    page,
    totalPages
  );

  const visibleStudents =
    filtered.slice(
      (currentPage - 1) * PAGE_SIZE,
      currentPage * PAGE_SIZE
    );

  return (
    <section
      id="students"
      className="scroll-mt-6 rounded-2xl
                 border border-[#DCE4DF]
                 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#153D32]">
            Student Directory
          </h2>

          <p className="mt-1 text-sm text-[#50665A]">
            View authorized student profiles.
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
          Add Student — Disabled
        </button>
      </div>

      <label
        htmlFor="student-search"
        className="mt-5 block text-sm font-medium"
      >
        Search students
      </label>

      <input
        id="student-search"
        type="search"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setPage(1);
        }}
        placeholder="Search name, grade or track"
        className="mt-2 w-full rounded-lg
                   border border-[#DCE4DF]
                   px-4 py-3 text-sm
                   outline-[#239B70]"
      />

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-[#E5EEE8] text-[#153D32]">
            <tr>
              <th scope="col" className="p-3">
                Student Name
              </th>

              <th scope="col" className="p-3">
                Grade
              </th>

              <th scope="col" className="p-3">
                Learning Track
              </th>
            </tr>
          </thead>

          <tbody>
            {visibleStudents.map(
              (student) => (
                <tr
                  key={student.id}
                  className="border-b border-[#DCE4DF]"
                >
                  <td className="p-3 font-medium">
                    {student.fullName ??
                      "Name unavailable"}
                  </td>

                  <td className="p-3">
                    {student.gradeLevel ??
                      "Not assigned"}
                  </td>

                  <td className="p-3 capitalize">
                    {student.learningTrack ??
                      "Not assigned"}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-[#50665A]">
          No matching student profiles.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#50665A]">
          {filtered.length} matching students
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setPage(currentPage - 1)
            }
            className="rounded-lg border
                       border-[#DCE4DF]
                       px-3 py-2 text-sm
                       disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm">
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={
              currentPage >= totalPages
            }
            onClick={() =>
              setPage(currentPage + 1)
            }
            className="rounded-lg border
                       border-[#DCE4DF]
                       px-3 py-2 text-sm
                       disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
