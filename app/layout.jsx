import "./globals.css";

export const metadata = {
  title: "Bhavya Malik | Senior QA Automation Engineer & SDET",
  description: "Senior QA Automation Engineer and SDET specialising in Playwright with JavaScript, AI-assisted testing, API and SQL validation, and CI/CD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
