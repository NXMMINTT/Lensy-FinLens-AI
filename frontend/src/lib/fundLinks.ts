/**
 * Every page that takes a fund takes it by its code (the Fund ID), so one fund can be followed from
 * page to page without typing its name again. One place builds those links. Browser-safe.
 */
const enc = encodeURIComponent;
const list = (codes: string[]) => enc(codes.join(","));

export const fundLinks = {
  page: (code: string, tab?: "overview" | "fees" | "risks" | "news" | "sources") => `/funds/${enc(code)}${tab ? `#${tab}` : ""}`,
  ask: (codes: string[]) => `/chat?fund=${list(codes)}`,
  compare: (codes: string[]) => `/compare?funds=${list(codes)}`,
  calculator: (codes: string[]) => `/calculator?funds=${list(codes)}`,
  feeXRay: (code: string) => `/calculator?cat=xray&fund=${enc(code)}`,
  news: (code: string) => `/news?fund=${enc(code)}`,
};
