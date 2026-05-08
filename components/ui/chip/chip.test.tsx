import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Chip } from './chip'

describe('Chip', () => {
  it('renders the label', () => {
    render(<Chip label="Active" />)
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('calls onToggle when clicked', async () => {
    const onToggle = jest.fn()
    render(<Chip label="Active" onToggle={onToggle} />)
    await userEvent.click(screen.getByText('Active'))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('reflects selected state via aria-pressed', () => {
    render(<Chip label="Active" selected={true} />)
    expect(screen.getByText('Active')).toHaveAttribute('aria-pressed', 'true')
  })

  it('applies selected variant styles', () => {
    const { rerender } = render(<Chip label="Active" selected={false} />)
    const chip = screen.getByText('Active')
    expect(chip).not.toHaveClass('bg-[var(--color-primary)]')

    rerender(<Chip label="Active" selected={true} />)
    expect(chip).toHaveClass('bg-[var(--color-primary)]')
  })

  /**
   * FAILING TEST — Exercise A #3
   *
   * This test documents the keyboard accessibility bug.
   * The Chip component is not focusable or keyboard-activatable.
   *
   * To fix: add role="button", tabIndex={0}, and an onKeyDown handler.
   */
  it('can be activated with the keyboard (Enter key)', async () => {
    const onToggle = jest.fn()
    render(<Chip label="Active" onToggle={onToggle} />)

    const chip = screen.getByText('Active')

    // This will fail: the chip has no tabIndex so it cannot receive focus
    chip.focus()
    await userEvent.keyboard('{Enter}')

    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('can be activated with the keyboard (Space key)', async () => {
    const onToggle = jest.fn()
    render(<Chip label="Active" onToggle={onToggle} />)

    const chip = screen.getByText('Active')
    chip.focus()
    await userEvent.keyboard(' ')

    expect(onToggle).toHaveBeenCalledTimes(1)
  })
})
