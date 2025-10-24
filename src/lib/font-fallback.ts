// ملف لمعالجة مشاكل تحميل الخطوط
export const FONT_FALLBACKS = {
  inter: [
    "Inter",
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif"
  ]
};

// دالة للتحقق من دعم الخط في المتصفح
export function checkFontSupport(fontName: string): boolean {
  if (typeof window === "undefined") return false;
  
  try {
    // استخدام Canvas API للتحقق من دعم الخط
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    
    if (!context) return false;
    
    // قياس النص بالخط المطلوب
    context.font = `16px ${fontName}`;
    const width1 = context.measureText("test").width;
    
    // قياس النص بخط النظام
    context.font = "16px monospace";
    const width2 = context.measureText("test").width;
    
    return width1 !== width2;
  } catch {
    return false;
  }
}

// دالة للحصول على أفضل خط متاح
export function getBestAvailableFont(): string {
  const fonts = FONT_FALLBACKS.inter;
  
  for (const font of fonts) {
    if (checkFontSupport(font)) {
      return font;
    }
  }
  
  return "system-ui";
}
