"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export interface NavigationItem {
  label: string;
  href: string;
}

interface Props {
  title: string;
  home: string;
  navigation: readonly NavigationItem[];
}

export default function ResponsiveSidebar({
  title,
  home,
  navigation,
}: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const toggleRef =
    useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [open]);

  return (
    <aside
      className="w-full shrink-0 bg-[#153D32]
                 text-white lg:min-h-screen lg:w-64"
    >
      <div className="flex items-center
                      justify-between gap-3 p-5">

        <Link
          href={home}
          prefetch={false}
          className="rounded-md"
          onClick={() => setOpen(false)}
        >
          <span className="block text-2xl font-bold">
            ZIRO AI
          </span>

          <span className="block text-xs
                           tracking-widest text-green-200">
            PATASHALA
          </span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="management-navigation"
          aria-label={
            open
              ? "Close navigation"
              : "Open navigation"
          }
          onClick={() => setOpen(!open)}
          className="flex min-h-11 min-w-11
                     items-center justify-center
                     rounded-lg border border-white/30
                     hover:bg-white/10 lg:hidden"
        >
          {open ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="management-navigation"
        className={`${
          open ? "block" : "hidden"
        } px-5 pb-5 lg:block`}
      >
        <p className="mb-4 text-xs uppercase
                      tracking-widest text-green-200">
          {title}
        </p>

        <nav
          aria-label={`${title} navigation`}
          className="flex flex-col gap-2"
        >
          {navigation.map((item) => {
            const active =
              !item.href.includes("#") &&
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                aria-current={
                  active ? "page" : undefined
                }
                onClick={() => {
                  setOpen(false);

                  if (
                    window.matchMedia(
                      "(max-width: 1023px)"
                    ).matches
                  ) {
                    toggleRef.current?.focus();
                  }
                }}
                className={`flex min-h-11
                            items-center rounded-lg
                            px-4 py-3 text-sm
                            transition-colors
                            focus-visible:outline-white
                            ${
                              active
                                ? "bg-[#E5EEE8] font-semibold text-[#153D32]"
                                : "hover:bg-white/10"
                            }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <form
          action="/auth/logout"
          method="POST"
          className="mt-8"
        >
          <button
            type="submit"
            className="min-h-11 w-full rounded-lg
                       border border-white/30
                       px-4 py-3 text-left text-sm
                       hover:bg-white/10
                       focus-visible:outline-white"
          >
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}