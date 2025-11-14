import { render, screen } from '@testing-library/react'
import './Toaster'
import { describe, expect, it } from 'vitest'
import Toaster from './Toaster'

describe('Toaster component tests', () => {
    it('renders the Toaster component and do not display the toast box when showToast= false', () => {
        render(<Toaster showToast={false} type={'info'} title={''} />)
        screen.debug(); // prints out the jsx in the App component unto the command line
        expect(screen.queryByTestId('toaster-container')).toBeNull();
    })

    it('renders the Info Toaster component', () => {

        const infoTitleText = "I am an Info toast"
        render(<Toaster showToast={true} type={'info'} title={infoTitleText} />)
        screen.debug(); // prints out the jsx in the App component unto the command line
        expect(screen.queryByTestId('toaster-container')).toBeInTheDocument();

        expect(screen.queryByText(infoTitleText)).toBeInTheDocument();

    })

    it('renders the Toaster component with correct title', () => {

        const infoTitleText = "I am an Info toast"
        render(<Toaster showToast={true} type={'info'} title={infoTitleText} />)
        screen.debug(); // prints out the jsx in the App component unto the command line
        expect(screen.queryByTestId('toaster-container')).toBeInTheDocument();

        expect(screen.queryByText(infoTitleText)).toBeInTheDocument();

    })

    it('renders the Info Toaster component', () => {

        const infoTitleText = "I am an Info toast"
        const { container } = render(<Toaster showToast={true} type={'info'} title={infoTitleText} />)
        screen.debug(); // prints out the jsx in the App component unto the command line

        const toastContentDiv = container.querySelector('.toast-content')
        expect(toastContentDiv).toHaveClass('toast-content-info')

    })

    it('renders the Success Toaster component', () => {

        const infoTitleText = "I am Success toast"
        const { container } = render(<Toaster showToast={true} type={'success'} title={infoTitleText} />)
        screen.debug(); // prints out the jsx in the App component unto the command line

        const toastContentDiv = container.querySelector('.toast-content')
        expect(toastContentDiv).toHaveClass('toast-content-success')

    })

    it('renders the Error Toaster component', () => {

        const infoTitleText = "I am Error toast"
        const { container } = render(<Toaster showToast={true} type={'error'} title={infoTitleText} />)
        screen.debug(); // prints out the jsx in the App component unto the command line

        const toastContentDiv = container.querySelector('.toast-content')
        expect(toastContentDiv).toHaveClass('toast-content-error')

    })
})