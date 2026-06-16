import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CarritoCompras from '../components/CarritoCompras';
import { pedidosService } from '../services/api';

jest.mock('../services/api', () => ({
  pedidosService: { create: jest.fn() },
}));

const mockItems = [
  { id: 1, nombre: 'Laptop Pro', precio: 999.99, cantidad: 1 },
  { id: 2, nombre: 'Mouse', precio: 29.99, cantidad: 2 },
];

describe('CarritoCompras Component', () => {
  test('muestra mensaje cuando carrito esta vacio', () => {
    render(<CarritoCompras items={[]} />);
    expect(screen.getByText('No hay items en el carrito')).toBeInTheDocument();
  });

  test('renderiza items del carrito correctamente', () => {
    render(<CarritoCompras items={mockItems} />);
    expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
    expect(screen.getByText('Mouse')).toBeInTheDocument();
  });

  test('calcula total correctamente', () => {
    render(<CarritoCompras items={mockItems} />);
    expect(screen.getByText('Total: $1059.97')).toBeInTheDocument();
  });

  test('crea pedido exitosamente', async () => {
    pedidosService.create.mockResolvedValue({ data: { id: 1 } });
    const mockLimpiar = jest.fn();
    render(<CarritoCompras items={mockItems} onLimpiarCarrito={mockLimpiar} />);
    fireEvent.click(screen.getByText('Crear Pedido'));
    await waitFor(() => { expect(screen.getByText('Pedido creado exitosamente!')).toBeInTheDocument(); });
    expect(mockLimpiar).toHaveBeenCalled();
  });

  test('muestra error al fallar la creacion del pedido', async () => {
    pedidosService.create.mockRejectedValue(new Error('Error'));
    render(<CarritoCompras items={mockItems} />);
    fireEvent.click(screen.getByText('Crear Pedido'));
    await waitFor(() => { expect(screen.getByText('Error al crear pedido')).toBeInTheDocument(); });
  });
});
