import type { Metadata } from "next";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { AdminProvider } from "../providers/AdminProvider";
import { getAdminFromServerCookie } from "@/lib/server-cookies";

export const metadata: Metadata = {
  title: "Clinic Dashboard",
  description: "Medical Clinic Management",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // استخدام الدالة الجديدة لقراءة بيانات الـ admin من الـ cookie
  const admin = await getAdminFromServerCookie();

  console.log({ admin });
  return (
    <AdminProvider initialAdmin={admin}>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1  bg-secondary overflow-auto">
            <div className="p-8">{children}</div>
          </main>
        </div>
      </div>
    </AdminProvider>
  );
}
