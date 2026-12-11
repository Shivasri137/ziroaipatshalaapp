
"use client";

import { useState } from "react";

import type {
  AdminSchool,
} from "../../lib/admin/types";

const PAGE_SIZE = 10;

type StatusFilter =
  | "all"
  | "active"
  | "inactive";

export default function SchoolDirectory({
  schools,
  truncated,
}: {
  schools: AdminSchool[];
  truncated: boolean;
}) {

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState<StatusFilter>("all");

  const [page, setPage] =
    useState(1);

  const filtered = schools.filter(
    (school) => {

      const query =
        search.trim().toLowerCase();

      const matchesSearch = [
        school.name,
        school.schoolCode,
        school.city ?? "",
        school.state ?? "",
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesStatus =
        status === "all" ||
        (
          status === "active" &&
          school.isActive
        ) ||
        (
          status === "inactive" &&
          !school.isActive
        );

      return (
        matchesSearch &&
        matchesStatus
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

  const visibleSchools =
    filtered.slice(
      (currentPage - 1) * PAGE_SIZE,
      currentPage * PAGE_SIZE
    );

  return (
    <section
      id="schools"
      className="scroll-mt-6 rounded-2xl
                 border border-[#DCE4DF]
                 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#153D32]">
            School Management
          </h2>

          <p className="mt-1 text-sm text-[#50665A]">
            View registered schools and
            their activation status.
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
          Add School — Disabled
        </button>
      </div>

      {truncated && (
        <p
          role="status"
          className="mt-4 rounded-lg
                     bg-amber-50 p-3
                     text-sm text-amber-900"
        >
          The directory is limited to
          the retrieved records. Search
          results may be incomplete.
        </p>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="school-search"
            className="block text-sm font-medium"
          >
            Search schools
          </label>

          <input
            id="school-search"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Name, code or location"
            className="mt-2 w-full rounded-lg
                       border border-[#DCE4DF]
                       px-4 py-3 text-sm
                       outline-[#239B70]"
          />
        </div>

        <div>
          <label
            htmlFor="school-status"
            className="block text-sm font-medium"
          >
            School status
          </label>

          <select
            id="school-status"
            value={status}
            onChange={(event) => {
             setStatus(event.target.value as StatusFilter);
             setPage(1);
            }}
            className="mt-2 w-full rounded-lg
                       border border-[#DCE4DF]
                       px-4 py-3 text-sm"
          >
            <option value="all">
              All schools
            </option>

            <option value="active">
              Active
            </option>

            <option value="inactive">
              Inactive
            </option>
          </select>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">

          <thead className="bg-[#E5EEE8] text-[#153D32]">
            <tr>
              {[
                "School",
                "Code",
                "Location",
                "Status",
                "Management",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="p-3"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {visibleSchools.map(
              (school) => (
                <tr
                  key={school.id}
                  className="border-b border-[#DCE4DF]"
                >
                  <td className="p-3 font-medium">
                    {school.name}
                  </td>

                  <td className="p-3">
                    {school.schoolCode}
                  </td>

                  <td className="p-3">
                    {[
                      school.city,
                      school.state,
                    ]
                      .filter(Boolean)
                      .join(", ") ||
                      "Not configured"}
                  </td>

                  <td className="p-3">
                    <span
                      className={
                        school.isActive
                          ? "font-medium text-[#16734F]"
                          : "text-[#50665A]"
                      }
                    >
                      {school.isActive
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </td>

                  <td className="p-3">
                    <button
                      type="button"
                      disabled
                      className="cursor-not-allowed
                                 rounded-lg
                                 bg-[#E5EEE8]
                                 px-3 py-2
                                 text-xs
                                 text-[#50665A]"
                    >
                      {school.isActive
                        ? "Deactivate"
                        : "Activate"}
                      {" — Disabled"}
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-[#50665A]">
          No matching schools found.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#50665A]">
          {filtered.length} matching schools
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
