import React from 'react';

import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { WinnerDisplay } from './WinnerDisplay.extended';

// TODO complete tests
describe('WinnerDisplayExtended', () => {
  it('renders the winner text correctly', () => {
    render(<WinnerDisplay text="Parzifal" />);

    const titleElement = screen.getByText('Parzifal wins!');

    expect(titleElement).toBeInTheDocument();
  });
});
