import "./globals.css";

export const metadata = {
  title: "USF Task Manager",
  description: "A Tailwind-powered task manager for Module 10.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
