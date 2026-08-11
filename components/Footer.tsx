"use client";

import { usePathname } from "next/navigation";
import { Footerdemo } from "@/components/ui/footer-section";

function Footer() {
  const pathname = usePathname();

  // المسارات التي لا نريد ظهور الفوتر فيها (مثل صفحة المنتجات والطلب)
  const hideFooterRoutes = ["/products", "/order-success"];
  
  // التحقق مما إذا كان المسار الحالي من ضمن المسارات المخفية
  const shouldHideFooter = hideFooterRoutes.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );

  if (shouldHideFooter) {
    return null;
  }

  return (
    <div className="block">
      <Footerdemo />
    </div>
  );
}

export default Footer;
export { Footer };
