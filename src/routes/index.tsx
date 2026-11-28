import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, CheckCheck, ChevronRight, Code2, Info, Layers2, MailCheck, MessageSquare, ShieldCheck, Sparkles, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageReveal } from "@/hooks/use-page-reveal";
import { claimUrl, confirmationOffer, depositTotal, faq, models, offer, smsPrices, smsTerms, tokenOffer, walletOffer } from "@/lib/offer";

const title = "1,000,000 AI Tokens and a ₹10 SMS Trial | Comnexa API";
const description = "Confirm your Comnexa API email and get 1,000,000 Claude and Gemini tokens with no expiry, plus ₹10 wallet credit for India SMS. OTP SMS can be sent without your own DLT header. No card to claim.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: "Comnexa API" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    }) }],
  }),
  component: Index,
});

function ClaimLink({ className = "" }: { className?: string }) {
  return <Button asChild variant="claim" size="claim" className={className}><a href={claimUrl}>Claim now <ArrowRight aria-hidden="true" /></a></Button>;
}

function Brand() {
  return <a className="brand text-link" href="https://comnexaapi.com" aria-label="Comnexa API home"><Layers2 className="brand-icon" aria-hidden="true" /><span>Comnexa API<span className="text-primary">.</span></span></a>;
}

function OfferCopy() {
  return <><p>{confirmationOffer}</p><ol className="offer-list"><li>{walletOffer}</li><li>{tokenOffer}</li></ol></>;
}

function PhoneIllustration() {
  return <div className="hero-visual" role="img" aria-label="Illustration of a phone displaying Your OTP code, 482916, with 1,000,000 tokens and ₹10 SMS wallet credit">
    <div className="visual-grid" /><div className="visual-connector connector-ai" /><div className="visual-connector connector-sms" />
    <div className="phone"><div className="phone-notch" /><div className="phone-content"><div className="phone-symbol"><MessageSquare size={25} /></div><p className="phone-label">Your OTP code</p><div className="otp-digits">{"482916".split("").map((digit, i) => <span key={i}>{digit}</span>)}</div><CheckCheck className="mx-auto mt-5 text-success" size={22} /></div><div className="phone-line" /></div>
    <div className="token-ticket"><div className="ticket-label"><Sparkles size={17} /> AI TOKEN POOL</div><div className="ticket-value">1,000,000</div><div className="ticket-detail">Balance tokens · No expiry</div><div className="model-labels"><span>Claude</span><span>Gemini</span></div></div>
    <div className="wallet-tag"><div className="wallet-icon"><Wallet size={24} /></div><div><div className="wallet-label">INDIA SMS CREDIT</div><div className="wallet-amount">₹10<span>in your wallet</span></div><div className="wallet-detail">OTP without your own DLT header</div></div></div>
  </div>;
}

const benefits = [
  { icon: MailCheck, title: "One email confirmation", text: "Opening your signup email confirmation link starts your account and grants the offer." },
  { icon: Sparkles, title: "1,000,000 shared tokens", text: "Use the listed Claude and Gemini models from one token pool, with no expiry date." },
  { icon: Wallet, title: "₹10 to try India SMS", text: "Your signup bonus is wallet credit for India SMS. The same ₹10 is your SMS trial." },
  { icon: ShieldCheck, title: "OTP, without your own header", text: "Send OTP SMS without your own DLT header. A template ID is needed only when a promotional or transactional route asks for one." },
];

