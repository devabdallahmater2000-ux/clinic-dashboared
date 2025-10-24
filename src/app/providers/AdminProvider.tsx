// providers/AdminProvider.tsx
"use client";

import { useEffect } from "react";
import { IADMIN_INFO } from "@/lib/types";
import { useAdminStore } from "@/store/auth";
import { ADMIN_INFO } from "@/lib/constants";
// import { clearInvalidCookie } from "@/lib/cookies";

export function AdminProvider({
  initialAdmin,
  children,
}: {
  initialAdmin: IADMIN_INFO | null;
  children: React.ReactNode;
}) {
  const { setAdmin, loadAdminFromCookie } = useAdminStore();

  useEffect(() => {
    // استخدام setAdmin لتعيين البيانات الأولية من الـ cookie
    if (initialAdmin) {
      setAdmin(initialAdmin);
    } else {
      // إذا لم تكن هناك بيانات صالحة، حاول تحميلها من الـ cookie
      loadAdminFromCookie();
    }
  }, [initialAdmin, setAdmin, loadAdminFromCookie]);

  // إضافة useEffect إضافي لضمان تحميل البيانات
  useEffect(() => {
    // إذا لم تكن هناك بيانات بعد فترة قصيرة، استخدم البيانات الافتراضية
    const timer = setTimeout(() => {
      const currentAdmin = useAdminStore.getState().admin;
      if (!currentAdmin) {
        console.log("No admin data found, using default data");
        setAdmin(ADMIN_INFO);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [setAdmin]);

  return <>{children}</>;
}
