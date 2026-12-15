import { redirect } from "next/navigation";

import {
  requirePageRole,
  AuthorizationError,
} from "../../../lib/auth/guards";

import {
  getReport,
} from "../../../lib/reports/queries";

import {
  ReportInputError,
} from "../../../lib/reports/date-range";

import {
  validateReportFilters,
} from "../../../lib/reports/filters";

import ReportDashboard from "../../../components/reports/ReportDashboard";

export const dynamic = "force-dynamic";

export default async function SchoolReports({
  searchParams,
}: {
  searchParams: Promise<
    Record<
      string,
      string | string[] | undefined
    >
  >;
}) {
  await requirePageRole(["school"]);

  try {
    const params = await searchParams;

    const filters = validateReportFilters(
      params,
      "school"
    );

    const report = await getReport(
      "school",
      filters
    );

    return (
      <ReportDashboard report={report} />
    );

  } catch (error) {
    if (
      error instanceof AuthorizationError
    ) {
      redirect(
        error.status === 401
          ? "/login"
          : "/access-denied"
      );
    }

    if (
      error instanceof ReportInputError
    ) {
      return (
        <section className="rounded-xl bg-white p-6">
          <h1 className="text-xl font-bold text-[#153D32]">
            Invalid Report Request
          </h1>

          <p className="mt-3 text-sm">
            {error.message}
          </p>

          <a
            href="/school/reports"
            className="mt-4 inline-block underline"
          >
            Reset Filters
          </a>
        </section>
      );
    }

    throw error;
  }
}