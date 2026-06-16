import React, { useState, useEffect } from 'react';
import { productosService } from '../services/api';

const ProductoList = ({ onSelectProducto }) => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { cargarProductos(); }, []);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      const response = await productosService.getAll();
      setProductos(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('Eliminar producto?')) {
      await productosService.delete(id);
      cargarProductos();
    }
  };

  if (loading) return <div className="loading">Cargando productos...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="producto-list">
      <h2>Catalogo de Productos</h2>
      <div className="grid">
        {productos.map((p) => (
          <div key={p.id} className="card" onClick={() => onSelectProducto && onSelectProducto(p)}>
            <h3>{p.nombre}</h3>
            <p className="precio">${p.precio?.toFixed(2)}</p>
            <p className="stock">Stock: {p.stock}</p>
            <p>{p.descripcion}</p>
            <button onClick={(e) => { e.stopPropagation(); handleEliminar(p.id); }}>Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductoList;
