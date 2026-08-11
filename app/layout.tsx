import type { Metadata, Viewport } from "next";
import "./globals.css";
import { OrderProvider } from "../context/OrderContext";
import { ErrorBoundary } from "../components/ErrorBoundary";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrderDrawer from "../components/OrderDrawer";
import { ToastProvider } from "../components/ui/toast";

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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
        lang="ar"
        dir="rtl"
        className=""
        suppressHydrationWarning
      >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@100..900&family=Noto+Sans+Arabic:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body
        className="font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased min-h-screen flex flex-col selection:bg-sky-500 selection:text-white transition-colors duration-300 pb-24 lg:pb-0"
        suppressHydrationWarning
      >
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
