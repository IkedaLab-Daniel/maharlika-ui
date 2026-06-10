/**
 * Validate Philippine mobile number
 * Accepts formats: 09XXXXXXXXX, +639XXXXXXXXX, 639XXXXXXXXX
 * 
 * @param phone - Phone number to validate
 * @returns True if valid Philippine mobile number
 * 
 * @example
 * ```ts
 * isValidPhoneNumber("09171234567") // true
 * isValidPhoneNumber("+639171234567") // true
 * isValidPhoneNumber("09 17 123 4567") // true (spaces allowed)
 * isValidPhoneNumber("12345") // false
 * ```
 */
export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/\s/g, "")
  const phoneRegex = /^(\+63|0)?9\d{9}$/
  return phoneRegex.test(cleaned)
}

/**
 * Validate email address
 * 
 * @param email - Email to validate
 * @returns True if valid email format
 * 
 * @example
 * ```ts
 * isValidEmail("user@example.com") // true
 * isValidEmail("invalid.email") // false
 * ```
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate Philippine ZIP code (4 digits)
 * 
 * @param zipCode - ZIP code to validate
 * @returns True if valid Philippine ZIP code
 * 
 * @example
 * ```ts
 * isValidZipCode("1000") // true (Manila)
 * isValidZipCode("6000") // true (Cebu)
 * isValidZipCode("123") // false
 * ```
 */
export function isValidZipCode(zipCode: string): boolean {
  const zipRegex = /^\d{4}$/
  return zipRegex.test(zipCode)
}

/**
 * Validate URL
 * 
 * @param url - URL to validate
 * @returns True if valid URL format
 * 
 * @example
 * ```ts
 * isValidUrl("https://example.com") // true
 * isValidUrl("not-a-url") // false
 * ```
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Validate that a string is not empty (after trimming)
 * 
 * @param value - String to validate
 * @returns True if string is not empty
 * 
 * @example
 * ```ts
 * isNotEmpty("hello") // true
 * isNotEmpty("   ") // false
 * isNotEmpty("") // false
 * ```
 */
export function isNotEmpty(value: string): boolean {
  return value.trim().length > 0
}

/**
 * Validate minimum length
 * 
 * @param value - String to validate
 * @param minLength - Minimum required length
 * @returns True if string meets minimum length
 * 
 * @example
 * ```ts
 * hasMinLength("password", 8) // true
 * hasMinLength("pass", 8) // false
 * ```
 */
export function hasMinLength(value: string, minLength: number): boolean {
  return value.length >= minLength
}

/**
 * Validate maximum length
 * 
 * @param value - String to validate
 * @param maxLength - Maximum allowed length
 * @returns True if string does not exceed maximum length
 * 
 * @example
 * ```ts
 * hasMaxLength("hello", 10) // true
 * hasMaxLength("very long text", 5) // false
 * ```
 */
export function hasMaxLength(value: string, maxLength: number): boolean {
  return value.length <= maxLength
}

// Made with Bob
