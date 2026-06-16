import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductoList from '../components/ProductoList';
import { productosService } from '../services/api';

jest.mock('../services/api', () => ({
  productosService: { getAll: jest.fn(), delete: jest.fn() },
}));

const mockProductos = [
  { id: 1, nombre: 'Laptop Pro', precio: 999.99, stock: 10, descripcion: 'Alta potencia' },
  { id: 2, nombre: 'Mouse Inalambrico', precio: 29.99, stock: 50, descripcion: 'Ergonomico' },
];

describe('ProductoList Component', () => {
  beforeEach(() => { productosService.getAll.mockResolvedValue({ data: mockProductos }); });

  test('muestra indicador de carga inicialmente', () => {
    render(<ProductoList />);
    expect(screen.getByText('Cargando productos...')).toBeInTheDocument();
  });

  test('renderiza lista de productos correctamente', async () => {
    render(<ProductoList />);
    await waitFor(() => {
      expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
      expect(screen.getByText('Mouse Inalambrico')).toBeInTheDocument();
    });
  });

  test('muestra precio formateado correctamente', async () => {
    render(<ProductoList />);
    await waitFor(() => { expect(screen.getByText('$999.99')).toBeInTheDocument(); });
  });

  test('muestra stock de cada producto', async () => {
    render(<ProductoList />);
    await waitFor(() => {
      expect(screen.getByText('Stock: 10')).toBeInTheDocument();
      expect(screen.getByText('Stock: 50')).toBeInTheDocument();
    });
  });

  test('muestra error cuando falla la API', async () => {
    productosService.getAll.mockRejectedValue(new Error('Network Error'));
    render(<ProductoList />);
    await waitFor(() => { expect(screen.getByText('Error al cargar productos')).toBeInTheDocument(); });
  });
});
