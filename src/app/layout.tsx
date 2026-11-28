import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["cyrillic", "latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body
        className={`${inter.className} bg-[#FAF4EE] text-[#B8292F] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
