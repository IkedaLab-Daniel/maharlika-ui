/**
 * Format date for Philippine locale
 * 
 * @param date - Date to format
 * @returns Formatted date string
 * 
 * @example
 * ```ts
 * formatDate(new Date("2024-01-15")) // "January 15, 2024"
 * formatDate("2024-01-15") // "January 15, 2024"
 * ```
 */
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date))
}

/**
 * Format date with time for Philippine locale
 * 
 * @param date - Date to format
 * @returns Formatted date and time string
 * 
 * @example
 * ```ts
 * formatDateTime(new Date("2024-01-15T14:30:00")) // "January 15, 2024 at 2:30 PM"
 * ```
 */
export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date))
}

/**
 * Format currency in Philippine Peso
 * 
 * @param amount - Amount to format
 * @returns Formatted currency string
 * 
 * @example
 * ```ts
 * formatCurrency(1234.56) // "₱1,234.56"
 * formatCurrency(1000000) // "₱1,000,000.00"
 * ```
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(amount)
}

/**
 * Format number with Philippine locale
 * 
 * @param value - Number to format
 * @returns Formatted number string
 * 
 * @example
 * ```ts
 * formatNumber(1234567) // "1,234,567"
 * ```
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-PH").format(value)
}

/**
 * Format relative time (e.g., "2 days ago")
 * 
 * @param date - Date to format
 * @returns Relative time string
 * 
 * @example
 * ```ts
 * formatRelativeTime(new Date(Date.now() - 86400000)) // "1 day ago"
 * ```
 */
export function formatRelativeTime(date: Date | string): string {
  const now = new Date()
  const then = new Date(date)
  const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000)

  const rtf = new Intl.RelativeTimeFormat("en-PH", { numeric: "auto" })

  if (diffInSeconds < 60) {
    return rtf.format(-diffInSeconds, "second")
  } else if (diffInSeconds < 3600) {
    return rtf.format(-Math.floor(diffInSeconds / 60), "minute")
  } else if (diffInSeconds < 86400) {
    return rtf.format(-Math.floor(diffInSeconds / 3600), "hour")
  } else if (diffInSeconds < 2592000) {
    return rtf.format(-Math.floor(diffInSeconds / 86400), "day")
  } else if (diffInSeconds < 31536000) {
    return rtf.format(-Math.floor(diffInSeconds / 2592000), "month")
  } else {
    return rtf.format(-Math.floor(diffInSeconds / 31536000), "year")
  }
}

// Made with Bob
