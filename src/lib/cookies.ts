// ملف للـ client-side cookies
import { IADMIN_INFO } from "./types";

// دالة لتنظيف الـ cookie التالف
export function clearInvalidCookie(): void {
  if (typeof window !== 'undefined') {
    // حذف الـ cookie التالف من المتصفح
    document.cookie = 'admin=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    console.log("Cleared invalid admin cookie");
  }
}

// دالة لقراءة الـ cookie من العميل
export function getAdminFromClientCookie(): IADMIN_INFO | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    // قراءة الـ cookie من المتصفح
    const cookieString = document.cookie
      .split('; ')
      .find(row => row.startsWith('admin='))
      ?.split('=')[1];

    if (!cookieString) {
      return null;
    }

    // تنظيف الـ cookie من الأحرف غير المرغوب فيها
    const cleanCookie = decodeURIComponent(cookieString).trim();
    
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
