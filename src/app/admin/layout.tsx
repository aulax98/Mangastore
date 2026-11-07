import AdminNav from "@/components/admin/AdminNav";

export const metadata = {
  title: { default: "Admin | MangaStore", template: "%s | Admin MangaStore" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#0F0F0F" }}>
      <AdminNav />
      <main style={{ flex: 1, overflowX: "hidden" }}>
        {children}
      </main>
    </div>
  );
}
