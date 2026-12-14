import type { ReactNode } from "react";

interface Props {
  mainId: string;
  sidebar: ReactNode;
  children: ReactNode;
}

export default function ManagementShell({
  mainId,
  sidebar,
  children,
}: Props) {
  return (
    <div
      className="min-h-dvh bg-[#F5F7F4]
                 text-[#202923] lg:flex"
    >
      <a
        href={`#${mainId}`}
        className="sr-only focus:not-sr-only
                   focus:fixed focus:left-4
                   focus:top-4 focus:z-50
                   focus:rounded-lg focus:bg-white
                   focus:p-4 focus:text-[#153D32]"
      >
        Skip to main content
      </a>

      {sidebar}

      <main
        id={mainId}
        tabIndex={-1}
        className="w-full min-w-0 flex-1
                   p-3 sm:p-6 lg:p-8"
      >
        <div className="mx-auto w-full
                        max-w-[1600px] min-w-0">
          {children}
        </div>
      </main>
    </div>
  );
}