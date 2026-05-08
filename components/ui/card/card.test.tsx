import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardBody, CardFooter } from './card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies the elevated variant class', () => {
    const { container } = render(<Card variant="elevated">Content</Card>)
    expect(container.firstChild).toHaveClass('shadow-[var(--shadow-raised)]')
  })

  it('applies the flat variant (no shadow)', () => {
    const { container } = render(<Card variant="flat">Content</Card>)
    expect(container.firstChild).toHaveClass('shadow-none')
  })

  it('applies custom className', () => {
    const { container } = render(<Card className="custom-class">Content</Card>)
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('forwards ref', () => {
    const ref = { current: null }
    render(<Card ref={ref}>Content</Card>)
    expect(ref.current).not.toBeNull()
  })
})

describe('Card sub-components', () => {
  it('renders CardHeader, CardBody, CardFooter', () => {
    render(
      <Card>
        <CardHeader>Header</CardHeader>
        <CardBody>Body</CardBody>
        <CardFooter>Footer</CardFooter>
      </Card>
    )
    expect(screen.getByText('Header')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Footer')).toBeInTheDocument()
  })
})
