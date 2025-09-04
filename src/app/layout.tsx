import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Toaster } from "@/components/ui/sonner"; // sonner

export const metadata: Metadata = {
  title: "Embarkae — viaje junto, sem perrengue",
  description: "Organize viagens com amigos: roteiro, checklist, despesas e galeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="min-h-[80vh]">{children}</main>
          <Footer />
          <Toaster richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
