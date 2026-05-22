import "./globals.css";
import Navigation from "@/app/components/navigation";

export const metadata = {
  title: "Jørgen Heide Thorjussen - Portfolio",
  description: "Welcome to my portfolio!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="page-wrapper">
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  );
}
