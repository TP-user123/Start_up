"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Share2 } from "lucide-react";

export default function CardActions() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  async function shareCard() {
    const shareData = {
      title: "NEXORA Digital Studio",
      text: "A digital business card for NEXORA.",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setMessage("Thanks for sharing NEXORA.");
        return;
      }
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      setMessage("Card link copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      if (error?.name !== "AbortError") setMessage("Copy this page link to share the card.");
    }
  }

  return <div className="card-actions">
    <a className="button-primary" href="/nexora.vcf" download="nexora.vcf">Add to contacts <ArrowUpRight size={16}/></a>
    <button className="card-share-button" type="button" onClick={shareCard}>{copied ? <Check size={16}/> : <Share2 size={16}/>} {copied ? "Link copied" : "Share card"}</button>
    <span className="card-action-message" aria-live="polite">{message}</span>
  </div>;
}
