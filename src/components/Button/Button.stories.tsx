import preview from '../../../.storybook/preview'
import { expect, fn, userEvent } from 'storybook/test'
import { Button } from './Button'

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'A native button for actions. Use primary for the main action, secondary for alternatives, ghost for low emphasis, and danger for destructive actions. Supports native button attributes, events, and refs. Icon-only buttons require an aria-label. Use links for navigation.' } },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: { children: 'Continue', variant: 'primary', size: 'medium', loading: false, disabled: false, onClick: fn() },
})

export const Primary = meta.story({
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Continue' })
    await expect(button).toHaveAttribute('type', 'button')
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
    button.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledTimes(3)
  },
})
export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Cancel' } })
export const Ghost = meta.story({ args: { variant: 'ghost', children: 'Learn more' } })
export const Danger = meta.story({ args: { variant: 'danger', children: 'Delete item' } })
export const Small = meta.story({ args: { size: 'small' } })
export const Large = meta.story({ args: { size: 'large' } })
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button')
    await expect(button).toBeDisabled()
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})
export const Loading = meta.story({
  args: { loading: true, children: 'Saving changes' },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'Saving changes' })
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(button).toBeDisabled()
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})
export const WithIcon = meta.story({
  args: { children: <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Add item</> },
})
