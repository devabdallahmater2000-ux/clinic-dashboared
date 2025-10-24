// store/useAdminStore.ts
import { create } from "zustand";
import { IADMIN_INFO } from "@/lib/types";
import { getAdminFromClientCookie } from "@/lib/cookies";

interface AdminState {
  admin: IADMIN_INFO | null;
  setAdmin: (admin: IADMIN_INFO | null) => void;
  loadAdminFromCookie: () => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  admin: null,
  setAdmin: (admin) => {
    set({ admin });
  },
  loadAdminFromCookie: () => {
    if (typeof window !== 'undefined') {
      const adminFromCookie = getAdminFromClientCookie();
      if (adminFromCookie) {
        set({ admin: adminFromCookie });
        console.log("Loaded admin from cookie:", adminFromCookie);
      } else {
        // إذا لم تكن هناك بيانات في الـ cookie، استخدم البيانات الافتراضية
        console.log("No admin data in cookie, using default data");
        const defaultAdmin = {
          email: "admin@clinic.com",
          password: "admin123",
          name: "Dr. Ahmed",
          phone: "123-456-7890",
          image: "/admin.png",
          birth: "01/01/1990"
        };
        set({ admin: defaultAdmin });
        // حفظ البيانات الافتراضية في الـ cookie
        try {
          console.log("Saved default admin to cookie");
        } catch (error) {
          console.error("Error saving default admin to cookie:", error);
        }
      }
    }
  }
  
}));
