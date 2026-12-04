export interface ContactFormValues {
  name: string;
  email: string;
  placement: string;
  style: string;
  budget: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type PaymentMethod = 'card' | 'apple-pay' | 'link';

export interface CheckoutPaymentValues {
  method: PaymentMethod;
  cardholder: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  zip: string;
}

export interface CheckoutPaymentErrors {
  cardholder?: string;
  cardNumber?: string;
  expiry?: string;
  cvc?: string;
  zip?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please describe your tattoo idea.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please share a bit more detail (at least 10 characters).';
  }

  return errors;
}

export function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

export function validateCheckoutPayment(values: CheckoutPaymentValues): CheckoutPaymentErrors {
  if (values.method !== 'card') {
    return {};
  }

  const errors: CheckoutPaymentErrors = {};
  const digits = values.cardNumber.replace(/\D/g, '');
  const expiryDigits = values.expiry.replace(/\D/g, '');
  const cvcDigits = values.cvc.replace(/\D/g, '');

  if (!values.cardholder.trim()) {
    errors.cardholder = 'Enter the name on the card.';
  }

  if (digits.length < 15) {
    errors.cardNumber = 'Enter a valid 16-digit card number.';
  }

  if (expiryDigits.length !== 4) {
    errors.expiry = 'Use MM / YY format.';
  } else {
    const month = Number(expiryDigits.slice(0, 2));
    if (month < 1 || month > 12) {
      errors.expiry = 'Enter a valid month (01–12).';
    }
  }

  if (cvcDigits.length < 3 || cvcDigits.length > 4) {
    errors.cvc = 'Enter a 3 or 4 digit CVC.';
  }

  if (values.zip.trim().length < 4) {
    errors.zip = 'Enter your ZIP or postal code.';
  }

  return errors;
}

export function hasValidationErrors(
  errors: ContactFormErrors | CheckoutPaymentErrors
): boolean {
  return Object.values(errors).some(Boolean);
}
