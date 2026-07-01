import { render, screen } from '@testing-library/react'
import { Badge } from './Badge'

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>in progress</Badge>)
    expect(screen.getByText('in progress')).toBeInTheDocument()
  })

  it('applies default variant and size via data attributes', () => {
    render(<Badge>label</Badge>)
    const el = screen.getByText('label')
    expect(el).toHaveAttribute('data-variant', 'default')
    expect(el).toHaveAttribute('data-size', 'sm')
  })

  it('forwards custom variant', () => {
    render(<Badge variant="success">done</Badge>)
    expect(screen.getByText('done')).toHaveAttribute('data-variant', 'success')
  })
})
