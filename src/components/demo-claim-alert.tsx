import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const examples = [
  { name: "Aarav", initials: "A", city: "Delhi" },
  { name: "Meera", initials: "M", city: "Pune" },
  { name: "Rohan", initials: "R", city: "Bengaluru" },
];

export function DemoClaimAlert() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (dismissed || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % examples.length), 8000);
    return () => window.clearInterval(timer);
  }, [dismissed, paused]);
  const example = examples[index];
  if (dismissed || !example) return null;
  return <section className="demo-claim-alert" aria-label="Demo claim notification" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div className="page-width demo-claim-inner">
      <div className="demo-avatar" aria-hidden="true">{example.initials}<span><Check size={10} /></span></div>
      <div className="demo-claim-copy" key={example.name}>
        <div className="demo-claim-heading"><span className="demo-label">DEMO</span><span>{example.name} · {example.city}</span></div>
        <p className="demo-claim-message">Sample claim: <strong>1,000,000 tokens + ₹10 SMS wallet credit</strong></p>
        <p className="demo-disclaimer">Fictional example after email confirmation—not a real recent claim.</p>
      </div>
      <div className="demo-controls">
        <Button variant="ghost" size="icon" aria-label="Previous demo claim" title="Previous example" onClick={() => setIndex(current => (current + examples.length - 1) % examples.length)}><ChevronLeft /></Button>
        <span className="demo-position">{index + 1}/{examples.length}</span>
        <Button variant="ghost" size="icon" aria-label="Next demo claim" title="Next example" onClick={() => setIndex(current => (current + 1) % examples.length)}><ChevronRight /></Button>
      </div>
      <Button variant="ghost" size="icon" className="demo-dismiss" aria-label="Dismiss demo claim alerts" title="Dismiss demo alerts" onClick={() => setDismissed(true)}><X /></Button>
    </div>
  </section>;
}