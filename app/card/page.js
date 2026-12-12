import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Asterisk, Globe2, Mail, MoveUpRight } from "lucide-react";
import Reveal from "../../components/Reveal";
import CardActions from "../../components/CardActions";
import "./card.css";

export const metadata = {
  title: "Digital Business Card",
  description: "Save NEXORA Digital Studio's contact details and share the digital business card."
};

export default function DigitalCardPage() {
  return <div className="digital-card-page page-shell">
    <section className="digital-card-hero page-gutter">
      <div className="digital-card-wrap mx-auto">
        <Reveal><div className="eyebrow"><span className="eyebrow-dot"/> THE NEXORA DIGITAL CARD <span className="eyebrow-line"/> ALWAYS WITH YOU</div>
          <h1>Good connections<br />start with <span className="gradient-text">a signal.</span></h1>
          <p>Keep NEXORA close. Save our details, share the card, and let&apos;s make something that moves your next idea forward.</p>
        </Reveal>
        <Reveal delay={0.12} className="business-card-shell">
          <div className="business-card">
            <div className="business-card-grid" aria-hidden="true"/>
            <div className="business-card-top"><span className="business-card-edition">NEXORA / DIGITAL STUDIO</span><span className="business-card-orbit" aria-hidden="true"><i/><b/></span><span className="business-card-index">01 / 26</span></div>
            <div className="business-card-brand"><span className="business-card-mark">N<span>&#10038;</span></span><span className="business-card-name">NEXORA<small>DIGITAL STUDIO / FUTURE READY</small></span></div>
            <div className="business-card-bottom"><span>MAKE WHAT&apos;S NEXT<br/><b>MOVE.</b></span><Asterisk size={28} strokeWidth={1.2}/></div>
          </div>
          <div className="business-card-shadow" aria-hidden="true"/>
        </Reveal>
        <Reveal delay={0.2} className="card-contact-panel">
          <div className="card-contact-heading"><span className="eyebrow">SAY HELLO <span className="eyebrow-line"/> LET&apos;S CONNECT</span><span className="card-live"><i/> OPEN TO IDEAS</span></div>
          <a className="card-contact-row" href="mailto:hello@nexora.studio"><span className="card-contact-icon"><Mail size={17}/></span><span><small>EMAIL</small><b>hello@nexora.studio</b></span><ArrowUpRight size={17}/></a>
          <Link className="card-contact-row" href="/"><span className="card-contact-icon"><Globe2 size={17}/></span><span><small>ONLINE</small><b>nexora.studio</b></span><ArrowUpRight size={17}/></Link>
          <CardActions/>
        </Reveal>
      </div>
    </section>
    <section className="card-signoff page-gutter"><Reveal className="card-signoff-inner mx-auto"><span>YOUR NEXT IDEA IS ONE HELLO AWAY.</span><Link href="/contact">Start a conversation <MoveUpRight size={15}/></Link><ArrowDownRight className="card-signoff-mark" size={22}/></Reveal></section>
  </div>;
}
