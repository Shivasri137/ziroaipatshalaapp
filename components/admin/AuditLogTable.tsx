
import type {
  AdminAuditEvent,
} from "../../lib/admin/types";

function formatDate(
  value: string
): string {
  const date = new Date(value);

  if (
    Number.isNaN(date.getTime())
  ) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat(
    "en-IN",
    {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }
  ).format(date);
}

function formatLabel(
  value: string
): string {
  return value.replace(/[._]/g, " ");
}

export default function AuditLogTable({
  events,
}: {
  events: AdminAuditEvent[];
}) {
  return (
    <section
      id="audit"
      className="scroll-mt-6 rounded-2xl
                 border border-[#DCE4DF]
                 bg-white p-5 sm:p-6"
    >
      <h2 className="text-xl font-bold text-[#153D32]">
        Security Audit Logs
      </h2>

      <p className="mt-2 text-sm text-[#50665A]">
        Latest 50 available audit events.
        Times are displayed in IST.
      </p>

      {events.length === 0 ? (
        <div className="mt-5 rounded-xl bg-[#F5F7F4] p-6 text-center">
          <p className="text-sm text-[#50665A]">
            No audit events are available.
          </p>

          <p className="mt-2 text-xs text-[#50665A]">
            This does not establish that
            no security incidents occurred.
          </p>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">

            <thead className="bg-[#E5EEE8] text-[#153D32]">
              <tr>
                <th scope="col" className="p-3">
                  Action
                </th>

                <th scope="col" className="p-3">
                  Entity
                </th>

                <th scope="col" className="p-3">
                  Recorded At
                </th>
              </tr>
            </thead>

            <tbody>
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="border-b border-[#DCE4DF]"
                >
                  <td className="p-3 capitalize">
                    {formatLabel(event.action)}
                  </td>

                  <td className="p-3 capitalize">
                    {formatLabel(
                      event.entityType
                    )}
                  </td>

                  <td className="p-3">
                    {formatDate(
                      event.createdAt
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-5 text-xs text-[#50665A]">
        Actor identifiers, student identifiers,
        entity identifiers and raw audit
        metadata are not displayed.
        Trusted audit event collection
        remains pending.
      </p>
    </section>
  );
}
