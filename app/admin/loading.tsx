
export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-6"
    >
      <p className="text-sm text-[#50665A]">
        Loading administration dashboard...
      </p>

      <div
        aria-hidden="true"
        className="h-40 animate-pulse
                   rounded-2xl bg-[#E5EEE8]"
      />

      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-4
                   sm:grid-cols-2 xl:grid-cols-4"
      >
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-32 animate-pulse
                       rounded-2xl bg-[#E5EEE8]"
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="h-64 animate-pulse
                   rounded-2xl bg-[#E5EEE8]"
      />

      <div
        aria-hidden="true"
        className="h-48 animate-pulse
                   rounded-2xl bg-[#E5EEE8]"
      />
    </div>
  );
}
