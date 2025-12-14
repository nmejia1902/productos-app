import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'

export default function ProductForm({ onSave, product }) {
  const [form, setForm] = useState({ nombre:'', precio:'', categoria:'' })

  useEffect(() => {
    if (product) setForm(product)
  }, [product])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nombre || !form.precio || !form.categoria) {
      Swal.fire('Error', 'Todos los campos son obligatorios', 'error')
      return
    }
    onSave(form)
    setForm({ nombre:'', precio:'', categoria:'' })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
      <input name="nombre" placeholder="Nombre" className="w-full border p-2 mb-2" value={form.nombre} onChange={handleChange}/>
      <input name="precio" placeholder="Precio" className="w-full border p-2 mb-2" value={form.precio} onChange={handleChange}/>
      <input name="categoria" placeholder="Categoría" className="w-full border p-2 mb-4" value={form.categoria} onChange={handleChange}/>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Guardar</button>
    </form>
  )
}