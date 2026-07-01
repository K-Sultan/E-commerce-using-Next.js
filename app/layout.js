import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "E-Commerce",
  description: "Next.js E-Commerce App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}
      </body>
    </html>
  );
}