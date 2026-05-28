import { useState, useEffect } from 'react'
import './App.css'

const emptyForm = { name: '', description: '', price: '', stock_quantity: '' }

function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    try {
      const res = await fetch('/products/')
      const data = await res.json()
      setProducts(data)
    } catch {
      setError('Failed to load products.')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    const body = {
      ...form,
      price: parseFloat(form.price),
      stock_quantity: parseInt(form.stock_quantity, 10),
    }
    try {
      if (editingId) {
        await fetch(`/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
      } else {
        await fetch('/products/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
      }
      setForm(emptyForm)
      setEditingId(null)
      fetchProducts()
    } catch {
      setError('Failed to save product.')
    }
  }

  function startEdit(product) {
    setEditingId(product.product_id)
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock_quantity: product.stock_quantity,
    })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
    setError(null)
  }

  async function deleteProduct(id) {
    setError(null)
    try {
      await fetch(`/products/${id}`, { method: 'DELETE' })
      fetchProducts()
    } catch {
      setError('Failed to delete product.')
    }
  }

  return (
    <div className="app">
      <h1>Product Manager</h1>

      {error && <p className="error">{error}</p>}

      <section className="form-section">
        <h2>{editingId ? 'Edit Product' : 'Add Product'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Price"
            step="0.01"
            min="0"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Stock Quantity"
            min="0"
            value={form.stock_quantity}
            onChange={e => setForm({ ...form, stock_quantity: e.target.value })}
            required
          />
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
            {editingId && (
              <button type="button" onClick={cancelEdit}>Cancel</button>
            )}
          </div>
        </form>
      </section>

      <section className="products-section">
        <h2>Products</h2>
        {products.length === 0 ? (
          <p className="empty">No products yet. Add one above.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.product_id} className={editingId === p.product_id ? 'editing' : ''}>
                  <td>{p.name}</td>
                  <td>{p.description}</td>
                  <td>${parseFloat(p.price).toFixed(2)}</td>
                  <td>{p.stock_quantity}</td>
                  <td className="actions">
                    <button onClick={() => startEdit(p)}>Edit</button>
                    <button className="danger" onClick={() => deleteProduct(p.product_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}

export default App
