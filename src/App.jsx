import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from './api/productsApi'

export default function App() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)

  async function loadProducts() {
    try {
      const data = await getProducts()

      if (Array.isArray(data)) {
        setProducts(data)
      } else {
        setProducts([])
        Swal.fire(
          'Error',
          'La API no devolvió una lista válida de productos',
          'error'
        )
        console.error('Respuesta inválida de la API:', data)
      }
    } catch (error) {
      setProducts([])
      Swal.fire(
        'Error',
        'No se pudieron cargar los productos',
        'error'
      )
      console.error('Error al cargar productos:', error)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  async function handleSave(product) {
    try {
      if (editing) {
        await updateProduct(editing.id, product)
        Swal.fire('Actualizado', 'Producto modificado correctamente', 'success')
        setEditing(null)
      } else {
        await createProduct(product)
        Swal.fire('Creado', 'Producto registrado correctamente', 'success')
      }

      loadProducts()
    } catch (error) {
      Swal.fire(
        'Error',
        'Ocurrió un problema al guardar el producto',
        'error'
      )
      console.error(error)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProduct(id)
      Swal.fire('Eliminado', 'Producto eliminado correctamente', 'success')
      loadProducts()
    } catch (error) {
      Swal.fire(
        'Error',
        'No se pudo eliminar el producto',
        'error'
      )
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Gestión de Productos
        </h1>

        <ProductForm
          onSave={handleSave}
          product={editing}
        />

        <ProductList
          products={products}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}
