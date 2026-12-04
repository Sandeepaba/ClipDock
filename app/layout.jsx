import "./globals.css";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { AuthProvider } from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Clipdock – Save videos from YouTube, Instagram, TikTok and more",
  description:
    "Paste a link from YouTube Shorts, Instagram Reels, TikTok, Snapchat, Facebook, X, Pinterest or Reddit and download it as MP4 or MP3.",
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <footer className="mx-auto max-w-5xl px-5 py-10 text-sm text-mute">
            Only download videos you own or have permission to save. Clipdock is a learning project
            and is not affiliated with any of the platforms listed.
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
