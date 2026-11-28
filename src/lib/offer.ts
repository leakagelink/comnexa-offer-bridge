export const claimUrl = "https://comnexaapi.com/app/settings";
export const offer = {
  walletCredit: 10,
  balanceTokens: 1_000_000,
  tokenExpiry: null,
  minimumDeposit: 500,
  gstRate: 0.18,
  claimsPerEmail: 1,
  claimsPerDevice: 1,
  claimsPerIndianMobile: 1,
} as const;

export const walletOffer = "₹10 wallet credit, once per email address, once per device, and once per Indian mobile number. This ₹10 is the signup bonus and the SMS trial. It is wallet credit, not cash, and it cannot be withdrawn. It stays until it is spent.";
export const tokenOffer = "1,000,000 AI tokens with no expiry date. One shared pool for the Claude and Gemini models listed on this page.";
export const confirmationOffer = "After the person opens the confirmation link in the signup email, a new account receives both of these once:";
export const smsTerms = "The ₹10 credit pays for India SMS at the price shown before you send. Current catalog prices per credit: OTP services ₹0.37, OTP platform ₹0.51, promotional ₹0.34, transactional ₹0.31. A failed send is refunded. When the ₹10 is used, more SMS need a wallet deposit. The minimum deposit is ₹500, plus 18% GST. A ₹500 credit means ₹90 GST and ₹590 payable. GST is not added to the wallet. Claiming this offer does not start a subscription, does not store a card, and does not charge anything later by itself. OTP SMS can be sent without your own DLT header or template. Promotional and transactional routes still need a template ID when that route asks for one.";

export const models = [
  { name: "Claude Fable 5.1", multiplier: 8 },
  { name: "Claude Fable 5", multiplier: 8 },
  { name: "Claude Opus 5.5", multiplier: 4 },
  { name: "Claude Opus 5", multiplier: 4 },
  { name: "Claude Opus 4.8", multiplier: 4 },
  { name: "Claude Opus 4.7", multiplier: 4 },
  { name: "Claude Opus 4.6", multiplier: 4 },
  { name: "Claude Sonnet 5.5", multiplier: 2 },
  { name: "Claude Sonnet 5", multiplier: 2 },
  { name: "Claude Sonnet 4.6", multiplier: 2 },
  { name: "Claude Haiku 5.5", multiplier: 1.3 },
  { name: "Claude Haiku 4.5", multiplier: 0.9 },
  { name: "Gemini 3.8 Flash", multiplier: 1 },
  { name: "Gemini 3.7 Flash", multiplier: 1 },
  { name: "Gemini 3.6 Flash", multiplier: 1 },
  { name: "Gemini 3.5 Flash", multiplier: 1 },
  { name: "Gemini 3.1 Pro", multiplier: 1 },
] as const;

export const smsPrices = [
  { name: "OTP services", price: 0.37 },
  { name: "OTP platform", price: 0.51 },
  { name: "Promotional", price: 0.34 },
  { name: "Transactional", price: 0.31 },
] as const;

export const faq = [
  { question: "Is the ₹10 cash?", answer: "No. The ₹10 is wallet credit for India SMS, not cash, and it cannot be withdrawn. The signup bonus and SMS trial are the same ₹10 credit. It stays until it is spent." },
  { question: "Does the token balance expire?", answer: "No. The 1,000,000 AI tokens have no expiry date. Tokens already granted still work when your wallet is later empty." },
  { question: "Do all models spend tokens at the same rate?", answer: "No. Each model has a multiplier: the number of balance tokens one provider token costs. Claude Fable uses ×8; Claude Opus ×4; Claude Sonnet ×2; Claude Haiku 5.5 ×1.3; Claude Haiku 4.5 ×0.9; and the listed Gemini models ×1. All models share one balance." },
  { question: "What happens after ₹10 of SMS?", answer: "More SMS need a wallet deposit. The minimum deposit is ₹500, plus 18% GST: ₹90 GST and ₹590 payable. GST is not added to the wallet. If the wallet cannot cover an SMS, that SMS is not sent. A failed send is refunded. Your granted AI tokens still work when the wallet is empty." },
  { question: "Is a card required?", answer: "No card is required to claim. Claiming this offer does not start a subscription, does not store a card, and does not charge anything later by itself." },
  { question: "How many times can I claim this?", answer: "A new account receives the offer once after opening the confirmation link in the signup email. The ₹10 credit is limited to once per email address, once per device, and once per Indian mobile number." },
  { question: "Which models are included?", answer: "Claude Fable 5.1 and 5; Claude Opus 5.5, 5, 4.8, 4.7, and 4.6; Claude Sonnet 5.5, 5, and 4.6; Claude Haiku 5.5 and 4.5; Gemini 3.8 Flash, 3.7 Flash, 3.6 Flash, 3.5 Flash, and 3.1 Pro. These models share the 1,000,000-token pool. A model is added here when it is available on the Comnexa AI page." },
  { question: "Can I send OTP SMS without my own DLT header?", answer: "Yes. OTP SMS can be sent without your own DLT header or template. Promotional and transactional routes still need a template ID when that route asks for one. India SMS is charged at the price shown before you send: OTP services ₹0.37, OTP platform ₹0.51, promotional ₹0.34, and transactional ₹0.31 per credit." },
] as const;

export function depositTotal(credit: number) {
  return { credit, gst: Math.round(credit * offer.gstRate * 100) / 100, payable: Math.round(credit * (1 + offer.gstRate) * 100) / 100 };
}