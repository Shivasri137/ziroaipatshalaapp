
import Link from "next/link";

const navigation = [
  {
    label: "Overview",
    href: "/parent",
  },
  {
    label: "My Children",
    href: "/parent#children",
  },
  {
    label: "Attendance",
    href: "/parent#attendance",
  },
  {
    label: "Learning Progress",
    href: "/parent/learning",
  },
  {
    label: "Privacy and Consent",
    href: "/parent#consent",
  },
  {
    label: "Reports & Analytics",
    href: "/parent/reports",
  },
];

export default function ParentSidebar() {
  return (
    <aside
      className="w-full bg-[#153D32] p-5 text-white
                 lg:min-h-screen lg:w-64 lg:shrink-0"
    >
      <Link href="/parent">
        <h1 className="text-2xl font-bold">
          ZIRO AI
        </h1>

        <p className="text-xs tracking-widest text-green-200">
          PATASHALA
        </p>
      </Link>

      <p className="mt-6 text-xs uppercase tracking-wider text-green-200">
        Parent Portal
      </p>

      <nav
        aria-label="Parent navigation"
        className="mt-4 flex flex-wrap gap-2 lg:flex-col"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg px-4 py-3 text-sm
                       transition hover:bg-[#239B70]
                       focus-visible:outline-2
                       focus-visible:outline-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <form
        action="/auth/logout"
        method="POST"
        className="mt-8"
      >
        <button
          type="submit"
          className="w-full rounded-lg border
                     border-white/30 px-4 py-3
                     text-left text-sm
                     hover:bg-white/10"
        >
          Sign out
        </button>
      </form>
    </aside>
  );
}
