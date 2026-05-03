import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { fetchProducts } from '../store/slices/productSlice';
import { ShoppingBag, Star, Tag } from 'lucide-react';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { products, loading, error, total } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <div className="container">Loading products...</div>;
  if (error) return <div className="container text-error">Error: {error}</div>;

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Product Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Overview of all available products</p>
        </div>
        <div className="card" style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <ShoppingBag className="text-primary" />
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL PRODUCTS</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>{total}</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img 
                      src={product.thumbnail} 
                      alt={product.title} 
                      style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                    />
                    <div>
                      <p style={{ fontWeight: 600 }}>{product.title}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{product.brand}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge" style={{ background: '#f1f5f9', color: '#475569' }}>
                    {product.category}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Tag size={14} className="text-muted" />
                    <span style={{ fontWeight: 600 }}>${product.price}</span>
                  </div>
                </td>
                <td>
                  <span style={{ 
                    color: product.stock < 20 ? 'var(--error)' : 'inherit',
                    fontWeight: product.stock < 20 ? 600 : 400
                  }}>
                    {product.stock} units
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Star size={14} fill="#eab308" color="#eab308" />
                    <span>{product.rating}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
