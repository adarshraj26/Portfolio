import AiPortfolioChat from "@/components/AiPortfolioChat";
import CommandPalette from "@/components/CommandPalette";
import CurrentlyWidget from "@/components/CurrentlyWidget";
import CursorSpotlight from "@/components/CursorSpotlight";
import LoadingScreen from "@/components/LoadingScreen";
import PageTransitionWrapper from "@/components/PageTransitionWrapper";
import { RecruiterModeProvider } from "@/components/RecruiterModeContext";
import ResumeViewer from "@/components/ResumeViewer";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import VsCodeThemeSwitcher from "@/components/VsCodeThemeSwitcher";
import "./globals.css";
import { ThemeProvider } from "./providers";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: "Adarsh Raj | Full Stack Developer",
  description:
    "Full Stack Developer building scalable web applications and AI-driven solutions. React, Node.js, AWS, and more.",
  keywords: [
    "Adarsh Raj",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Portfolio",
    "Web Developer",
    "AI Solutions",
  ],
  authors: [{ name: "Adarsh Raj" }],
  openGraph: {
    title: "Adarsh Raj | Full Stack Developer",
    description:
      "Full Stack Developer building scalable web applications and AI-driven solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adarsh Raj | Full Stack Developer",
    description:
      "Full Stack Developer building scalable web applications and AI-driven solutions.",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>
          <RecruiterModeProvider>
              <LoadingScreen />
              <ScrollProgressBar />
              <CursorSpotlight />
              <CommandPalette />
              <CurrentlyWidget />
              <ResumeViewer />
              <VsCodeThemeSwitcher />
              <AiPortfolioChat />
              <PageTransitionWrapper>{children}</PageTransitionWrapper>
          </RecruiterModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
