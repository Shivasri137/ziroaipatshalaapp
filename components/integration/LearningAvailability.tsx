import Link from "next/link";

import {
  LEARNING_METRICS,
  type IntegrationRole,
} from "../../lib/integration/contracts";

import {
  getIntegrationStatus,
} from "../../lib/integration/availability";

interface Props {
  role: IntegrationRole;
}

const pageContent = {
  parent: {
    title: "Child Learning Progress",
    description:
      "View verified learning progress for authorized children.",
  },
  school: {
    title: "School Learning Analytics",
    description:
      "View verified learning insights for authorized school students.",
  },
  admin: {
    title: "Platform Integration",
    description:
      "Monitor learning integration readiness and release requirements.",
  },
};

const blockerLabels = {
  PERSISTENCE_PENDING:
    "Trusted learning-record persistence",
  IDENTITY_VERIFICATION_PENDING:
    "Shared student identity verification",
  CONSENT_REVIEW_PENDING:
    "Learning-specific consent review",
  SCHOOL_ISOLATION_PENDING:
    "School-level data isolation",
  SECURITY_TESTING_PENDING:
    "Authenticated integration security testing",
};

export default function LearningAvailability({
  role,
}: Props) {
  const content = pageContent[role];
  const status = getIntegrationStatus(role);

  return (
    <section className="space-y-6 p-4 md:p-8">

      <header className="space-y-3">
        <Link
          href={`/${role}`}
          className="inline-flex rounded-lg border
                     border-[#DCE4DF] bg-white px-4 py-2
                     text-sm font-semibold text-[#153D32]
                     hover:bg-[#E5EEE8]
                     focus-visible:outline-2"
        >
          Back to dashboard
        </Link>

        <p className="text-xs font-semibold uppercase
                      tracking-widest text-[#239B70]">
          ZIRO AI PATASHALA
        </p>

        <h1 className="text-2xl font-bold
                       text-[#153D32] md:text-3xl">
          {content.title}
        </h1>

        <p className="text-sm text-gray-600">
          {content.description}
        </p>
      </header>

      <section
        role="status"
        className="rounded-2xl border border-[#E8B86D]
                   bg-amber-50 p-5 md:p-6"
      >
        <p className="text-xs font-semibold uppercase
                      tracking-wider text-amber-800">
          Integration status
        </p>

        <h2 className="mt-2 text-xl font-bold
                       text-amber-950">
          Learning integration pending
        </h2>

        <p className="mt-3 text-sm leading-relaxed
                      text-amber-900">
          Verified learning reports are not available
          yet. Secure identity, persistent records,
          consent and authorization must be verified
          before learning statistics can be displayed.
        </p>
      </section>

      {role !== "admin" && (
        <section aria-label="Learning metrics">

          <h2 className="mb-4 text-lg font-bold
                         text-[#153D32]">
            Learning overview
          </h2>

          <div className="grid grid-cols-1 gap-4
                          sm:grid-cols-2 xl:grid-cols-4">

            {LEARNING_METRICS.map((metric) => (
              <article
                key={metric.key}
                className="rounded-2xl border
                           border-[#DCE4DF] bg-white p-5
                           shadow-sm"
              >
                <div className="mb-4 h-1 w-10
                                rounded-full
                                bg-[#239B70]" />

                <h3 className="text-sm font-medium
                               text-gray-600">
                  {metric.label}
                </h3>

                <p className="mt-3 text-3xl font-bold
                              text-[#153D32]">
                  <span aria-hidden="true">—</span>
                  <span className="sr-only">
                    Unavailable
                  </span>
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  Verified data unavailable
                </p>
              </article>
            ))}

          </div>
        </section>
      )}

      {role === "admin" && (
        <section className="grid gap-4
                            sm:grid-cols-3">

          {[
            {
              label: "Contract version",
              value: status.version,
            },
            {
              label: "Learning records",
              value: "Unavailable",
            },
            {
              label: "Learning writes",
              value: "Disabled",
            },
          ].map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border
                         border-[#DCE4DF] bg-white p-5"
            >
              <p className="text-sm text-gray-600">
                {item.label}
              </p>

              <p className="mt-3 text-xl font-bold
                            text-[#153D32]">
                {item.value}
              </p>
            </article>
          ))}

        </section>
      )}

      <section className="rounded-2xl border
                          border-[#DCE4DF] bg-white p-6">

        <h2 className="text-lg font-bold
                       text-[#153D32]">
          {role === "admin"
            ? "Integration release requirements"
            : "Privacy and security"}
        </h2>

        {role === "admin" ? (
          <ul className="mt-4 space-y-3">
            {status.blockers.map((blocker) => (
              <li
                key={blocker}
                className="flex flex-wrap items-center
                           justify-between gap-3 rounded-lg
                           bg-[#F5F7F4] p-3 text-sm"
              >
                <span className="text-[#202923]">
                  {blockerLabels[blocker]}
                </span>

                <span className="font-semibold
                                 text-amber-800">
                  Pending
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 space-y-3
                          text-sm text-gray-700">
            <p>
              Management access requires authentication
              and the correct assigned role.
            </p>

            <p>
              No unverified student scores or
              completion records are displayed.
            </p>

            <p>
              Learning records will only be exposed
              after consent and scope authorization
              are implemented and verified.
            </p>
          </div>
        )}

      </section>

      <footer className="rounded-xl bg-[#E5EEE8]
                         p-4 text-xs text-[#153D32]">
        Integration contract v{status.version}.
        Unavailable information is not treated as
        zero student progress.
      </footer>

    </section>
  );
}