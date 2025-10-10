import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "GeoPulse | Localized News Pulse",
  description: "Stay updated with news that matters to your location.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="">{children}</main>
      </body>
    </html>
  );
}
