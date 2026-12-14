
const navigation = [
  {
    label: "Overview",
    href: "/school#overview",
  },
  {
    label: "Students",
    href: "/school#students",
  },
  {
    label: "Batches",
    href: "/school#batches",
  },
  {
    label: "Attendance",
    href: "/school#attendance",
  },
  {
    label: "Staff",
    href: "/school#staff",
  },
  {
    label: "Learning Analytics",
    href: "/school/learning",
  },
  {
    label: "Reports & Analytics",
    href: "/school/reports",
  },
];

export default function SchoolSidebar() {
  return (
    <aside
      className="w-full bg-[#153D32] p-5
                 text-white lg:min-h-screen
                 lg:w-64 lg:shrink-0"
    >
      <h1 className="text-2xl font-bold">
        ZIRO AI
      </h1>

      <p className="text-xs tracking-widest text-green-200">
        PATASHALA
      </p>

      <p className="mt-6 text-xs uppercase tracking-wider text-green-200">
        School Management
      </p>

      <nav
        aria-label="School navigation"
        className="mt-4 flex flex-wrap gap-2 lg:flex-col"
      >
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-lg px-4 py-3
                       text-sm transition
                       hover:bg-[#239B70]
                       focus-visible:outline-2
                       focus-visible:outline-white"
          >
            {item.label}
          </a>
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