function Index() {
  usePageReveal();
  const [showClaimReminder, setShowClaimReminder] = useState(true);
  const deposit = depositTotal(offer.minimumDeposit);
  return <>
    <header className="site-header"><div className="page-width header-inner"><Brand /><nav className="header-nav" aria-label="Main navigation"><a className="text-link" href="https://comnexaapi.com/pricing">Pricing</a><ClaimLink className="header-claim" /></nav></div></header>
    <main>
      <section className="page-width hero" aria-labelledby="offer-title">
        <div className="hero-grid"><div className="hero-title-block">
          <div className="eyebrow hero-eyebrow"><Sparkles size={16} /> Comnexa API · The signup offer</div>
          <h1 id="offer-title"><span className="headline-tokens">1,000,000 AI tokens</span> on signup,<br className="desktop-break" /> plus <span className="headline-sms">₹10 for SMS</span></h1>
          <p className="hero-subline">Confirm your email. The tokens do not expire. The ₹10 is wallet credit for India SMS. OTP SMS can be sent without your own DLT header.</p>
        </div><PhoneIllustration /></div>
        <div className="hero-offer"><OfferCopy /></div>
        <ClaimLink className="hero-claim" />
        <div className="terms-box" aria-labelledby="terms-title"><h2 className="terms-heading" id="terms-title"><Info size={20} className="text-primary" /> The offer, in full</h2><OfferCopy /><p>{smsTerms}</p></div>
        <div className="checks">{["No card to claim", "Once per email, device, and mobile", "OTP without your own DLT header"].map(text => <div className="check" key={text}><Check aria-hidden="true" /><span>{text}</span></div>)}</div>
      </section>

      <section className="page-width section benefits-section" aria-labelledby="benefits-title"><div data-reveal><div className="eyebrow">YOUR STARTING BALANCE</div><h2 className="section-heading" id="benefits-title">One signup.<br /><span className="heading-soft">Two ways to build.</span></h2><p className="section-intro">Try a model. Send an OTP. Start with a confirmed email.</p></div><div className="benefit-grid">{benefits.map(({ icon: Icon, title: benefitTitle, text }, index) => <article className="benefit" data-reveal key={benefitTitle}><div className="benefit-top"><Icon className="benefit-icon" aria-hidden="true" /><span className="benefit-index">0{index + 1}</span></div><h3>{benefitTitle}</h3><p>{text}</p></article>)}</div></section>

      <section className="workflow-band section" aria-labelledby="steps-title"><div className="page-width" data-reveal><div className="eyebrow">HOW IT WORKS</div><h2 className="section-heading" id="steps-title">From signup to<br />your first request.</h2><div className="steps">
        <div className="step"><span className="step-number">01</span><h3>Create your account</h3><p>Sign up on <a href="https://comnexaapi.com" className="text-link text-primary">comnexaapi.com</a>.</p></div>
        <div className="step"><span className="step-number">02</span><h3>Confirm your email</h3><p>Open the confirmation link in your signup email.</p></div>
        <div className="step"><span className="step-number">03</span><h3>See your balances</h3><p>Receive ₹10 wallet credit and 1,000,000 tokens in your new account.</p></div>
        <div className="step"><span className="step-number">04</span><h3>Make your first call</h3><p>Send an OTP or call <code className="code">POST /api/v1/ai/chat</code>.</p></div>
      </div><p className="wallet-note"><Info size={18} /><span>If the wallet cannot cover an SMS, that SMS is not sent. Tokens already granted still work when the wallet is later empty.</span></p></div></section>

      <section className="page-width section models-layout" aria-labelledby="models-title"><div className="model-info" data-reveal><div className="eyebrow"><Code2 size={16} /> CLAUDE + GEMINI MODELS</div><div className="token-number">1,000,000</div><h2 id="models-title">tokens. One shared pool.<br />No expiry date.</h2><p>Explore the Claude API and Gemini API with the models listed here, all using the same balance.</p><div className="model-rule"><h3 className="font-semibold">How your balance is counted</h3><p>Comnexa counts balance tokens. Each model has a multiplier. The multiplier is how many balance tokens one provider token costs.</p></div></div><div data-reveal><table className="model-table"><caption className="sr-only">Included models and balance-token multipliers</caption><thead><tr><th scope="col">Model</th><th scope="col">Balance multiplier</th></tr></thead><tbody>{models.map(model => <tr key={model.name}><td><span className={`model-mark ${model.name.startsWith("Gemini") ? "model-gemini" : "model-claude"}`} aria-hidden="true" />{model.name}</td><td><span className="multiplier">×{model.multiplier}</span></td></tr>)}</tbody></table><p className="table-note">A short Gemini reply uses about 1 balance token per provider token. The same length on Claude Fable uses about 8. These 1,000,000 tokens work on every model in this list. A model is added here when it is available on the Comnexa AI page.</p></div></section>

      <section className="soft-band section" aria-labelledby="sms-title"><div className="page-width sms-layout" data-reveal><div><div className="eyebrow"><MessageSquare size={16} /> SMS API PRICING IN INDIA</div><h2 className="section-heading" id="sms-title">Try SMS.<br /><span className="heading-soft">Know every cost.</span></h2><p>Try the India SMS API with your wallet credit. Use the OTP SMS API to send verification codes, including OTP without DLT header ownership.</p><p className="mt-5">OTP SMS can be sent without your own DLT header or template. Promotional and transactional routes still need a template ID when that route asks for one.</p><p className="mt-5">For the transactional SMS API, use a template ID when your selected route requests it.</p><p className="mt-5">The price is shown before you send. A failed send is refunded.</p></div><div><div className="price-heading">Current catalog prices per credit</div>{smsPrices.map(({ name, price }) => <div className="price-row" key={name}><span>{name}</span><div><span className="price-value">₹{price.toFixed(2)}</span><span className="price-caption">/ credit</span></div></div>)}<p className="deposit-line">When the ₹10 is used, more SMS need a wallet deposit. Minimum deposit: <strong>₹{deposit.credit} + 18% GST</strong>.<br />₹{deposit.credit} wallet credit + ₹{deposit.gst} GST = <strong>₹{deposit.payable} payable</strong>. GST is not added to the wallet.</p></div></div></section>

      <section className="page-width section faq-layout" aria-labelledby="faq-title"><div data-reveal><div className="eyebrow">GOOD TO KNOW</div><h2 className="section-heading" id="faq-title">Your questions.<br /><span className="heading-soft">Straight answers.</span></h2><p className="section-intro">AI API trial, token multipliers, India SMS credit, and DLT requirements—explained.</p><a href="mailto:support@comnexaapi.com" className="text-link text-primary inline-flex items-center gap-2 mt-6">Contact support <ChevronRight size={16} /></a></div><div data-reveal>{faq.map(({ question, answer }, index) => <details className="faq-item" key={question} open={index === 0}><summary>{question}<span className="faq-plus" aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>

      <section className="final-section" aria-labelledby="final-title"><div className="page-width" data-reveal><div className="eyebrow justify-center"><Sparkles size={16} /> YOUR NEXT REQUEST STARTS HERE</div><h2 className="section-heading" id="final-title">Start with 1,000,000 tokens <span className="text-primary">+ ₹10.</span></h2><p>Confirm your email. No card to claim. No subscription starts.</p><ClaimLink /></div></section>
    </main>
    <footer className="site-footer page-width"><div className="footer-top"><Brand /><a href="mailto:support@comnexaapi.com" className="text-link">support@comnexaapi.com</a></div><div className="footer-bottom"><span>© 2026 Comnexa API</span><nav className="footer-links" aria-label="Legal">{[{ name: "Privacy", path: "privacy" }, { name: "Terms", path: "terms" }, { name: "Data deletion", path: "data-deletion" }].map(link => <a className="text-link" key={link.path} href={`https://comnexaapi.com/${link.path}`}>{link.name}</a>)}</nav></div></footer>
    <aside className="bottom-offer-bar" aria-label="Signup offer">
      {showClaimReminder && <div className="claim-reminder" role="status"><div className="page-width claim-reminder-inner"><MailCheck size={22} className="claim-reminder-icon" aria-hidden="true" /><div><p className="claim-reminder-title">Ready to claim your signup offer?</p><p className="claim-reminder-text">Confirm your signup email to receive 1,000,000 tokens and ₹10 SMS wallet credit.</p></div><Button variant="ghost" size="icon" className="claim-reminder-close" aria-label="Dismiss claim reminder" title="Dismiss reminder" onClick={() => setShowClaimReminder(false)}><X aria-hidden="true" /></Button></div></div>}
      <div className="bottom-offer-inner page-width">
        <div className="bottom-offer-copy"><div className="bottom-offer-icon"><Sparkles size={23} aria-hidden="true" /></div><div><p className="bottom-offer-title">1,000,000 tokens <span>+ ₹10 SMS credit</span></p><p className="bottom-offer-detail">After email confirmation <span>· No card to claim</span></p></div></div>
        <div className="bottom-offer-action"><span className="bottom-offer-note"><ShieldCheck size={17} aria-hidden="true" /> No subscription</span><ClaimLink className="bottom-claim" /></div>
      </div>
    </aside>
  </>;
}
