
interface ManagementPanelProps {
  id: string;
  title: string;
  description: string;
  actions: string[];
  note: string;
}

export default function ManagementPanel({
  id,
  title,
  description,
  actions,
  note,
}: ManagementPanelProps) {
  return (
    <section
      id={id}
      className="scroll-mt-6 rounded-2xl
                 border border-[#DCE4DF]
                 bg-white p-6"
    >
      <h2 className="text-xl font-bold text-[#153D32]">
        {title}
      </h2>

      <p className="mt-2 text-sm text-[#50665A]">
        {description}
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <button
            key={action}
            type="button"
            disabled
            className="cursor-not-allowed
                       rounded-xl
                       border border-[#DCE4DF]
                       bg-[#F5F7F4]
                       p-4 text-left
                       text-sm text-[#50665A]"
          >
            <span className="block font-medium">
              {action}
            </span>

            <span className="mt-1 block text-xs">
              Currently disabled
            </span>
          </button>
        ))}
      </div>

      <p className="mt-5 text-xs text-[#50665A]">
        {note}
      </p>
    </section>
  );
}
