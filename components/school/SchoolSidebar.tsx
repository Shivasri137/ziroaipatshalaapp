import ResponsiveSidebar
  from "../platform/ResponsiveSidebar";

const navigation = [
  {
    label: "Overview",
    href: "/school",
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
    <ResponsiveSidebar
      title="School Management"
      home="/school"
      navigation={navigation}
    />
  );
}