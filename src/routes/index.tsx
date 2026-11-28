import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, CheckCheck, ChevronRight, Code2, Info, Layers2, MailCheck, MessageSquare, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
    <div className="visual-grid" />
    <div className="phone"><div className="phone-notch" /><div className="phone-content"><div className="phone-symbol"><MessageSquare size={25} /></div><p className="phone-label">Your OTP code</p><div className="otp-digits">{"482916".split("").map((digit, i) => <span key={i}>{digit}</span>)}</div><CheckCheck className="mx-auto mt-5 text-success" size={22} /></div><div className="phone-line" /></div>
    <div className="token-ticket"><div className="ticket-label"><Sparkles size={15} /> YOUR SIGNUP TOKENS</div><div className="ticket-value">1,000,000</div><div className="ticket-detail">Claude + Gemini · No expiry</div></div>
    <div className="wallet-tag"><Wallet size={22} /><span>₹10 SMS wallet credit</span></div>
  </div>;
}

const benefits = [
  { icon: MailCheck, title: "One email confirmation", text: "Opening your signup email confirmation link starts your account and grants the offer." },
  { icon: Sparkles, title: "1,000,000 shared tokens", text: "Use the listed Claude and Gemini models from one token pool, with no expiry date." },
  { icon: Wallet, title: "₹10 to try India SMS", text: "Your signup bonus is wallet credit for India SMS. The same ₹10 is your SMS trial." },
  { icon: ShieldCheck, title: "OTP, without your own header", text: "Send OTP SMS without your own DLT header. A template ID is needed only when a promotional or transactional route asks for one." },
];

