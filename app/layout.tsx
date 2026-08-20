import type { Metadata } from "next";
import "./globals.css";
import "./image-fallback.css";
export const metadata: Metadata = { title: "Faith Allyson R. Mendoza | Software Engineer", description: "Portfolio of Faith Allyson R. Mendoza, Computer Science graduate." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
