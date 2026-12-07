/**
 * Feature flags, read on the server only. A flag is on only when its env variable is exactly "on";
 * anything else, or nothing, leaves it off.
 *
 *   FINLENS_FUND_REFERRAL=on   the "สมัครเพื่อลงทุน" card with a referral code on fund pages
 */

/**
 * The referral card on fund pages (FundReferralCard). Off by default.
 * TODO: leave off until Compliance has checked being paid for investment referrals (ค่าแนะนำการลงทุน):
 * whether a partner may accept the code, what FinLens may receive for it, and the wording on the card.
 * See Trust Center → Partner Disclosure.
 */
export function fundReferralEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.FINLENS_FUND_REFERRAL?.trim() === "on";
}
