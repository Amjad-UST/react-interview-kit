import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { describe, expect, it } from 'vitest'

describe('App', () => {
  it('renders the App component', () => {
    render(<App />)
  })

  it('renders the App component with Info Toast button', () => {
    render(<App />)
    const infoButton = screen.getByRole('button', { name: 'info-button' })
    expect(infoButton).toBeInTheDocument();
    fireEvent.click(infoButton);
    expect(screen.getByText("This is an Info Toast")).toBeInTheDocument();

  })

  it('renders the App component with Success Toast button', () => {
    render(<App />)
    const infoButton = screen.getByRole('button', { name: 'success-button' })
    expect(infoButton).toBeInTheDocument();
    fireEvent.click(infoButton);
    expect(screen.getByText("This is Success Toast")).toBeInTheDocument();

  })

  it('renders the App component with Success Toast button', () => {
    render(<App />)
    const infoButton = screen.getByRole('button', { name: 'error-button' })
    expect(infoButton).toBeInTheDocument();
    fireEvent.click(infoButton);
    expect(screen.getByText("This is Error Toast")).toBeInTheDocument();

  })

})