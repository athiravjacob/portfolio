import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Athira Portfolio",
  description: "MERN Stack Developer Portfolio",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0f172a] text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}