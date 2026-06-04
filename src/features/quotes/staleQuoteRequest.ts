import type { Quote } from "../../db/schema.js";

export const STALE_QUOTE_REQUEST_DAYS = 5;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const isStaleQuoteRequest = (quote: Quote) => {
  if (quote.status !== "requested") {
    return false;
  }

  const ageMs = Date.now() - quote.updatedAt.getTime();
  return ageMs > STALE_QUOTE_REQUEST_DAYS * MS_PER_DAY;
};
