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
      className="min-h-dvh w-full min-w-0
                 bg-[#F5F7F4] text-[#202923]
                 lg:flex lg:items-start"
    >
      <a
        href={`#${mainId}`}
        className="sr-only focus:not-sr-only
                   focus:fixed focus:left-4
                   focus:top-4 focus:z-50
                   focus:rounded-lg focus:bg-white
                   focus:px-5 focus:py-3
                   focus:font-semibold
                   focus:text-[#153D32]
                   focus:shadow-lg"
      >
        Skip to main content
      </a>

      {sidebar}

      <main
        id={mainId}
        tabIndex={-1}
        className="w-full min-w-0 max-w-full
                   flex-1 p-3 sm:p-6 lg:p-8"
      >
        <div
          className="mx-auto w-full min-w-0
                     max-w-[1600px]"
        >
          {children}
        </div>
      </main>
    </div>
  );
}