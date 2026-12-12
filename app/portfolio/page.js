import Link from "next/link";
import { ArrowDown, ArrowUpRight, Asterisk, Sparkles } from "lucide-react";
import Reveal from "../../components/Reveal";
import "./portfolio.css";

export const metadata = { title: "Coming Soon: NEXORA Template", description: "The first NEXORA digital template is in the works. Get ready for a fresh starting point for your next big idea." };

export default function PortfolioPage() {
  return <div className="portfolio-page page-shell">
    <section className="template-hero page-gutter">
      <div className="template-hero-inner mx-auto">
        <Reveal><div className="eyebrow"><span className="eyebrow-dot" /> NEXORA / RELEASE 001 <span className="eyebrow-line" /> IN PROGRESS</div>
          <h1>The next big<br />thing is <span className="gradient-text">taking shape.</span></h1>
          <p>We are building a new digital template for ambitious ideas. Thoughtful by design, easy to make your own, and nearly ready to launch.</p>
        </Reveal>
        <div className="template-orbit" aria-hidden="true"><span>N</span><i/><b/></div>
      </div>
    </section>
    <section className="template-stage page-gutter">
      <Reveal className="template-launch mx-auto">
        <div className="template-copy">
          <span className="launch-status"><i /> CURRENTLY IN DEVELOPMENT</span>
          <span className="launch-index">NO. 001 <Asterisk size={13}/></span>
          <div className="template-copy-main"><span className="launch-kicker">A fresh canvas from NEXORA</span><h2>Coming soon<br /><em>new template.</em></h2><p>A striking, ready-to-shape digital experience is on the way. Your next idea deserves a space that feels like its future.</p><Link className="button-primary" href="/contact">Talk to NEXORA <ArrowUpRight size={16}/></Link></div>
          <span className="launch-footnote">MADE FOR WHAT&apos;S NEXT <ArrowDown size={13}/></span>
        </div>
        <div className="template-visual" aria-label="Abstract preview of the upcoming NEXORA template">
          <div className="template-visual-grid"/><div className="template-orbit template-orbit-one"/><div className="template-orbit template-orbit-two"/>
          <div className="template-monogram">N<span>&#215;</span></div><span className="template-chip chip-top"><Sparkles size={13}/> RELEASE 001</span><span className="template-chip chip-bottom"><i/> DESIGN SYSTEM ONLINE</span>
          <span className="template-coordinate coordinate-one">40 / 42 N</span><span className="template-coordinate coordinate-two">NEXT / 001</span>
        </div>
      </Reveal>
      <div className="template-caption mx-auto"><span>01 <i/> 01</span><span>THE NEXT CHAPTER IS LOADING</span><span>NEXORA DIGITAL</span></div>
    </section>
    <section className="template-note page-gutter"><Reveal className="template-note-inner mx-auto"><span className="eyebrow">A LITTLE MORE NEXORA <span className="eyebrow-line"/> A LOT MORE POSSIBLE</span><h2>Built to get your<br /><span className="gradient-text">next idea moving.</span></h2><p>We are putting the finishing touches on our first template. Until launch day, tell us what you are dreaming up.</p><Link className="template-text-link" href="/contact">Start a conversation <ArrowUpRight size={15}/></Link></Reveal></section>
  </div>;
}
