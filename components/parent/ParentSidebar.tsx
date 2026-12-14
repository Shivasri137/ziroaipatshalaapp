import ResponsiveSidebar
  from "../platform/ResponsiveSidebar";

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
    <ResponsiveSidebar
      title="Parent Portal"
      home="/parent"
      navigation={navigation}
    />
  );
}