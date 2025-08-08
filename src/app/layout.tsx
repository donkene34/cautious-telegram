import Sidebar from "@/components/layout/Sidebar";
import "./globals.css";
import Header from "@/components/layout/header";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="p-6 overflow-y-auto flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
