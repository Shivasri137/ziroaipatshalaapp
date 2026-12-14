import ResponsiveSidebar
  from "../platform/ResponsiveSidebar";

const navigation = [
  {
    label: "Overview",
    href: "/admin",
  },
  {
    label: "Schools",
    href: "/admin#schools",
  },
  {
    label: "User Management",
    href: "/admin#users",
  },
  {
    label: "Role Management",
    href: "/admin#roles",
  },
  {
    label: "Curriculum",
    href: "/admin#curriculum",
  },
  {
    label: "Audit Logs",
    href: "/admin#audit",
  },
  {
    label: "Security",
    href: "/admin#security",
  },
  {
    label: "Reports & Analytics",
    href: "/admin/reports",
  },
  {
    label: "Integration Status",
    href: "/admin/integration",
  },
];

export default function AdminSidebar() {
  return (
    <ResponsiveSidebar
      title="Platform Administration"
      home="/admin"
      navigation={navigation}
    />
  );
}