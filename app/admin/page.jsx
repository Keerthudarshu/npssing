import AdminDashboard from "./AdminDashboard";

export const metadata = {
  title: "Admin Panel | NPS Singanayakanahalli",
  description: "Admissions, Applications, Enquiries, Payments & Hooks Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
