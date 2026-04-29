import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ProgressBar from '../components/ProgressBar'

// ---------------------------------------------------------------------------
// Helper: query the progressbar role element
// ---------------------------------------------------------------------------
function getBar(label: string) {
  return screen.getByRole('progressbar', { name: label })
}

// ---------------------------------------------------------------------------
// 1. ARIA attributes
// ---------------------------------------------------------------------------
describe('ProgressBar – ARIA attributes', () => {
  it('has role="progressbar"', () => {
    render(<ProgressBar value={40} label="Upload progress" />)
    expect(getBar('Upload progress')).toBeInTheDocument()
  })

  it('exposes aria-valuenow equal to the current value', () => {
    render(<ProgressBar value={60} label="Upload progress" />)
    expect(getBar('Upload progress')).toHaveAttribute('aria-valuenow', '60')
  })

  it('exposes aria-valuemin="0"', () => {
    render(<ProgressBar value={30} label="Upload progress" />)
    expect(getBar('Upload progress')).toHaveAttribute('aria-valuemin', '0')
  })

  it('exposes aria-valuemax="100"', () => {
    render(<ProgressBar value={30} label="Upload progress" />)
    expect(getBar('Upload progress')).toHaveAttribute('aria-valuemax', '100')
  })

  it('uses the label prop as the accessible name', () => {
    render(<ProgressBar value={50} label="File upload" />)
    expect(screen.getByRole('progressbar', { name: 'File upload' })).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// 2. Visual fill width
// ---------------------------------------------------------------------------
describe('ProgressBar – fill width', () => {
  it('sets fill width to "0%" when value is 0', () => {
    const { container } = render(<ProgressBar value={0} label="Progress" />)
    const fill = container.querySelector('[data-testid="progress-fill"]') as HTMLElement
    expect(fill).not.toBeNull()
    expect(fill.style.width).toBe('0%')
  })

  it('sets fill width to "50%" when value is 50', () => {
    const { container } = render(<ProgressBar value={50} label="Progress" />)
    const fill = container.querySelector('[data-testid="progress-fill"]') as HTMLElement
    expect(fill.style.width).toBe('50%')
  })

  it('sets fill width to "100%" when value is 100', () => {
    const { container } = render(<ProgressBar value={100} label="Progress" />)
    const fill = container.querySelector('[data-testid="progress-fill"]') as HTMLElement
    expect(fill.style.width).toBe('100%')
  })
})

// ---------------------------------------------------------------------------
// 3. Percentage label text
// ---------------------------------------------------------------------------
describe('ProgressBar – percentage text', () => {
  it('displays "0%" when value is 0', () => {
    render(<ProgressBar value={0} label="Progress" />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('displays "42%" when value is 42', () => {
    render(<ProgressBar value={42} label="Progress" />)
    expect(screen.getByText('42%')).toBeInTheDocument()
  })

  it('displays "100%" when value is 100', () => {
    render(<ProgressBar value={100} label="Progress" />)
    expect(screen.getByText('100%')).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// 4. Clamping – out-of-range values
// ---------------------------------------------------------------------------
describe('ProgressBar – clamping', () => {
  it('clamps value below 0 to 0 (aria-valuenow)', () => {
    render(<ProgressBar value={-50} label="Progress" />)
    expect(getBar('Progress')).toHaveAttribute('aria-valuenow', '0')
  })

  it('clamps value below 0 to 0 (fill width)', () => {
    const { container } = render(<ProgressBar value={-50} label="Progress" />)
    const fill = container.querySelector('[data-testid="progress-fill"]') as HTMLElement
    expect(fill.style.width).toBe('0%')
  })

  it('clamps value below 0 to 0 (text)', () => {
    render(<ProgressBar value={-50} label="Progress" />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('clamps value above 100 to 100 (aria-valuenow)', () => {
    render(<ProgressBar value={200} label="Progress" />)
    expect(getBar('Progress')).toHaveAttribute('aria-valuenow', '100')
  })

  it('clamps value above 100 to 100 (fill width)', () => {
    const { container } = render(<ProgressBar value={200} label="Progress" />)
    const fill = container.querySelector('[data-testid="progress-fill"]') as HTMLElement
    expect(fill.style.width).toBe('100%')
  })

  it('clamps value above 100 to 100 (text)', () => {
    render(<ProgressBar value={200} label="Progress" />)
    expect(screen.getByText('100%')).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// 5. Re-render – value updates reflect in the UI
// ---------------------------------------------------------------------------
describe('ProgressBar – dynamic updates', () => {
  it('updates fill width when value prop changes', () => {
    const { container, rerender } = render(<ProgressBar value={20} label="Progress" />)
    const fill = container.querySelector('[data-testid="progress-fill"]') as HTMLElement
    expect(fill.style.width).toBe('20%')

    rerender(<ProgressBar value={80} label="Progress" />)
    expect(fill.style.width).toBe('80%')
  })

  it('updates aria-valuenow when value prop changes', () => {
    const { rerender } = render(<ProgressBar value={20} label="Progress" />)
    expect(getBar('Progress')).toHaveAttribute('aria-valuenow', '20')

    rerender(<ProgressBar value={75} label="Progress" />)
    expect(getBar('Progress')).toHaveAttribute('aria-valuenow', '75')
  })
})
