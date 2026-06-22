import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata = {
  title: "VetMeds | Veterinary Medicine Store Demo",
  description:
    "Frontend demo for veterinary medicine e-commerce website with admin panel and sheet upload.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
