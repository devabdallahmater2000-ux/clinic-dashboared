// ملف للـ server-side cookies
import { cookies } from "next/headers";
import { IADMIN_INFO } from "./types";

export async function getAdminFromServerCookie(): Promise<IADMIN_INFO | null> {
  try {
    const cookieStore = await cookies();
    const adminCookie = cookieStore.get("admin")?.value;
    
    if (!adminCookie) {
      return null;
    }
    
    // تنظيف الـ cookie من الأحرف غير المرغوب فيها
    const cleanCookie = adminCookie.trim();
    
    // التحقق من أن الـ cookie يبدأ وينتهي بالأقواس المناسبة
    if (!cleanCookie.startsWith('{') || !cleanCookie.endsWith('}')) {
      console.warn("Invalid cookie format - not a valid JSON object");
      return null;
    }
    
    // محاولة تحليل JSON مع معالجة أفضل للأخطاء
    let adminData: IADMIN_INFO;
    try {
      adminData = JSON.parse(cleanCookie);
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      console.error("Cookie content:", cleanCookie.substring(0, 100) + "...");
      
      // محاولة إصلاح JSON التالف
      const fixedCookie = tryFixJson(cleanCookie);
      if (fixedCookie) {
        adminData = JSON.parse(fixedCookie);
      } else {
        throw parseError;
      }
    }
    
    // التحقق من أن البيانات المطلوبة موجودة
    if (!adminData || typeof adminData !== 'object') {
      console.warn("Invalid admin data structure");
      return null;
    }
    
    return adminData as IADMIN_INFO;
  } catch (error) {
    console.error("Error parsing admin cookie:", error);
    return null;
  }
}

// دالة مساعدة لإصلاح JSON التالف
function tryFixJson(jsonString: string): string | null {
  try {
    // محاولة إصلاح JSON المقطوع
    if (!jsonString.endsWith('}')) {
      // إضافة الأقواس المفقودة
      const lastBraceIndex = jsonString.lastIndexOf('}');
      if (lastBraceIndex > 0) {
        return jsonString.substring(0, lastBraceIndex + 1);
      }
    }
    
    // محاولة إصلاح الـ quotes المكسورة
    const fixed = jsonString
      .replace(/\\"/g, '"')  // إصلاح الـ escaped quotes
      .replace(/"/g, '"');   // إصلاح الـ smart quotes
    
    // التحقق من أن الإصلاح نجح
    JSON.parse(fixed);
    return fixed;
  } catch {
    return null;
  }
}
