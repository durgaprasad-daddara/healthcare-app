import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/components/AccessibilityProvider";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata = {
  title: "ElderCare Connect | Trusted Home Healthcare",
  description:
    "Compassionate professional care delivered to your doorstep. Connect with verified doctors and nurses in your neighborhood.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${atkinson.variable} scroll-smooth`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <AccessibilityProvider>{children}</AccessibilityProvider>
      </body>
    </html>
  );
}
