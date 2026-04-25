import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LifeSwap | Re-engineer Your Reality",
  description: "Experience the consequences of your choices in a hyper-realistic life simulation powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        <AuthProvider>
          {/* Persistent Background Elements */}
          <div className="bg-mesh" />
          <div className="blob w-[500px] h-[500px] bg-purple-600/20 top-[-100px] left-[-100px] animate-float" />
          <div className="blob w-[600px] h-[600px] bg-teal-600/20 bottom-[-100px] right-[-100px] animate-float" style={{ animationDelay: '-2s' }} />
          <div className="blob w-[400px] h-[400px] bg-blue-600/10 top-[40%] left-[30%] animate-float" style={{ animationDelay: '-4s' }} />

          <main className="relative z-10 min-h-screen">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
