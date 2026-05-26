export interface CountryCode {
  code: string;
  dial: string;
  label: string;
}

export const COUNTRY_CODES: CountryCode[] = [
  { code: 'IN', dial: '+91', label: 'India (+91)' },
  { code: 'US', dial: '+1', label: 'United States (+1)' },
  { code: 'GB', dial: '+44', label: 'United Kingdom (+44)' },
  { code: 'AE', dial: '+971', label: 'UAE (+971)' },
  { code: 'SG', dial: '+65', label: 'Singapore (+65)' },
  { code: 'AU', dial: '+61', label: 'Australia (+61)' },
  { code: 'CA', dial: '+1', label: 'Canada (+1)' },
  { code: 'BD', dial: '+880', label: 'Bangladesh (+880)' },
  { code: 'PK', dial: '+92', label: 'Pakistan (+92)' },
  { code: 'NP', dial: '+977', label: 'Nepal (+977)' }
];

export const DEFAULT_COUNTRY_CODE = '+91';
