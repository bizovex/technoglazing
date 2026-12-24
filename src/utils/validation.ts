export type Errors<T> = Partial<Record<keyof T, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// GOV.UK-style postcode pattern: covers standard formats plus GIR 0AA.
const POSTCODE = /^(GIR ?0AA|[A-PR-UWYZ]([0-9]{1,2}|[A-HK-Y][0-9]([0-9]|[ABEHMNPRV-Y])?|[0-9][A-HJKPS-UW]) ?[0-9][ABD-HJLNP-UW-Z]{2})$/i;

export const isEmail = (v: string) => EMAIL.test(v.trim());
export const isUkPostcode = (v: string) => POSTCODE.test(v.trim().replace(/\s+/g, ' '));
export const isUkPhone = (v: string) => {
  const n = v.replace(/[\s().-]/g, '').replace(/^(\+44|0044)0?/, '0');
  return /^0(1\d{8,9}|2\d{9}|3\d{9}|7\d{9}|8\d{8,9})$/.test(n);
};
export const formatPostcode = (v: string) => {
  const s = v.replace(/\s+/g, '').toUpperCase();
  return s.length > 4 ? `${s.slice(0, -3)} ${s.slice(-3)}` : s;
};

export const checks = {
  name: (v: string) => (v.trim().length < 2 ? 'Enter your full name.' : undefined),
  email: (v: string) => (!v.trim() ? 'Enter your email address.' : isEmail(v) ? undefined : 'Enter an email address in the format name@example.co.uk.'),
  phone: (v: string) => (!v.trim() ? 'Enter your phone number.' : isUkPhone(v) ? undefined : 'Enter a UK phone number, such as 07700 900123.'),
  postcode: (v: string) => (!v.trim() ? 'Enter the project postcode.' : isUkPostcode(v) ? undefined : 'Enter a full UK postcode, such as LS1 4AP.'),
  required: (label: string) => (v: string) => (v.trim() ? undefined : label),
  minLength: (n: number, msg: string) => (v: string) => (v.trim().length >= n ? undefined : msg),
};
