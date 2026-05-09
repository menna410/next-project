import type { AppLocale } from "@/lib/i18n";

const enCheckoutErrors = {
  cartEmpty: "Your cart is empty.",
  invalidCartPayload: "Couldn't read cart data.",
  invalidCartItems: "Cart line items are invalid.",
  completeShipping: "Please complete all contact and address fields.",
  productUnavailable: "A product is no longer available.",
  stockPrefix: "Insufficient stock for",
  promoEnterCode: "Please enter a promo code.",
  promoInvalid: "Promo code is invalid or inactive.",
  promoExpired: "This promo code has expired.",
  promoMinSubtotal: (min: string) => `Minimum order of $${min} required for this code.`,
  useStripeCheckout:
    "Card payment uses the Proceed to payment button. Please select card payment and use that button.",
} as const;

const enPaymentErrors = {
  unauthorized: "Please sign in.",
  invalidId: "Invalid id.",
  notFound: "Payment method not found.",
  invalidInput: "Couldn't process the submitted data.",
  last4Digits: "Enter the last 4 digits of the card.",
} as const;

const enProfileErrors = {
  unauthorized: "Please sign in.",
  invalidInput: "Couldn't save. Check your fields.",
} as const;

export function getCheckoutErrors(locale: AppLocale) {
  void locale;
  return enCheckoutErrors;
}

export function getPaymentErrors(locale: AppLocale) {
  void locale;
  return enPaymentErrors;
}

export function getProfileErrors(locale: AppLocale) {
  void locale;
  return enProfileErrors;
}
