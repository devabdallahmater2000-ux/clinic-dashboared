import { Inter } from "next/font/google";
import { getBestAvailableFont } from "./font-fallback";

// إعداد خط Inter مع معالجة الأخطاء المحسنة
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif"
  ],
  preload: true,
  variable: "--font-inter",
  // إعدادات إضافية لتحسين الأداء
  adjustFontFallback: true,
  // إعدادات الشبكة
  weight: ["400", "500", "600", "700"],
});

// دالة مساعدة للتحقق من تحميل الخط
export function isFontLoaded(): boolean {
  if (typeof window === "undefined") return false;
  
  try {
    // التحقق من وجود الخط في النظام
    return document.fonts.check("16px Inter");
  } catch {
    return false;
  }
}

// دالة للحصول على className آمن مع معالجة الأخطاء
export function getFontClassName(): string {
  try {
    return `${inter.variable} font-sans`;
  } catch (error) {
    console.warn("خطأ في تحميل خط Inter، استخدام الخط البديل:", error);
    return "font-sans";
  }
}

// دالة للحصول على أفضل خط متاح
export function getOptimalFont(): string {
  return getBestAvailableFont();
}
