## 1. Install Dependencies

From the project root:

```bash
npm install
```

This installs:

| Dependency   | Purpose                                   |
| ------------ | ----------------------------------------- |
| `typescript` | TypeScript compiler                       |
| `ts-node`    | Run `.ts` files directly without building |
| `jest`       | Unit-test framework                       |
| `ts-jest`    | Jest preset for TypeScript                |
| `@types/*`   | Type definitions                          |

---

## 2. Run the Project (without building)

Use the entry point in `src/index.ts` directly:

```bash
npm start
```

This runs `ts-node src/index.ts`, which calls `merge` with sample inputs and
prints the result.

> Until `merge` is implemented it will print `merge() is not implemented yet`.

---

## 3. Build the Project

Compile TypeScript to JavaScript (output goes to `dist/`):

```bash
npm run build
```

Then run the compiled output:

```bash
node dist/index.js
```

Other useful scripts:

```bash
npm run clean   # remove dist/ and coverage/
```

---

## 4. Run the Unit Tests

```bash
npm test
```

Run tests in watch mode while developing:

```bash
npm run test:watch
```

Jest is configured in `jest.config.js` to look for test files inside the
`tests/` directory matching `**/*.test.ts`.

> The project ships with `passWithNoTests: true`, so `npm test` succeeds even
> before any test files have been added. Add your tests to remove the reliance
> on this flag.
