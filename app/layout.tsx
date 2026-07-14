import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {title:"0xheycat | Developer Hub",description:"Projects, experiments, and open source work by 0xheycat."};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
