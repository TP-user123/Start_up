import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Quote, Sparkles } from "lucide-react";
import { services } from "../data/services";
import Reveal from "../components/Reveal";
import NexoraIntro from "../components/NexoraIntro";
import "./home.css";

export default function Home() {
  return <div className="home-page">
    <NexoraIntro />
    <section className="home-hero section-pad">
      <div className="hero-glow" /><div className="hero-grid" />
      <div className="hero-content mx-auto">
        <Reveal><div className="eyebrow"><span className="eyebrow-dot" /> Creative digital studio <span className="eyebrow-line" /> EST. 2018</div></Reveal>
        <Reveal delay={.08}><h1><span className="hero-brand">NEXORA</span> turns ideas into digital experiences that <em className="hero-emphasis">move brands forward.</em></h1></Reveal>
        <Reveal delay={.16}><p className="hero-copy">Digital experiences with a little more edge. NEXORA turns bold ideas into distinctive brands, websites and tools built for what's next.</p></Reveal>
        <Reveal delay={.22}><div className="hero-actions"><Link className="button-primary" href="/contact">Let&apos;s build something together <ArrowUpRight size={16} /></Link><Link className="button-quiet" href="/portfolio">Explore templates <ArrowRight size={16} /></Link></div></Reveal>
        <div className="hero-art" aria-label="Interactive digital circuit and website preview">
          <div className="hero-circuit-board" aria-hidden="true">
            <svg className="hero-circuit-lines" viewBox="0 0 640 440" fill="none">
              <path d="M20 104H154V154H244V88H338V140H416V72H598M4 286H116V238H218V310H330V258H470V330H616M96 26V94M288 12V82M526 22V105M178 346V408M398 348V414M560 273V401M154 154V198H98V238M416 140V192H526V244" />
              <path className="circuit-active circuit-active-a" d="M20 104H154V154H244V88H338V140H416V72H598" />
              <path className="circuit-active circuit-active-b" d="M4 286H116V238H218V310H330V258H470V330H616" />
              <g className="circuit-nodes"><circle cx="154" cy="154" r="4"/><circle cx="244" cy="88" r="4"/><circle cx="416" cy="140" r="4"/><circle cx="116" cy="238" r="4"/><circle cx="330" cy="258" r="4"/><circle cx="470" cy="330" r="4"/></g>
            </svg>
          </div>
          <div className="hero-preview glass"><div className="preview-toolbar"><i /><i /><i /><span>nexora.studio / launch</span><Asterisk size={14} /></div><div className="preview-layout"><div className="preview-sidebar"><b>N.</b><i /><i /><i /><i /></div><div className="preview-screen"><small>BRAND / DIGITAL / GROWTH</small><strong>Make your<br />next move.</strong><span>Strategy that finds a signal.<br />Design that carries it forward.</span><em>Explore the studio <ArrowUpRight size={11} /></em><div className="preview-screen-art"><span /><i /><b /></div></div></div></div>
          <div className="hero-preview-chip glass"><span className="preview-chip-dot" /><span><b>Connected by design</b><small>One team. Every touchpoint.</small></span></div>
          <div className="float-note float-note-top glass"><span className="note-icon"><Asterisk size={17} /></span><span><b>Made with intention</b><small>Design with a point of view</small></span></div>
          <div className="float-note float-note-bottom glass"><span className="note-stat">+38%</span><span><b>Average lift in engagement</b><small>Across our latest launches</small></span></div>
          <div className="art-caption">A little more feeling.<br />A lot more meaning.</div>
        </div>
        <div className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={13} /></div>
      </div>
    </section>

    <section className="home-trust section-pad"><div className="trust-inner mx-auto"><p>FROM FIRST THOUGHT TO LAUNCH</p><div className="trust-logos"><span className="logo-spaced">STRATEGY</span><span className="logo-serif">DESIGN</span><span className="logo-spaced">DEVELOPMENT</span><span className="logo-serif">DIGITAL</span><span className="logo-spaced">WHAT&apos;S NEXT</span></div></div></section>

    <section className="home-services section-pad"><div className="section-head mx-auto"><Reveal><div className="eyebrow">WHAT WE DO <span className="eyebrow-line" /> 01—04</div><h2>One studio.<br /><span className="text-muted">Every side of your next.</span></h2></Reveal><Reveal delay={.1}><p>Good work happens when all the pieces talk to each other. We bring yours into focus, then make them move.</p></Reveal></div>
      <div className="service-list mx-auto">{services.map((item, i) => { const Icon = item.icon; return <Reveal key={item.slug} delay={i * .07}><Link className="service-row" href="/services"><span className="service-number">{item.number}</span><span className={`service-icon accent-${item.accent}`}><Icon size={19} strokeWidth={1.6} /></span><span className="service-title">{item.title}</span><span className="service-descriptor">{item.deliverables[0]} <i>·</i> {item.deliverables[1]}</span><ArrowUpRight className="service-arrow" size={19} /></Link></Reveal>; })}
      </div><div className="section-link mx-auto"><Link href="/services">Explore all services <ArrowRight size={15} /></Link></div>
    </section>

    <section className="home-work section-pad"><div className="section-head work-head mx-auto"><Reveal><div className="eyebrow">NEXORA DIGITAL / 001 <span className="eyebrow-line" /> FIRST DROP</div><h2>Good things are<br /><span className="text-muted">taking shape.</span></h2></Reveal><Reveal><Link className="button-outline" href="/portfolio">Meet the first template <ArrowUpRight size={15} /></Link></Reveal></div>
      <Reveal className="launch-card mx-auto"><div className="launch-card-copy"><span className="launch-status"><i /> IN THE WORKSHOP</span><span className="launch-index">NO. 001 / NEXORA</span><div><span className="launch-kicker">A new digital starting point</span><h3>Something<br /><em>new is loading.</em></h3><p>Our first NEXORA template is almost ready. A bold, beautifully considered starting point for your next big idea.</p><Link className="button-primary" href="/portfolio">Coming soon <ArrowUpRight size={16} /></Link></div><span className="launch-footnote">BUILT FOR WHAT&apos;S NEXT <Asterisk size={13} /></span></div><div className="launch-card-art" aria-hidden="true"><div className="launch-orbit launch-orbit-a"/><div className="launch-orbit launch-orbit-b"/><div className="launch-core">N<span>&#215;</span></div><span className="launch-node launch-node-a">01</span><span className="launch-node launch-node-b">DESIGN / BUILD / LAUNCH</span><span className="launch-signal"><i/> SYSTEM ONLINE</span></div></Reveal>
    </section>

    <section className="home-manifesto section-pad"><div className="manifesto-inner mx-auto"><Reveal><div className="eyebrow">WHY NEXORA <span className="eyebrow-line" /> GOOD ENERGY, BETTER OUTCOMES</div><h2>We make the complicated<br />feel <span className="gradient-text">clear.</span> The ordinary feel<br /><span className="text-muted">impossible to ignore.</span></h2></Reveal><div className="manifesto-bottom"><Reveal><p>Small, senior teams. Big picture thinking. No handoffs to strangers. The people in your first meeting are the ones who bring it to life.</p></Reveal><div className="stats-row"><Reveal delay={.1}><div><b>38<span>+</span></b><small>Brands moved forward</small></div></Reveal><Reveal delay={.17}><div><b>92<span>%</span></b><small>Come back for more</small></div></Reveal><Reveal delay={.24}><div><b>8<span>yr</span></b><small>Making good things</small></div></Reveal></div></div></div></section>

    <section className="home-process section-pad"><div className="section-head mx-auto"><Reveal><div className="eyebrow">HOW WE GET THERE <span className="eyebrow-line" /> THE GOOD PART</div><h2>Clear heads.<br /><span className="text-muted">Curious hands.</span></h2></Reveal><Reveal><p>Our process gives the right ideas room to grow and the right details nowhere to hide.</p></Reveal></div><div className="process-grid mx-auto">{[["01", "Listen closely", "We ask better questions, find the real tension and agree on what success means."], ["02", "Find the signal", "We turn research into a clear point of view and a creative direction worth following."], ["03", "Make it matter", "We design, build and refine with your team, all the way to a confident launch."], ["04", "Keep moving", "We learn from real people, share what’s working and make the next thing even better."]].map(([n, t, d], i) => <Reveal key={n} delay={i * .06}><div className="process-step"><span>{n}<i><Asterisk size={14} /></i></span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></section>

    <section className="home-quote section-pad"><Reveal className="quote-wrap mx-auto"><div className="quote-mark"><Quote size={34} fill="currentColor" /></div><blockquote>Good ideas deserve a digital home that feels like the future. NEXORA is building that next starting point.</blockquote><div className="quote-credit"><span className="avatar">N</span><span><b>The NEXORA point of view</b><small>Made for what&apos;s next</small></span></div><div className="quote-pagination">01 <i /> 03</div></Reveal></section>

    <section className="home-cta section-pad"><Reveal className="cta-panel mx-auto"><div className="cta-star"><Sparkles size={28} strokeWidth={1.2} /></div><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>Have a good one<br />in mind?</h2><p>We&apos;re all ears. Tell us what you&apos;re building and we&apos;ll bring a fresh perspective.</p><Link className="button-primary" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link><Link className="home-card-link" href="/card">View our digital business card <ArrowUpRight size={14} /></Link><span className="cta-orbit orbit-a" /><span className="cta-orbit orbit-b" /></Reveal></section>
  </div>;
}
