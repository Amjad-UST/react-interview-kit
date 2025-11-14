import { render, screen } from '@testing-library/react'
import './Toaster'
import { describe, expect, it, vi } from 'vitest'
import Toaster from './Toaster'

describe('Toaster component tests', () => {

    const onClose = vi.fn();
    it('renders the Toaster component and do not display the toast box when showToast= false', () => {
        render(<Toaster showToast={false} type={'info'} title={''} onClose={onClose} />)
        expect(screen.queryByTestId('toaster-container')).toBeNull();
    })

    it('renders the Info Toaster component', () => {

        const infoTitleText = "I am an Info toast"
        render(<Toaster showToast={true} type={'info'} title={infoTitleText} onClose={onClose} />)
        expect(screen.queryByTestId('toaster-container')).toBeInTheDocument();

        expect(screen.queryByText(infoTitleText)).toBeInTheDocument();

    })

    it('renders the Toaster component with correct title', () => {

        const infoTitleText = "I am an Info toast"
        render(<Toaster showToast={true} type={'info'} title={infoTitleText} onClose={onClose} />)
        expect(screen.queryByTestId('toaster-container')).toBeInTheDocument();

        expect(screen.queryByText(infoTitleText)).toBeInTheDocument();

    })

    it('renders the Info Toaster component', () => {

        const infoTitleText = "I am an Info toast"
        const { container } = render(<Toaster showToast={true} type={'info'} title={infoTitleText} onClose={onClose} />)

        const toastContentDiv = container.querySelector('.toast-content')
        expect(toastContentDiv).toHaveClass('toast-content-info')

    })

    it('renders the Success Toaster component', () => {

        const infoTitleText = "I am Success toast"
        const { container } = render(<Toaster showToast={true} type={'success'} title={infoTitleText} onClose={onClose} />)
        const toastContentDiv = container.querySelector('.toast-content')
        expect(toastContentDiv).toHaveClass('toast-content-success')

    })

    it('renders the Error Toaster component', () => {

        const infoTitleText = "I am Error toast"
        const { container } = render(<Toaster showToast={true} type={'error'} title={infoTitleText} onClose={onClose} />)
        const toastContentDiv = container.querySelector('.toast-content')
        expect(toastContentDiv).toHaveClass('toast-content-error')

    })
})