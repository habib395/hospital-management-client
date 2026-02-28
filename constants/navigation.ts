import { NavLink } from "@/app/types/sidebar";

export const adminNavLinks: NavLink[] = [
  { name: "Dashboard", icon: "House", href: "/admin" },
  { name: "Doctors", icon: "Stethoscope", href: "/admin/all-doctors" },
  { name: "Donations", icon: "DollarSign", href: "/admin/all-donations" },
  { name: "Add Patient", icon: "Users", href: "/admin/assign-patient" },
  { name: "All Patient", icon: "UserCog", href: "/admin/all-patients" },
  { name: "Salary", icon: "FileText", href: "/admin/salary" },
  { name: "Other Costs", icon: "PlusCircle", href: "/admin/other-costs" },
  { name: "Staffs", icon: "Settings", href: "/admin/staffs" },
  { name: "Message", icon: "Mail", href: "/admin/message" },
  { name: "Change Password", icon: "Lock", href: "/admin/change-password" },
  {
    name: "Edit Zone",
    icon: "Edit",
    type: "parent",
    SubLink: [
      {
        name: "Payment Method",
        icon: "DollarSign",
        href: "/admin/edit-payment-method",
      },
      { name: "How We Work", icon: "Building2", href: "/admin/how-we-Work" },
      { name: "Make Impact", icon: "Eye", href: "/admin/make-Impact" },
      { name: "Vision Mission", icon: "List", href: "/admin/vission-mission" },
      { name: "Contact Info", icon: "Contact", href: "/admin/contact-info" },
      { name: "Email Edit", icon: "Mail", href: "/admin/edit-email" },
    ],
  },
];

export const doctorNavLinks: NavLink[] = [
  { name: "Dashboard", icon: "House", href: "/doctor" },
  { name: "Patients Pending", icon: "Users", href: "/doctor/pending-patient" },
  { name: "My Patients", icon: "FileText", href: "/doctor/patients" },
  { name: "My Salary", icon: "PlusCircle", href: "/doctor/my-salary" },
  { name: "My Profile", icon: "Calendar", href: "/doctor/me" },
  { name: "Change Password", icon: "Lock", href: "/doctor/change-password" },
];

export const staffNavLink: NavLink[] = [
  { name: "Dashboard", icon: "House", href: "/admin" },
  {
    name: "Doctors",
    icon: "Stethoscope",
    href: "/admin/all-doctors",
    permission: ["view-doctor"],
  },
  {
    name: "Add Doctor",
    icon: "PlusCircle",
    href: "/admin/add-doctor",
    permission: ["add-doctor"],
  },
  {
    name: "All Donation",
    icon: "DollarSign",
    href: "/admin/all-donations",
    permission: ["view-all-donations"],
  },
  {
    name: "Add Patient",
    icon: "Users",
    href: "/admin/assign-patient",
    permission: ["assign-patient"],
  },
  { name: "My Profile", icon: "User", href: "/staff/me" },
  { name: "Change Password", icon: "Lock", href: "/staff/change-password" },
];
