# @maharlika-ui/utils

Utility functions for Maharlika UI components and applications.

## Installation

```bash
pnpm add @maharlika-ui/utils
```

## Usage

### Class Name Utilities

```typescript
import { cn } from "@maharlika-ui/utils"

// Merge Tailwind classes with proper precedence
cn("px-2 py-1", "px-4") // "py-1 px-4"
cn("text-red-500", condition && "text-blue-500")
```

### Formatting Utilities

```typescript
import {
  formatDate,
  formatDateTime,
  formatCurrency,
  formatNumber,
  formatRelativeTime,
} from "@maharlika-ui/utils"

// Format dates for Philippine locale
formatDate(new Date("2024-01-15")) // "January 15, 2024"
formatDateTime(new Date("2024-01-15T14:30:00")) // "January 15, 2024 at 2:30 PM"

// Format currency in Philippine Peso
formatCurrency(1234.56) // "₱1,234.56"

// Format numbers
formatNumber(1234567) // "1,234,567"

// Format relative time
formatRelativeTime(new Date(Date.now() - 86400000)) // "1 day ago"
```

### Validation Utilities

```typescript
import {
  isValidPhoneNumber,
  isValidEmail,
  isValidZipCode,
  isValidUrl,
  isNotEmpty,
  hasMinLength,
  hasMaxLength,
} from "@maharlika-ui/utils"

// Validate Philippine mobile numbers
isValidPhoneNumber("09171234567") // true
isValidPhoneNumber("+639171234567") // true

// Validate email
isValidEmail("user@example.com") // true

// Validate Philippine ZIP code
isValidZipCode("1000") // true

// Validate URL
isValidUrl("https://example.com") // true

// String validation
isNotEmpty("hello") // true
hasMinLength("password", 8) // true
hasMaxLength("hello", 10) // true
```

## API Reference

See [documentation](https://maharlika-ui.dev/docs/utils) for full API reference.

## License

MIT