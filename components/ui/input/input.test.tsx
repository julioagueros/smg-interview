import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './input'

describe('Input', () => {
  it('renders without crashing', () => {
    render(<Input aria-label="Test input" />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('renders a label when provided', () => {
    render(<Input label="Email address" />)
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
  })

  it('renders helper text', () => {
    render(<Input label="Name" helperText="Enter your full name" />)
    expect(screen.getByText('Enter your full name')).toBeInTheDocument()
  })

  it('renders error message and applies error variant', () => {
    render(<Input label="Email" errorMessage="Invalid email address" />)
    const error = screen.getByRole('alert')
    expect(error).toHaveTextContent('Invalid email address')
  })

  it('sets aria-invalid when errorMessage is provided', () => {
    render(<Input label="Email" errorMessage="Required" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('does not show helper text when error message is present', () => {
    render(<Input label="Field" helperText="Helper" errorMessage="Error!" />)
    expect(screen.queryByText('Helper')).not.toBeInTheDocument()
    expect(screen.getByText('Error!')).toBeInTheDocument()
  })

  it('calls onChange with typed value', async () => {
    const onChange = jest.fn()
    render(<Input aria-label="test" onChange={onChange} />)
    await userEvent.type(screen.getByRole('textbox'), 'hello')
    expect(onChange).toHaveBeenCalled()
  })

  it('forwards ref to the input element', () => {
    const ref = { current: null as HTMLInputElement | null }
    render(<Input ref={ref} aria-label="ref test" />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })

  it('respects disabled state', () => {
    render(<Input aria-label="disabled" disabled />)
    expect(screen.getByRole('textbox')).toBeDisabled()
  })
})
