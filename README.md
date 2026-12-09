# Story playground

A focused React + TypeScript component playground. Includes a reusable Button, an interactive documentation page, and Storybook stories with accessibility and interaction checks.

## Development

```sh
npm install
npm run dev          # Documentation app
npm run storybook    # Storybook on port 6006
```

## Button

```tsx
import { Button } from './src/components/Button'

<Button onClick={handleSave}>Save changes</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="danger" size="small">Delete item</Button>
<Button loading={isSaving}>{isSaving ? 'Saving changes' : 'Save changes'}</Button>
```

The component imports its own CSS. It supports React 19 refs and all native button attributes. Defaults: `variant="primary"`, `size="medium"`, `type="button"`, `loading={false}`, `disabled={false}`. Variants: `primary`, `secondary`, `ghost`, `danger`. Sizes: `small` (32px), `medium` (40px), `large` (48px); heights can grow for wrapping content.

Loading displays a decorative spinner, sets `aria-busy`, and disables interaction. Keep a descriptive label and announce asynchronous completion with a live status message in your application. Pass `type="submit"` explicitly for forms. Use anchors for navigation. Icon-only buttons need an `aria-label`; decorative icons need `aria-hidden="true"`. Reduced-motion preferences stop the spinner animation.

## Validation

```sh
npm run lint
npm run build
npm run build-storybook
npx vitest run
```

Storybook browser tests check click and keyboard activation, default button type, and disabled/loading behavior. Tests require Playwright Chromium (`npx playwright install chromium` if it is not installed).

## Structure

- `src/components/Button/`: component, scoped styles, exports, and stories
- `src/App.tsx`: interactive documentation
- `.storybook/`: Storybook configuration

The Vite starter artwork and Storybook example pages have been removed. No runtime UI dependencies are required beyond React.
