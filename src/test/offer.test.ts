import { describe, expect, it } from "vitest";
import { claimUrl, depositTotal, models, offer, smsPrices } from "@/lib/offer";

describe("Comnexa offer rules", () => {
  it("uses the existing settings page for claiming", () => {
    expect(claimUrl).toBe("https://comnexaapi.com/app/settings");
  });
  it("has one ₹10 wallet bonus, not a separate SMS trial bonus", () => {
    expect(offer.walletCredit).toBe(10);
  });
  it("grants 1,000,000 shared balance tokens", () => {
    expect(offer.balanceTokens).toBe(1_000_000);
  });
  it("has no token expiry", () => {
    expect(offer.tokenExpiry).toBeNull();
  });
  it("limits wallet claims to once per email", () => {
    expect(offer.claimsPerEmail).toBe(1);
  });
  it("limits wallet claims to once per device", () => {
    expect(offer.claimsPerDevice).toBe(1);
  });
  it("limits wallet claims to once per Indian mobile number", () => {
    expect(offer.claimsPerIndianMobile).toBe(1);
  });
  it("requires a minimum ₹500 credit deposit", () => {
    expect(offer.minimumDeposit).toBe(500);
  });
  it("charges 18% GST without adding the tax to wallet credit", () => {
    expect(offer.gstRate).toBe(0.18);
    expect(depositTotal(500)).toEqual({ credit: 500, gst: 90, payable: 590 });
  });
  it.each([
    ["OTP services", 0.37], ["OTP platform", 0.51], ["Promotional", 0.34], ["Transactional", 0.31],
  ])("prices %s at ₹%s per credit", (name, price) => {
    expect(smsPrices.find(route => route.name === name)?.price).toBe(price);
  });
  it.each([
    ["Claude Fable 5.1", 8], ["Claude Fable 5", 8],
    ["Claude Opus 5.5", 4], ["Claude Opus 5", 4], ["Claude Opus 4.8", 4], ["Claude Opus 4.7", 4], ["Claude Opus 4.6", 4],
    ["Claude Sonnet 5.5", 2], ["Claude Sonnet 5", 2], ["Claude Sonnet 4.6", 2],
    ["Claude Haiku 5.5", 1.3], ["Claude Haiku 4.5", 0.9],
    ["Gemini 3.8 Flash", 1], ["Gemini 3.7 Flash", 1], ["Gemini 3.6 Flash", 1], ["Gemini 3.5 Flash", 1], ["Gemini 3.1 Pro", 1],
  ])("charges the requested multiplier for %s", (name, multiplier) => {
    expect(models.find(model => model.name === name)?.multiplier).toBe(multiplier);
  });
  it("includes exactly the 17 specified models", () => {
    expect(models).toHaveLength(17);
  });
});