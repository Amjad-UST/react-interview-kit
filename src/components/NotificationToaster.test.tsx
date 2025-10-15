import { render, screen, fireEvent} from '@testing-library/react';
import { describe, it, expect} from 'vitest';
import NotificationToaster from './NotificationToaster';

describe('NotificationToaster', () => {
  it('shows toast on click of success button', () => {
    render(<NotificationToaster timeduration={3000} />);
    const successButton = screen.getByText('Success');
    fireEvent.click(successButton);

    const toastSuccessMessage = screen.getByText('Success!');
    expect(toastSuccessMessage).toBeInTheDocument();
  })
   it('shows toast on click of error button', () => {
    render(<NotificationToaster timeduration={3000} />);
    const errorButton = screen.getByText('Error');
    fireEvent.click(errorButton);

    const toastErrorMessage = screen.getByText('Error!');
    expect(toastErrorMessage).toBeInTheDocument();
   })
   it('shows toast on click of error button', () => {
    render(<NotificationToaster timeduration={3000} />);
    const infoButton = screen.getByText('Info');
    fireEvent.click(infoButton);

    const toastInfoMessage = screen.getByText('Info!');
    expect(toastInfoMessage).toBeInTheDocument();
   })

    it('shows toast on click of error button', () => {
    render(<NotificationToaster timeduration={3000} />);
    const warningButton = screen.getByText('Warning');
    fireEvent.click(warningButton);

    const toastWarningMessage = screen.getByText('Warning!');
    expect(toastWarningMessage).toBeInTheDocument();
   })

});
