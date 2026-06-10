# 🇵🇭 Maharlika UI

A shadcn-inspired component framework for government portals, public service systems, and civic applications.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)

## 🎯 Vision

Maharlika UI provides production-ready, accessible components specifically designed for:

- 🏛️ Government portals
- 🏢 Public service systems
- 💼 Recruitment portals
- 🎓 Universities and colleges
- 👥 Citizen-facing applications
- 📊 Internal administrative systems

## ✨ Features

- **Source-Code Distribution** - Components are installed as editable files in your project
- **Philippine-Focused** - Built-in formatters and validators for Philippine context
- **Accessible** - WCAG 2.1 AA compliant
- **Type-Safe** - 100% TypeScript
- **Customizable** - Full control over styling and behavior
- **Modern Stack** - React 19, TypeScript 5, Tailwind CSS v4

## 🚀 Quick Start

### Installation

```bash
# Initialize Maharlika UI in your project
npx maharlika-ui init

# Add components
npx maharlika-ui add button
npx maharlika-ui add card
```

### Usage

```tsx
import { Button } from "@/components/ui/button"

export default function App() {
  return (
    <Button variant="default" size="lg">
      Apply Now
    </Button>
  )
}
```

## 📦 Packages

This monorepo contains:

### Core Packages

- **`maharlika-ui`** - CLI tool for installing components
- **`@maharlika-ui/registry`** - Registry resolution and metadata management
- **`@maharlika-ui/themes`** - Theme configurations and design tokens
- **`@maharlika-ui/utils`** - Utility functions and helpers

### Apps

- **`docs`** - Documentation site (Next.js)
- **`registry-site`** - Registry API (future)

## 🎨 Design System

### Maharlika Theme

Inspired by the Philippine flag colors:

- **Primary**: Philippine Blue (#081f72)
- **Secondary**: Philippine Yellow (#f6c945)
- **Background**: Light Purple (#f5f3fa)

### Components

#### UI Primitives
- Button, Card, Badge, Input, Textarea
- Select, Dialog, Sheet, Tabs, Table
- Pagination, Avatar, Dropdown Menu, Alert

#### Civic Components
- RecruitmentHero, JobSearch, JobCard
- VacancyGrid, FeatureCard
- GovernmentNavbar, GovernmentFooter

#### Templates
- Recruitment Portal
- LGU Website
- University Recruitment Portal

## 🛠️ Development

### Prerequisites

- Node.js 18+
- pnpm 8+

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/maharlika-ui.git
cd maharlika-ui

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run in development mode
pnpm dev
```

### Project Structure

```
maharlika-ui/
├── apps/
│   ├── docs/              # Documentation site
│   └── registry-site/     # Registry API
├── packages/
│   ├── cli/               # CLI tool
│   ├── registry/          # Registry system
│   ├── themes/            # Theme configurations
│   ├── ui/                # Component source
│   └── utils/             # Utility functions
└── registry/
    ├── ui/                # Component registry
    ├── blocks/            # Block registry
    └── templates/         # Template registry
```

## 📚 Documentation

- [Architecture](./ARCHITECTURE.md) - Technical architecture and design decisions
- [Implementation Guide](./IMPLEMENTATION_GUIDE.md) - Detailed implementation specs
- [Roadmap](./ROADMAP.md) - Development roadmap and milestones
- [Quick Start](./QUICK_START.md) - Step-by-step setup guide

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details

## 🙏 Acknowledgments

- Inspired by [shadcn/ui](https://ui.shadcn.com/)
- Built with [Radix UI](https://www.radix-ui.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

- 📧 Email: support@maharlika-ui.dev
- 💬 Discord: [Join our community](https://discord.gg/maharlika-ui)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/maharlika-ui/issues)

---

Made with ❤️ for the Philippine developer community
