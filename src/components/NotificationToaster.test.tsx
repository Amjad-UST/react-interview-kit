import { render, screen, fireEvent,act} from '@testing-library/react';
import { describe, it, expect,vi,afterEach,beforeEach} from 'vitest';
import NotificationToaster from './NotificationToaster';
beforeEach(()=>{
        vi.useFakeTimers()
    })

    afterEach(()=>{
         vi.runOnlyPendingTimers();
        vi.useRealTimers();
    })
describe('NotificationToaster', () => {
  it('shows toast on click of buttons', () => {
    render(<NotificationToaster timeduration={3000} />);
    const successButton = screen.getByText('Success');
    fireEvent.click(successButton);

    const toastSuccessMessage = screen.getByText('Success!');
    expect(toastSuccessMessage).toBeInTheDocument();

    const errorButton = screen.getByText('Error');
    fireEvent.click(errorButton);

    const toastErrorMessage = screen.getByText('Error!');
    expect(toastErrorMessage).toBeInTheDocument();

    const infoButton = screen.getByText('Info');
    fireEvent.click(infoButton);

    const toastInfoMessage = screen.getByText('Info!');
    expect(toastInfoMessage).toBeInTheDocument();

    const warningButton = screen.getByText('Warning');
    fireEvent.click(warningButton);

    const toastWarningMessage = screen.getByText('Warning!');
    expect(toastWarningMessage).toBeInTheDocument();
  });
//   it('auto dismiss of toast',()=>{
//       render(<NotificationToaster timeduration={3000}/>)
//       let btn=screen.getByText('Success');
//         fireEvent.click(btn)
//         expect(screen.getByText("Success!")).toBeInTheDocument(); 
//         act(()=>{
//             vi.advanceTimersByTime(3000);
//         })
//         expect(screen.queryByText("Success!")).not.toBeInTheDocument();
//         vi.useRealTimers();
//   })
});
