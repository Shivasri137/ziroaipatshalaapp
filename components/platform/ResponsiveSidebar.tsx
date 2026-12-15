"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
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
  const navigationId = useId();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px)"
    );

    function handleResize() {
      if (desktop.matches) {
        if (document.activeElement === toggleRef.current) {
          brandRef.current?.focus();
        }

        setOpen(false);
      } else {
        if (
          panelRef.current?.contains(
            document.activeElement
          )
        ) {
          toggleRef.current?.focus();
        }

        setOpen(false);
      }
    }

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener("change", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (
        event.key === "Escape" &&
        window.matchMedia("(max-width: 1023px)").matches
      ) {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function closeNavigation() {
    if (
      window.matchMedia("(max-width: 1023px)").matches &&
      panelRef.current?.contains(document.activeElement)
    ) {
      toggleRef.current?.focus();
    }

    setOpen(false);
  }

  return (
    <aside
      aria-label={title}
      className="w-full min-w-0 shrink-0
                 bg-[#153D32] text-white
                 lg:sticky lg:top-0 lg:h-dvh
                 lg:w-64 lg:self-start
                 lg:overflow-y-auto"
    >
      <div className="flex items-center justify-between
                      gap-3 p-4 sm:p-5">

        <Link
          ref={brandRef}
          href={home}
          prefetch={false}
          onClick={closeNavigation}
          className="min-w-0 rounded-md
                     focus-visible:outline-white"
        >
          <span className="block text-xl font-bold sm:text-2xl">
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
          aria-controls={navigationId}
          aria-label={
            open
              ? "Close navigation"
              : "Open navigation"
          }
          onClick={() => setOpen((previous) => !previous)}
          className="flex min-h-11 min-w-11 shrink-0
                     items-center justify-center
                     rounded-lg border border-white/40
                     hover:bg-white/10
                     focus-visible:outline-white
                     lg:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      <div
        ref={panelRef}
        id={navigationId}
        data-management-navigation
        className={`${
          open ? "block" : "hidden"
        } min-w-0 px-4 pb-5 sm:px-5 lg:block`}
      >
        <p className="mb-4 break-words text-xs
                      uppercase tracking-widest
                      text-green-200">
          {title}
        </p>

        <nav aria-label={`${title} navigation`}>
          <ul className="flex flex-col gap-2">
            {navigation.map((item) => {
              const active =
                !item.href.includes("#") &&
                pathname === item.href;

              return (
                <li key={item.href} className="min-w-0">
                  <Link
                    href={item.href}
                    prefetch={false}
                    aria-current={
                      active ? "page" : undefined
                    }
                    onClick={closeNavigation}
                    className={`flex min-h-11 min-w-0
                                items-center rounded-lg
                                px-4 py-3 text-sm
                                break-words
                                transition-colors
                                motion-reduce:transition-none
                                focus-visible:outline-white ${
                                  active
                                    ? "bg-[#E5EEE8] font-semibold text-[#153D32]"
                                    : "hover:bg-white/10"
                                }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <form
          action="/auth/logout"
          method="POST"
          className="mt-8"
        >
          <button
            type="submit"
            className="min-h-11 w-full rounded-lg
                       border border-white/40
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