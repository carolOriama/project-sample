import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import ProductForm from '../components/ProductForm';

describe('ProductForm Component', () => {
  it('calls onSubmit with form data when submitted', () => {
    const mockSubmit = vi.fn();
    render(<ProductForm onSubmit={mockSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'New Test Product' } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: '99.99' } });
    fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: 'Test Category' } });
    fireEvent.change(screen.getByLabelText(/Image URL/i), { target: { value: 'https://example.com/test.jpg' } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'Test Description' } });
    
    fireEvent.click(screen.getByRole('button', { name: /Add Product/i }));
    
    expect(mockSubmit).toHaveBeenCalledWith(expect.objectContaining({
      name: 'New Test Product',
      price: 99.99,
      category: 'Test Category',
      image: 'https://example.com/test.jpg',
      description: 'Test Description'
    }));
  });

  it('populates form fields when initialData is provided', () => {
    const initialData = {
      name: 'Existing Product',
      price: 50.00,
      category: 'Existing Category',
      image: 'https://example.com/existing.jpg',
      description: 'Existing Description'
    };
    
    render(<ProductForm onSubmit={() => {}} initialData={initialData} isEditing={true} />);
    
    expect(screen.getByLabelText(/Name/i)).toHaveValue('Existing Product');
    expect(screen.getByLabelText(/Price/i)).toHaveValue(50);
  });
});
