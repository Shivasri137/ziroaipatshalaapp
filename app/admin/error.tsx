
"use client";

export default function AdminError({
  reset,
}: {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-8 text-center"
    >
      <h2 className="text-xl font-bold text-[#153D32]">
        Administration Dashboard Unavailable
      </h2>

      <p className="mt-3 text-sm text-[#50665A]">
        We could not securely retrieve
        platform information.
        Please try again.
      </p>

      <button
        type="button"
        onClick={reset}
        className="mt-5 rounded-lg
                   bg-[#153D32] px-5 py-3
                   text-sm text-white
                   hover:bg-[#239B70]"
      >
        Try Again
      </button>
    </div>
  );
}
