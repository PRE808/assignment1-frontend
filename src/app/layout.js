import "./globals.css";
import Navbar from "./Navbar";

export const metadata = {
  title: "Assignment 1",
  description: "Foundations of Advanced Front-End Development",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
