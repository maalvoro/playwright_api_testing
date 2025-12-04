# Playwright API Testing

Automated API tests for the Happy Testing application using Playwright.

## Prerequisites

- Node.js 18 or higher
- Backend server running on `http://127.0.0.1:3000`

## Installation

```bash
npm install
npx playwright install
```

## Running Tests

### Run all API tests
```bash
npm run test:api
```

### Run tests with UI mode
```bash
npx playwright test --ui
```

### Run specific test file
```bash
npx playwright test api-tests/auth.api.spec.ts
```

### View test report
```bash
npx playwright show-report
```

## CI/CD

This project is configured to run automatically on GitHub Actions when:
- Code is pushed to the `main` branch
- Pull requests are created targeting `main`

The workflow:
1. Sets up Node.js and dependencies
2. Starts the backend server (happy_testing)
3. Runs all API tests
4. Uploads test results as artifacts

## Project Structure

```
playwright_api_testing/
├── api-tests/
│   ├── auth.api.spec.ts        # Authentication tests
│   ├── dishes.api.spec.ts      # Dishes CRUD tests
│   ├── integration.api.spec.ts # Integration & performance tests
│   ├── helpers/
│   │   └── api-test-helpers.ts # Reusable test utilities
│   ├── types/
│   │   └── api.types.ts        # TypeScript type definitions
│   └── fixtures/
│       └── test-data.ts        # Test data and fixtures
├── .github/
│   └── workflows/
│       └── playwright-api.yml  # CI/CD configuration
├── playwright.config.ts        # Playwright configuration
└── package.json

```

## Test Coverage

- **Authentication**: Registration, login, logout, session management
- **Dishes CRUD**: Create, read, update, delete operations
- **Authorization**: Protected endpoints validation
- **Performance**: Bulk operations, concurrent requests
- **Security**: SQL injection, XSS prevention
- **Error Handling**: Invalid inputs, edge cases