function Index() {
  const deposit = depositTotal(offer.minimumDeposit);
  return <>
    <header className="site-header"><div className="page-width header-inner"><Brand /><nav className="header-nav" aria-label="Main navigation"><a className="text-link" href="https://comnexaapi.com/pricing">Pricing</a><ClaimLink className="header-claim" /></nav></div></header>
    <main>
      <section className="page-width hero" aria-labelledby="offer-title">
        <div className="hero-grid"><div>
          <div className="eyebrow"><Sparkles size={16} /> A little credit. A lot to build.</div>
          <h1 id="offer-title">1,000,000 AI tokens on signup, plus <span className="text-primary">₹10 for SMS</span></h1>
          <p className="hero-subline">Confirm your email. The tokens do not expire. The ₹10 is wallet credit for India SMS. OTP SMS can be sent without your own DLT header.</p>
          <div className="hero-offer"><OfferCopy /></div>
        </div><PhoneIllustration /></div>
        <ClaimLink className="hero-claim" />
        <div className="terms-box" aria-labelledby="terms-title"><h2 className="terms-heading" id="terms-title"><Info size={20} className="text-primary" /> The offer, in full</h2><OfferCopy /><p>{smsTerms}</p></div>
        <div className="checks">{["No card to claim", "Once per email, device, and mobile", "OTP without your own DLT header"].map(text => <div className="check" key={text}><Check aria-hidden="true" /><span>{text}</span></div>)}</div>
      </section>

      <section className="page-width section" aria-labelledby="benefits-title"><div className="eyebrow">YOUR STARTING BALANCE</div><h2 className="section-heading" id="benefits-title">Two ways to get started.</h2><p className="section-intro">Try a model. Send an OTP. Start with a confirmed email.</p><div className="benefit-grid">{benefits.map(({ icon: Icon, title: benefitTitle, text }) => <article className="benefit" key={benefitTitle}><Icon className="benefit-icon" aria-hidden="true" /><h3>{benefitTitle}</h3><p>{text}</p></article>)}</div></section>

      <section className="soft-band section" aria-labelledby="steps-title"><div className="page-width"><div className="eyebrow">HOW IT WORKS</div><h2 className="section-heading" id="steps-title">From signup to your first request.</h2><div className="steps">
        <div className="step"><span className="step-number">01</span><h3>Create your account</h3><p>Sign up on <a href="https://comnexaapi.com" className="text-link text-primary">comnexaapi.com</a>.</p></div>
        <div className="step"><span className="step-number">02</span><h3>Confirm your email</h3><p>Open the confirmation link in your signup email.</p></div>
        <div className="step"><span className="step-number">03</span><h3>See your balances</h3><p>Receive ₹10 wallet credit and 1,000,000 tokens in your new account.</p></div>
        <div className="step"><span className="step-number">04</span><h3>Make your first call</h3><p>Send an OTP or call <code className="code">POST /api/v1/ai/chat</code>.</p></div>
      </div><p className="wallet-note"><Info size={18} /><span>If the wallet cannot cover an SMS, that SMS is not sent. Tokens already granted still work when the wallet is later empty.</span></p></div></section>

      <section className="page-width section models-layout" aria-labelledby="models-title"><div className="model-info"><div className="eyebrow"><Code2 size={16} /> THE MODEL LINEUP</div><div className="token-number">1,000,000</div><h2 id="models-title">tokens. One shared pool.<br />No expiry date.</h2><p>Explore the Claude API and Gemini API with the models listed here, all using the same balance.</p><div className="model-rule"><h3 className="font-semibold">How your balance is counted</h3><p>Comnexa counts balance tokens. Each model has a multiplier. The multiplier is how many balance tokens one provider token costs.</p></div></div><div><table className="model-table"><caption className="sr-only">Included models and balance-token multipliers</caption><thead><tr><th scope="col">Model</th><th scope="col">Multiplier</th></tr></thead><tbody>{models.map(model => <tr key={model.name}><td>{model.name}</td><td><span className="multiplier">×{model.multiplier}</span></td></tr>)}</tbody></table><p className="table-note">A short Gemini reply uses about 1 balance token per provider token. The same length on Claude Fable uses about 8. These 1,000,000 tokens work on every model in this list. A model is added here when it is available on the Comnexa AI page.</p></div></section>

      <section className="soft-band section" aria-labelledby="sms-title"><div className="page-width sms-layout"><div><div className="eyebrow"><MessageSquare size={16} /> INDIA SMS</div><h2 className="section-heading" id="sms-title">Your ₹10. Clear SMS prices.</h2><p>Try the India SMS API with your wallet credit. The OTP SMS API works for OTP without DLT header ownership.</p><p className="mt-5">OTP SMS can be sent without your own DLT header or template. Promotional and transactional routes still need a template ID when that route asks for one.</p><p className="mt-5">For the transactional SMS API, use a template ID when your selected route requests it.</p><p className="mt-5">The price is shown before you send. A failed send is refunded.</p></div><div><div className="text-sm text-muted-foreground">Current catalog prices per credit</div>{smsPrices.map(({ name, price }) => <div className="price-row" key={name}><span>{name}</span><div><span className="price-value">₹{price.toFixed(2)}</span><span className="price-caption">/ credit</span></div></div>)}<p className="deposit-line">When the ₹10 is used, more SMS need a wallet deposit. Minimum deposit: <strong>₹{deposit.credit} + 18% GST</strong>.<br />₹{deposit.credit} wallet credit + ₹{deposit.gst} GST = <strong>₹{deposit.payable} payable</strong>. GST is not added to the wallet.</p></div></div></section>

      <section className="page-width section faq-layout" aria-labelledby="faq-title"><div><div className="eyebrow">GOOD TO KNOW</div><h2 className="section-heading" id="faq-title">The details,<br />without the fine print.</h2><p className="section-intro">Questions about your starting credit and token balance.</p><a href="mailto:support@comnexaapi.com" className="text-link text-primary inline-flex items-center gap-2 mt-6">Contact support <ChevronRight size={16} /></a></div><div>{faq.map(({ question, answer }) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></section>

      <section className="final-section" aria-labelledby="final-title"><div className="page-width"><div className="eyebrow justify-center"><Sparkles size={16} /> YOUR NEXT REQUEST STARTS HERE</div><h2 className="section-heading" id="final-title">Start with 1,000,000 tokens + ₹10.</h2><p>Confirm your email. No card to claim. No subscription starts.</p><ClaimLink /></div></section>
    </main>
    <footer className="site-footer page-width"><div className="footer-top"><Brand /><a href="mailto:support@comnexaapi.com" className="text-link">support@comnexaapi.com</a></div><div className="footer-bottom"><span>© 2026 Comnexa API</span><nav className="footer-links" aria-label="Legal">{[{ name: "Privacy", path: "privacy" }, { name: "Terms", path: "terms" }, { name: "Data deletion", path: "data-deletion" }].map(link => <a className="text-link" key={link.path} href={`https://comnexaapi.com/${link.path}`}>{link.name}</a>)}</nav></div></footer>
  </>;
}
