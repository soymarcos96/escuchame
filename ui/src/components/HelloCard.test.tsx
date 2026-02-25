import React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HelloCard } from '@/components/HelloCard';

describe('HelloCard', () => {
  it('renders setup headline', () => {
    const { getByText } = render(<HelloCard />);
    expect(getByText('Escuchame UI')).toBeInTheDocument();
  });
});
