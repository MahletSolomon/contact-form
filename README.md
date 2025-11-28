# Contact Form

A responsive React contact form that uses `react-hook-form` for state management and validation. Users can submit their name, email, and a message. Client-side safeguards prevent empty submissions and enforce a valid email format while providing helpful error and success messaging.

## Features

- Built with React 18 and `react-hook-form` for declarative state handling
- Required-field and email-pattern validation with accessible error messages
- Success feedback after valid submissions and automatic field resets
- Modern, responsive styling without external CSS frameworks
- Automated tests covering validation rules and submission behavior

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Run the development server

```bash
npm start
```

Visit `http://localhost:3000` to interact with the form.

### Run tests

```bash
npm test
```

The test suite verifies required-field validation, email formatting, and successful submission handling.

### Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── App.css          # Global styles and form layout
├── App.js           # Root component that renders the contact form
├── App.test.js      # Validation and submission tests
├── ContactForm.js   # Form component using react-hook-form
└── ...CRA defaults
```

## Testing Strategy

The tests mimic real user behavior:

- Submitting with empty inputs shows every required-field error.
- Entering an invalid email triggers the email-pattern error message.
- Valid submissions show the success message and clear the form inputs.

These checks keep regressions out of the validation logic and ensure users cannot submit incomplete or malformed data.
