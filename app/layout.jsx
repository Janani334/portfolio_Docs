import "./globals.css";
import "./case-study.css";

export const metadata = {
  title: "Janani Murugan | Aspiring Data Analyst · Excel · SQL · Power BI",
  description:
    "Portfolio of Janani Murugan, M.Sc. Computer Science (6th University Rank) and Data Analytics Trainee building Excel, SQL and Power BI analytics projects.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='40' fill='%23F5E6A8'/></svg>",
  },
};

export const viewport = {
  themeColor: "#05070D",
  colorScheme: "dark",
};

// Class names match the @font-face/variable rules carried over in globals.css
// (Inter -> --font-inter, JetBrains Mono -> --font-mono).
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="_1mfHHa_variable _7Ns5vW_variable">
      <head>
        <link
          rel="preload"
          href="/fonts/051742360c26797e-s.p.1wmoa0e_blxrz.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="/fonts/83afe278b6a6bb3c-s.p.45535valc9rzk.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
