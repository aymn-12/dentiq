import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "../context/OrderContext";
import { ErrorBoundary } from "../components/ErrorBoundary";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrderDrawer from "../components/OrderDrawer";
import { ToastProvider } from "../components/ui/toast";

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-sans-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "دينتيك | DENTIQ - متجر المستلزمات والمعدات الطبية لأسنان احترافية",
  description:
    "متجر متخصص في التجهيزات والمعدات الطبية لعيادات وأطباء الأسنان. منتجات عالية الجودة، طلب مباشر، وتوصيل لكافة المناطق.",
  keywords: ["طب أسنان", "معدات طبية", "مستلزمات أسنان", "دينتيك", "DENTIQ"],
  icons: {
    icon: "/84aa21e757a3b48540a79c3953c5fdb4.jpg",
    shortcut: "/84aa21e757a3b48540a79c3953c5fdb4.jpg",
    apple: "/84aa21e757a3b48540a79c3953c5fdb4.jpg",
  },
  verification: {
    google: "googleedba0fc902af5beb",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={notoSansArabic.variable} suppressHydrationWarning>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col selection:bg-sky-500 selection:text-white" suppressHydrationWarning>
        <ErrorBoundary>
          <ToastProvider>
            <OrderProvider>
              <Navbar />
              <main className="flex-grow page-enter">{children}</main>
              <Footer />
              <OrderDrawer />
            </OrderProvider>
          </ToastProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
