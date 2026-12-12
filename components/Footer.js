import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import "./Footer.css";
export default function Footer() {
  return <footer className="footer-wrap"><div className="footer-main mx-auto grid md:grid-cols-[1.3fr_.7fr_.8fr]">
    <div className="footer-brand"><Link href="/" className="brand flex items-center"><span className="brand-mark">N<span>&#10038;</span></span><span className="brand-name">NEXORA<span>{"\u00AE"}</span></span></Link><p>Independent by nature.<br />Forward by design.</p></div>
    <div className="footer-col"><span className="footer-label">Explore</span><Link href="/about">Studio</Link><Link href="/services">Services</Link><Link href="/portfolio">Templates</Link><Link href="/card">Digital business card</Link></div>
    <div className="footer-col"><span className="footer-label">Say hello</span><a href="mailto:hello@nexora.studio">hello@nexora.studio <ArrowUpRight size={14} /></a><div className="footer-social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a></div></div>
  </div><div className="footer-bottom mx-auto"><span>&#169; {new Date().getFullYear()} NEXORA Studio</span><span>Made for what&apos;s next <i>&#10038;</i></span></div></footer>;
}
