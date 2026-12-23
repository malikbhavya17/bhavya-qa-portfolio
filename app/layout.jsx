import "./globals.css";

export const metadata = {
  title: "Bhavya Malik | QA Automation Engineer",
  description: "QA Automation Engineer specializing in Playwright, JavaScript, API testing, SQL validation and CI/CD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
