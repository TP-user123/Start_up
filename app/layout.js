import "./globals.css";
import Script from "next/script";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CircuitBackground from "../components/CircuitBackground";

export const metadata = {
  title: { default: "NEXORA\u00AE - Digital Studio for What's Next", template: "%s - NEXORA\u00AE" },
  description: "NEXORA creates distinctive digital experiences, brands and templates for what's next.",
  metadataBase: new URL("https://nexora.studio"),
  openGraph: { title: "NEXORA\u00AE - Digital Studio for What's Next", description: "Distinctive digital experiences for what's next.", type: "website" }
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><head><Script id="nexora-theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: `try{var savedTheme=localStorage.getItem("nexora-theme");document.documentElement.dataset.theme=savedTheme==="light"||savedTheme==="dark"?savedTheme:"light"}catch(e){document.documentElement.dataset.theme="light"}` }} /></head><body><CircuitBackground /><Navbar /><main>{children}</main><Footer /></body></html>;
}
