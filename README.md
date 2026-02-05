# React + TypeScript + Vite + TailwindCSS Project

## 🎯 Project Constitution

This project follows strict guidelines for rapid development:

1. **Mandatory Technologies**: ReactJS (Vite) + TypeScript + TailwindCSS
2. **Speed Run Mode**: NO Unit Tests, NO Vitest/Jest - focus on rapid development
3. **Code Style**: Clean Code principles, small components, clear English naming
4. **Security & UX**: Strict input validation and loading states to prevent spam clicks

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Button with loading state
│   ├── InputField.tsx  # Input with validation
│   ├── TextAreaField.tsx
│   └── ExampleForm.tsx # Example implementation
├── hooks/              # Custom React hooks
│   ├── useLoading.ts   # Loading state management
│   └── useFormValidation.ts # Form validation logic
├── types/              # TypeScript type definitions
│   └── form.ts
├── utils/              # Utility functions
│   └── validation.ts   # Validation rules and helpers
├── App.tsx             # Main application component
└── main.tsx           # Application entry point
```

## 🎨 Features

### ✅ Input Validation
- Real-time field validation
- Clear error messages
- Required field indicators
- Multiple validation rules per field

### ⏳ Loading States
- Prevents spam clicks during async operations
- Visual loading indicators
- Disabled states during processing

### 🎯 Clean Code Principles
- Small, focused components
- Single responsibility principle
- Clear, descriptive naming
- Proper TypeScript types

### 🎨 TailwindCSS Styling
- Utility-first CSS framework
- Responsive design ready
- Consistent design tokens
- Easy customization

## 💡 Example Usage

The `ExampleForm` component demonstrates all best practices:

```tsx
import { ExampleForm } from './components/ExampleForm';

function App() {
  return <ExampleForm />;
}
```

## 🔧 Validation Rules

Available validation rules in `src/utils/validation.ts`:

- `required(fieldName)` - Field must not be empty
- `minLength(fieldName, length)` - Minimum character length
- `maxLength(fieldName, length)` - Maximum character length
- `email()` - Valid email format
- `alphanumeric(fieldName)` - Only letters and numbers

## 🎯 Custom Hooks

### `useLoading`
Manages loading states and prevents concurrent operations:

```tsx
const { isLoading, withLoading } = useLoading();

const handleSubmit = async () => {
  await withLoading(async () => {
    // Your async operation
  });
};
```

### `useFormValidation`
Handles form validation with custom rules:

```tsx
const { errors, validateAllFields } = useFormValidation({
  username: [
    VALIDATION_RULES.required('Username'),
    VALIDATION_RULES.minLength('Username', 3),
  ],
});
```

## 🚫 What This Project Does NOT Include

Following Speed Run mode:
- ❌ No unit tests
- ❌ No testing frameworks (Vitest/Jest)
- ❌ No test configuration

Focus is on rapid feature development with clean, maintainable code.

## 📝 Development Guidelines

1. **Component Size**: Keep components small and focused
2. **Naming**: Use clear, descriptive English names
3. **Validation**: Always validate user input
4. **Loading States**: Always show loading indicators for async operations
5. **TypeScript**: Use proper types, avoid `any`
6. **TailwindCSS**: Use utility classes, avoid custom CSS when possible

## 🔒 Security Best Practices

- ✅ Input validation on all form fields
- ✅ Sanitize user input before submission
- ✅ Prevent spam clicks with loading states
- ✅ Clear error messages without exposing system details
- ✅ Accessible form elements with ARIA labels

## 🎨 Customization

### TailwindCSS Configuration
Edit `tailwind.config.js` to customize colors, spacing, fonts, etc.

### Validation Rules
Add custom validation rules in `src/utils/validation.ts`

### Components
All components are in `src/components/` and can be easily customized or extended

## 📦 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **TailwindCSS** - Utility-first CSS framework

## 🤝 Contributing

Follow the project constitution:
1. No tests required (Speed Run mode)
2. Use Clean Code principles
3. Implement proper validation
4. Add loading states for async operations

## 📄 License

MIT License - feel free to use this project as a template for your own applications
```
