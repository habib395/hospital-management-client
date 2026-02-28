import type { Metadata } from "next";
import "./globals.css";
import { ReduxProvider } from "@/redux/provider";


export const metadata: Metadata = {
  title: "Hospital",
  description: "Hospital Management App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
