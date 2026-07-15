import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Centre of Excellence in Gender Studies",
  description: "Centre of Excellence in Gender Studies | Quaid-i-Azam University Islamabad",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
