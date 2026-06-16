import React, { useState } from 'react';
import { pedidosService } from '../services/api';

const CarritoCompras = ({ items = [], onLimpiarCarrito }) => {
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const calcularTotal = () => items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  const handleCrearPedido = async () => {
    if (items.length === 0) { setMensaje('El carrito esta vacio'); return; }
    try {
      setLoading(true);
      await pedidosService.create({
        items: items.map((i) => ({ productoId: i.id, cantidad: i.cantidad, precioUnitario: i.precio })),
        total: calcularTotal(),
        estado: 'PENDIENTE',
      });
      setMensaje('Pedido creado exitosamente!');
      onLimpiarCarrito && onLimpiarCarrito();
    } catch {
      setMensaje('Error al crear pedido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="carrito">
      <h2>Carrito de Compras</h2>
      {items.length === 0 ? <p>No hay items en el carrito</p> : (
        <>
          {items.map((i) => (
            <div key={i.id} className="carrito-item">
              <span>{i.nombre}</span>
              <span>x{i.cantidad}</span>
              <span>${(i.precio * i.cantidad).toFixed(2)}</span>
            </div>
          ))}
          <div><strong>Total: ${calcularTotal().toFixed(2)}</strong></div>
          <button onClick={handleCrearPedido} disabled={loading}>
            {loading ? 'Procesando...' : 'Crear Pedido'}
          </button>
        </>
      )}
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
};

export default CarritoCompras;
